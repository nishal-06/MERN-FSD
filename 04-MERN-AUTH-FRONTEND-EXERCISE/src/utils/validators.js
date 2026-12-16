export const validateName = (v) => (v.trim() ? "" : "Name is required");

export const validateEmail = (v) => {
  if (!v.trim()) return "Email is required";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address";
};

export const validatePassword = (v) => {
  const missing = [];
  if (v.length < 8) missing.push("at least 8 characters");
  if (!/[A-Z]/.test(v)) missing.push("an uppercase letter");
  if (!/[a-z]/.test(v)) missing.push("a lowercase letter");
  if (!/[^A-Za-z0-9]/.test(v)) missing.push("a special character");
  return missing.length ? `Password needs ${missing.join(", ")}` : "";
};

export const validateAge = (v) => {
  if (String(v).trim() === "") return "Age is required";
  const age = Number(v);
  return Number.isInteger(age) && age >= 18 ? "" : "Age must be a whole number, 18 or above";
};
