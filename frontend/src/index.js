// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./App";
// import { Provider } from 'react-redux';
// import store from './appRedux/store';

// import reportWebVitals from "./reportWebVitals";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <Provider store={store}>
//     {/* <BrowserRouter> */}
//     {/* <React.StrictMode> */}
//     <App />
//     {/* </React.StrictMode> */}
//     {/* </BrowserRouter> */}
//   </Provider>
// );

// reportWebVitals();


import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { Provider } from "react-redux";
import store from "./appRedux/store";
import { BrowserRouter } from "react-router-dom";
import { Spin } from "antd";
import "antd/dist/reset.css";
import reportWebVitals from "./reportWebVitals";



const checkBackendHealth = async () => {
  try {;
    const response = await fetch("http://localhost:8000/ping");
    return response.ok;
  } catch {
    return false;
  }
};

// Loading screen with logo + spinner
const LoadingScreen = () => (
  <div
    style={{
      height: "100vh",
      width: "100vw",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      animation: "fadeIn 0.8s ease-in-out",
    }}
  >
    <Spin size="large" />
    <p style={{ marginTop: 20, fontSize: 16, color: "#555" }}>
      Connecting to server...
    </p>
  </div>
);

const RootLoader = () => {
  const [backendReady, setBackendReady] = useState(false);

  const checkServer = async () => {
    const ok = await checkBackendHealth();
    setBackendReady(ok);
  };

  // Initial + continuous check
  useEffect(() => {
    checkServer(); // immediate

    const timer = setInterval(checkServer, 5000); // every 5 sec
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={backendReady ? "fade-in" : ""}>
      {!backendReady ? (
        <LoadingScreen />
      ) : (
        <Provider store={store}>
            <App />
        </Provider>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RootLoader />);

reportWebVitals();