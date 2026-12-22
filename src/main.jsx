import {createRoot, hydrateRoot} from "react-dom/client";
import App from "./App.jsx";
import "./styles/style.css";

const root = document.getElementById("root");
// Built pages arrive with their HTML already in place; the dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
