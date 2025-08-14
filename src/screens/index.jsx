import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Final } from "./screens/Final/Final";
import "./index.css";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <Final />
  </StrictMode>,
);
