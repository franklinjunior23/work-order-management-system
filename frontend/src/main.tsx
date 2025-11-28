import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import ReduxToolkitProvider from "./provider/redux-toolkit.tsx";
import SonnerNotifyProvider from "./provider/sonner-notify.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReduxToolkitProvider>
      <App />
      <SonnerNotifyProvider />
    </ReduxToolkitProvider>
  </StrictMode>
);
