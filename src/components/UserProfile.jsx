import { useUser } from "../contexts/UserContext";

function UserProfile() {
  const { user, logout } = useUser();

  return (
    <div className="card">
      <h2>👤 Profil Pengguna</h2>

      <p>
        <strong>Nama:</strong> {user.name}
      </p>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default UserProfile;