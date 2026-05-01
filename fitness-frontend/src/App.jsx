import { Box, Button, AppBar, Toolbar, Typography } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { Navigate, Route, Routes } from "react-router";
import { logout, setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

// ✅ No <Router> here — it lives in main.jsx so Keycloak redirect works correctly

const ActivitiesPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Box sx={{ p: 3 }}>
      <ActivityForm onActivityAdded={() => setRefreshKey((k) => k + 1)} />
      <ActivityList refreshKey={refreshKey} />
    </Box>
  );
};

function App() {
  const { token, tokenData, logIn, logOut } = useContext(AuthContext);
  const dispatch = useDispatch();

  // Sync Keycloak token → Redux + localStorage whenever token changes
  useEffect(() => {
    if (token && tokenData) {
      dispatch(setCredentials({ token, user: tokenData }));
    }
  }, [token, tokenData, dispatch]);

  // ✅ Proper logout: clear Redux state AND end Keycloak session
  const handleLogout = () => {
    dispatch(logout());
    logOut();
  };

  // Not logged in → Login screen
  if (!token) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: 2,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          🏋️ Fitness Tracker
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Please log in to continue
        </Typography>
        {/* ✅ logIn() from AuthContext — triggers Keycloak PKCE redirect */}
        <Button variant="contained" size="large" onClick={() => logIn()}>
          Login with Keycloak
        </Button>
      </Box>
    );
  }

  // Logged in → full app
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
            🏋️ Fitness Tracker
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/activities" element={<ActivitiesPage />} />
        {/* ✅ Fixed route param: was "/activities:id", now "/activities/:id" */}
        <Route path="/activities/:id" element={<ActivityDetail />} />
        <Route path="/" element={<Navigate to="/activities" replace />} />
      </Routes>
    </Box>
  );
}

export default App;

// // import './App.css'
// import { Box, Button } from "@mui/material";
// import { useContext, useEffect, useState } from "react";
// import { AuthContext } from "react-oauth2-code-pkce";
// import { useDispatch } from "react-redux";
// import {
//   BrowserRouter as Router,
//   Navigate,
//   Route,
//   Routes,
//   useLocation,
// } from "react-router";
// import { logout, setCredentials } from "./store/authSlice";
// import ActivityForm from "./components/ActivityForm";
// import ActivityList from "./components/ActivityList";
// import ActivityDetail from "./components/ActivityDetail";

// const ActivitiesPage = ()=>{
//   return(
//     <Box sx={{ p: 2, border: "1px dashed grey" }}>
//       <ActivityForm onActivityAdded ={()=>window.location.reload()}></ActivityForm>
//       <ActivityList></ActivityList>
//     </Box>
//   );
// }

// function App() {
//   const { token, tokenData, logIn, logOut, isAuthenticated } =
//     useContext(AuthContext);
//   const dispatch = useDispatch();
//   const [authReady, setAuthReady] = useState(false);

//   useEffect(() => {
//     if (token) {
//       dispatch(setCredentials({ token, user: tokenData }));
//       setAuthReady(true);
//     }
//   }, [token, tokenData, dispatch]);
//   return (
//     <Router>
//       {!token ? (
//         <Button
//           variant="contained"
//           onClick={() => {
//             logIn();
//           }}
//         >
//           Login
//         </Button>
//       ) : (
//         <div>
//           <Box component="section" sx={{ p: 2, border: "1px dashed grey" }}>
//             <Button variant="contained" onClick={logout}> LOGOUT </Button>
//             <Routes>
//               <Route path="/activities" element ={<ActivitiesPage/>} />
//               <Route path="/activities:id" element ={<ActivityDetail/>} />
//               <Route path ="/" element ={token ? <Navigate to ="/activities" replace/>: <div>Welcome! Please Login</div>} />
//             </Routes>
//           </Box>
//         </div>
//       )}
//     </Router>
//   );
// }

// export default App;
