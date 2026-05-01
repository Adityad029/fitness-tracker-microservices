import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/store";
import App from "./App";
import { AuthProvider } from "react-oauth2-code-pkce";
import { authConfig } from "./store/authConfig";

// ✅ BrowserRouter is at the TOP LEVEL here in main.jsx
//    so React Router is ready when Keycloak redirects back to the app.
//    App.jsx must NOT have its own <Router> wrapper anymore.
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <AuthProvider authConfig={authConfig}>
      <Provider store={store}>
        <App />
      </Provider>
    </AuthProvider>
  </BrowserRouter>,
);

// =====================================================================

// import React from 'react'
// import ReactDOM from 'react-dom/client'

// import { Provider } from 'react-redux'
// import { store } from './store/store'

// import App from './App'
// import { AuthProvider } from 'react-oauth2-code-pkce'
// import { authConfig } from './store/authConfig'

// const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(
//   <AuthProvider authConfig={authConfig}>
//   <Provider store={store}>
//     <App />
//   </Provider>
//   </AuthProvider>,
// )
