import { useState } from "react";
import { getErrorMessage } from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, logout, reloadProfile } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (action) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main>
      <h1>{user.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>Role: {user.role}</p>
      <button disabled={busy} onClick={() => run(reloadProfile)}>Reload profile</button>{" "}
      <button disabled={busy} onClick={() => run(logout)}>Logout</button>
    </main>
  );
}
