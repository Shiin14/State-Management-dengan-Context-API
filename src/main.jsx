import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

import { ThemeProvider } from "./contexts/ThemeContext";
import { UserProvider } from "./contexts/UserContext";
import { CounterProvider } from "./contexts/CounterContext";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <UserProvider>
        <CounterProvider>
          <App />
        </CounterProvider>
      </UserProvider>
    </ThemeProvider>
  </StrictMode>
);