import { useTheme } from "./contexts/ThemeContext";
import { useUser } from "./contexts/UserContext";

import Login from "./components/Login";
import UserProfile from "./components/UserProfile";
import ThemeToggle from "./components/ThemeToggle";
import Counter from "./components/Counter";

function App() {
  const { theme } = useTheme();
  const { user } = useUser();

  // Kalau belum login
  if (!user) {
    return (
      <div className={`app ${theme}`}>
        <Login />
      </div>
    );
  }

  // Kalau sudah login
  return (
    <div className={`app ${theme}`}>
      <div className="container">

        <header>
          <h1>My Dashboard</h1>

          <p>
            Selamat datang, {user.name}! 👋
          </p>
        </header>

        <div className="grid">
          <UserProfile />

          <ThemeToggle />

          <Counter />
        </div>

      </div>
    </div>
  );
}

export default App;