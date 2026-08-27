import { useTheme } from "../contexts/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="card">
      <h2>🎨 Tema</h2>

      <p>
        Tema saat ini: <strong>{theme}</strong>
      </p>

      <button onClick={toggleTheme}>
        {theme === "light"
          ? "🌙 Dark Mode"
          : "☀️ Light Mode"}
      </button>
    </div>
  );
}

export default ThemeToggle;