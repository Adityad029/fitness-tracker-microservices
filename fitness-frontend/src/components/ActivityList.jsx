import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  deleteActivity,
  getActivities,
  getActivityRecommendation,
} from "../services/api";

const TYPE_COLOR = { RUNNING: "error", WALKING: "success", CYCLING: "primary" };
const TYPE_EMOJI = { RUNNING: "🏃", WALKING: "🚶", CYCLING: "🚴" };

// ─── AI Recommendation Dialog ────────────────────────────────────────────────
const RecommendationDialog = ({ activityId, onClose }) => {
  const [rec, setRec] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getActivityRecommendation(activityId);
        setRec(res.data);
      } catch (err) {
        // 404 means Kafka hasn't processed it yet
        if (err.response?.status === 404) {
          setError(
            "AI analysis not ready yet. Please wait a few seconds and try again.",
          );
        } else {
          setError("Failed to load recommendation.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [activityId]);

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold" }}>
        🤖 AI Recommendation
      </DialogTitle>
      <DialogContent dividers>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && <Alert severity="warning">{error}</Alert>}

        {rec && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Analysis */}
            {rec.recommendations && (
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  📊 Analysis
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ whiteSpace: "pre-line", color: "text.secondary" }}
                >
                  {rec.recommendations}
                </Typography>
              </Box>
            )}

            <Divider />

            {/* Improvements */}
            {rec.improvements?.length > 0 && (
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  📈 Improvements
                </Typography>
                <List dense disablePadding>
                  {rec.improvements.map((item, i) => (
                    <ListItem
                      key={i}
                      sx={{ py: 0.25, alignItems: "flex-start" }}
                    >
                      <ListItemText
                        primary={`• ${item}`}
                        primaryTypographyProps={{ variant: "body2" }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            <Divider />

            {/* Suggestions */}
            {rec.suggestions?.length > 0 && (
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  💡 Next Workout Suggestions
                </Typography>
                <List dense disablePadding>
                  {rec.suggestions.map((item, i) => (
                    <ListItem
                      key={i}
                      sx={{ py: 0.25, alignItems: "flex-start" }}
                    >
                      <ListItemText
                        primary={`• ${item}`}
                        primaryTypographyProps={{ variant: "body2" }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            <Divider />

            {/* Safety */}
            {rec.safety?.length > 0 && (
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  🛡️ Safety Guidelines
                </Typography>
                <List dense disablePadding>
                  {rec.safety.map((item, i) => (
                    <ListItem key={i} sx={{ py: 0.25 }}>
                      <ListItemText
                        primary={`• ${item}`}
                        primaryTypographyProps={{ variant: "body2" }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </Box>
        )}
      </DialogContent>
      <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
      </Box>
    </Dialog>
  );
};

// ─── ActivityList ────────────────────────────────────────────────────────────
const ActivityList = ({ refreshKey }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Which activity's recommendation dialog is open (stores activityId or null)
  const [recActivityId, setRecActivityId] = useState(null);

  // Which activity is being deleted right now (for per-button loading state)
  const [deletingId, setDeletingId] = useState(null);

  // Fetch activities whenever refreshKey changes
  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getActivities();
        const data = Array.isArray(response.data)
          ? response.data
          : (response.data?.content ?? []);
        setActivities(data);
      } catch (err) {
        console.error("Failed to fetch activities:", err);
        setError("Failed to load activities. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, [refreshKey]);

  // Delete handler
  const handleDelete = async (activityId) => {
    setDeletingId(activityId);
    try {
      await deleteActivity(activityId);
      // Remove from local state instantly — no need to re-fetch
      setActivities((prev) => prev.filter((a) => a.id !== activityId));
    } catch (err) {
      console.error("Failed to delete activity:", err);
      alert("Failed to delete activity. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  if (activities.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No activities yet.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Log your first activity above!
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Your Activities ({activities.length})
      </Typography>

      {activities.map((a) => (
        <Card
          key={a.id}
          sx={{
            mb: 2,
            transition: "box-shadow 0.2s",
            "&:hover": { boxShadow: 4 },
          }}
        >
          <CardContent>
            {/* Header row: type + chip */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography variant="h6">
                {TYPE_EMOJI[a.type] ?? "🏅"} {a.type}
              </Typography>
              <Chip
                label={a.type}
                color={TYPE_COLOR[a.type] ?? "default"}
                size="small"
              />
            </Box>

            <Divider sx={{ mb: 1.5 }} />

            {/* Stats row */}
            <Box sx={{ display: "flex", gap: 4, mb: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Duration
                </Typography>
                <Typography variant="body1" fontWeight="medium">
                  {a.duration} min
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Calories
                </Typography>
                <Typography variant="body1" fontWeight="medium">
                  {a.caloriesBurned} kcal
                </Typography>
              </Box>
            </Box>

            {/* Action buttons */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {/* AI Recommendation button */}
              <Button
                variant="outlined"
                size="small"
                color="primary"
                onClick={() => setRecActivityId(a.id)}
                startIcon={<span>🤖</span>}
              >
                AI Insights
              </Button>

              {/* Delete button */}
              <Button
                variant="outlined"
                size="small"
                color="error"
                onClick={() => handleDelete(a.id)}
                disabled={deletingId === a.id}
                startIcon={
                  deletingId === a.id ? (
                    <CircularProgress size={14} color="error" />
                  ) : (
                    <span>🗑️</span>
                  )
                }
              >
                {deletingId === a.id ? "Deleting..." : "Delete"}
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}

      {/* AI Recommendation Dialog — renders only when a button is clicked */}
      {recActivityId && (
        <RecommendationDialog
          activityId={recActivityId}
          onClose={() => setRecActivityId(null)}
        />
      )}
    </Box>
  );
};

export default ActivityList;
// =====================================================================

// import React from 'react'

// const ActivityList = () => {
//   return (
//     <div>ActivityList</div>
//   )
// }

// export default ActivityList
