import React from "react";
import ReactDOM from "react-dom/client";
import { HybridCockpit } from "./layout/HybridCockpit";
import { FluxPathProvider } from "./store/FluxPathStore";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <FluxPathProvider>
      <HybridCockpit />
    </FluxPathProvider>
  </React.StrictMode>
);
