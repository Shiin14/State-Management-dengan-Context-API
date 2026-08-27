import { useState } from "react";
import { useUser } from "../contexts/UserContext";

function Login() {
  const { login } = useUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Nama dan email harus diisi!");
      return;
    }

    login(name, email);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>

        <p>Silakan masukkan data kamu.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;