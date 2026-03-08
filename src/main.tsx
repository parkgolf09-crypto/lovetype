import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Security: Disable right-click context menu
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Security: Disable common copy shortcuts
document.addEventListener('keydown', (e) => {
  if (
    (e.ctrlKey || e.metaKey) && 
    ['c', 'u', 's', 'a', 'p'].includes(e.key.toLowerCase())
  ) {
    e.preventDefault();
  }
  // Disable F12, Ctrl+Shift+I (DevTools)
  if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'i')) {
    e.preventDefault();
  }
});

// Security: Disable drag
document.addEventListener('dragstart', (e) => e.preventDefault());

createRoot(document.getElementById("root")!).render(<App />);
