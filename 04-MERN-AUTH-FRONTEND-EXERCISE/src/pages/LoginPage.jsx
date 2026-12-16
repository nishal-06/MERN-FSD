import { useState } from "react";
import { Link, useLocation } from "react-router";
import { getErrorMessage } from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/validators";

export default function LoginPage() {
  const { login, notice, setNotice } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const success = submitted ? "" : location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError("");
    setNotice("");
    const found = {
      email: validateEmail(form.email),
      password: form.password ? "" : "Password is required",
    };
    setErrors(found);
    if (found.email || found.password) return;

    setBusy(true);
    try {
      // PublicOnlyRoute moves to /dashboard once status changes
      await login({ email: form.email.trim(), password: form.password });
    } catch (error) {
      setServerError(getErrorMessage(error));
      setBusy(false);
    }
  };

  return (
    <main>
      <h1>Login</h1>
      {success && <p className="success">{success}</p>}
      {notice && <p className="error" role="alert">{notice}</p>}
      {serverError && <p className="error" role="alert">{serverError}</p>}
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>
        <label>
          Password
          <input type="password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>
        <button disabled={busy}>{busy ? "Please wait..." : "Log in"}</button>
      </form>
      <p>New here? <Link to="/register">Register</Link></p>
    </main>
  );
}
