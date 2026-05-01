import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { addActivity } from "../services/api";

const EMPTY_FORM = {
  type: "RUNNING",
  duration: "",
  caloriesBurned: "",
  additionalMetrics: {},
};

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // ✅ handleSubmit accepts (e) so we can call e.preventDefault()
  //    This stops the browser's native form submission / page reload
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents browser reload
    e.stopPropagation(); // stops event bubbling to any parent form

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await addActivity(activity);

      // Reset form on success
      setActivity(EMPTY_FORM);
      setSuccess(true);

      // ✅ Tell parent to refresh the list (increments refreshKey in App)
      //    No window.location.reload() — just a state update
      onActivityAdded();

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to add activity:", err);
      setError("Failed to add activity. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit} // ✅ onSubmit on the form, NOT onClick on button
      noValidate
      sx={{ mb: 4 }}
    >
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Log New Activity
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Activity added successfully!
        </Alert>
      )}

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Activity Type</InputLabel>
        <Select
          value={activity.type}
          label="Activity Type"
          onChange={(e) => setActivity({ ...activity, type: e.target.value })}
        >
          <MenuItem value="RUNNING">🏃 Running</MenuItem>
          <MenuItem value="WALKING">🚶 Walking</MenuItem>
          <MenuItem value="CYCLING">🚴 Cycling</MenuItem>
        </Select>
      </FormControl>

      <TextField
        fullWidth
        label="Duration (minutes)"
        type="number"
        sx={{ mb: 2 }}
        value={activity.duration}
        onChange={(e) => setActivity({ ...activity, duration: e.target.value })}
        inputProps={{ min: 1 }}
        required
      />

      <TextField
        fullWidth
        label="Calories Burned"
        type="number"
        sx={{ mb: 2 }}
        value={activity.caloriesBurned}
        onChange={(e) =>
          setActivity({ ...activity, caloriesBurned: e.target.value })
        }
        inputProps={{ min: 0 }}
        required
      />

      {/* ✅ type="submit" — lets the form's onSubmit fire, no onClick needed */}
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        fullWidth
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          "Add Activity"
        )}
      </Button>
    </Box>
  );
};

export default ActivityForm;

// import {
//   Box,
//   Button,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Select,
//   TextField,
// } from "@mui/material";
// import React, { useState } from "react";
// import { addActivity } from "../services/api";

// const ActivityForm = ({ onActivityAdded }) => {
//   const [activity, setActivity] = useState({
//     type: "RUNNING",
//     duration: "",
//     caloriesBurned: "",
//     additionalMetrics: {},
//   });

//   console.log("Aditya");

//   const handleSubmit = async () => {
//     console.log("HANDLE SUBMIT TRIGGERED");

//     try {
//       const response = await addActivity(activity);
//       console.log("API RESPONSE:", response);

//       onActivityAdded();

//       setActivity({
//         type: "RUNNING",
//         duration: "",
//         caloriesBurned: "",
//         additionalMetrics: {},
//       });
//     } catch (error) {
//       console.log("API ERROR:", error);
//     }
//   };

//   //! const handleSubmit = async (e) => {
//   //!  e.preventDefault();
//   //!  try {
//   //!     await addActivity(activity);
//   //!     onActivityAdded();
//   //!    setActivity({
//   //!       type: "RUNNING",
//   //!       duration: "",
//   //!       caloriesBurned: "",
//   //!       additionalMetrics: {},
//   //!     });
//   //!   } catch (error) {
//   //!     console.log(error);
//   //!   }
//   //! };
//   return (
//     <Box component="form" sx={{ mb: 2 }} onSubmit={handleSubmit}>
//       <FormControl fullWidth sx={{ mb: 2 }}>
//         <InputLabel>Activity Type</InputLabel>
//         <Select
//           value={activity.type}
//           onChange={(e) => {
//             setActivity({ ...activity, type: e.target.value });
//           }}
//         >
//           <MenuItem value="RUNNING">Running</MenuItem>
//           <MenuItem value="WALKING">Walking</MenuItem>
//           <MenuItem value="CYCLING">Cycling</MenuItem>
//         </Select>
//       </FormControl>
//       <TextField
//         fullWidth
//         label="Duration"
//         type="number"
//         sx={{ mb: 2 }}
//         value={activity.duration}
//         onChange={(e) => {
//           setActivity({ ...activity, duration: e.target.value });
//         }}
//       ></TextField>
//       <TextField
//         fullWidth
//         label="Calories Burned"
//         type="number"
//         sx={{ mb: 2 }}
//         value={activity.caloriesBurned}
//         onChange={(e) => {
//           setActivity({ ...activity, caloriesBurned: e.target.value });
//         }}
//       ></TextField>

//       {/*! <Button type="submit" variant="contained">
//         Add Activity
//       </Button>! */}

//       <Button variant="contained" onClick={handleSubmit}>
//         Add Activity
//       </Button>
//     </Box>
//   );
// };

// export default ActivityForm;
