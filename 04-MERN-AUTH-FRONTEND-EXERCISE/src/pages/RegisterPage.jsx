import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { getErrorMessage } from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import { validateAge, validateEmail, validateName, validatePassword } from "../utils/validators";

const fields = [
  ["name", "Name", "text", validateName],
  ["email", "Email", "email", validateEmail],
  ["password", "Password", "password", validatePassword],
  ["age", "Age", "number", validateAge],
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [serverList, setServerList] = useState([]);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setServerList([]);
    const found = {};
    fields.forEach(([key, , , validate]) => {
      const message = validate(form[key]);
      if (message) found[key] = message;
    });
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        age: Number(form.age),
      });
      navigate("/login", { state: { message: "Registration successful. Please log in." } });
    } catch (error) {
      setServerError(getErrorMessage(error));
      setServerList(error.response?.data?.errors ?? []);
      setBusy(false);
    }
  };

  return (
    <main>
      <h1>Register</h1>
      {serverError && <p className="error" role="alert">{serverError}</p>}
      <ul className="error">
        {serverList.map((item, i) => (
          <li key={i}>{typeof item === "string" ? item : item.message ?? item.msg}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map(([key, label, type]) => (
          <label key={key}>
            {label}
            <input
              type={type}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
            {errors[key] && <span className="error">{errors[key]}</span>}
          </label>
        ))}
        <button disabled={busy}>{busy ? "Please wait..." : "Register"}</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </main>
  );
}
