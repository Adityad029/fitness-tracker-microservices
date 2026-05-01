import axios from "axios";

const API_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
});

// Attach JWT token and userId to every request automatically
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  if (userId) {
    config.headers["X-User-ID"] = userId;
  }
  return config;
});

// ── Activity endpoints ──────────────────────────────────────────
export const getActivities = () => api.get("/activities");
export const addActivity = (activity) => api.post("/activities", activity);
export const deleteActivity = (id) => api.delete(`/activities/${id}`);

// ── AI Recommendation endpoints ─────────────────────────────────
// Get recommendation for one specific activity
export const getActivityRecommendation = (activityId) =>
  api.get(`/recommendations/activity/${activityId}`);

// Get all recommendations for the logged-in user
export const getUserRecommendations = () => {
  const userId = localStorage.getItem("userId");
  return api.get(`/recommendations/user/${userId}`);
};

// import axios from "axios"
// const API_URL = 'http://localhost:8080/api'

// const api =axios.create({
//     baseURL : API_URL
// });
// api.interceptors.request.use((config)=>{
//     const userId = localStorage.getItem('userId');
//     const token = localStorage.getItem('token');
//     if(token){
//         config.headers['Authorization'] = `Bearer ${token}`;
//     }

//     if(userId){
//         config.headers['X-User-ID'] = userId;
//     }
//     return config;
// });

// export const getActivities = () => api.get('/activities');
// export const addActivity = (activity) => api.post('/activities' , activity);
// export const getActivitydetail = (id) => api.get(`recommendations/activity/${id}`)
