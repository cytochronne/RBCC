import { createRoot } from "react-dom/client";
import "./style.css";
import "./navigation/navigation.css";
import { T2App } from "./t2/App";

createRoot(document.getElementById("root")!).render(<T2App />);
