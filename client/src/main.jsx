import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import App from "./App";
import store from "./redux/store";
import theme from "../theme/theme.js"

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { ToastContainer } from "react-toastify";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <MantineProvider
          theme={theme}
          defaultColorScheme="light"
        >
          <Notifications />

          <App />

          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme="colored"
          />
        </MantineProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);