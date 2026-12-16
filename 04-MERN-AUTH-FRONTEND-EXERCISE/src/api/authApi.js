import axiosClient from "./axiosClient";

const skip = { skipAuthRedirect: true };

// Accepts the user as data.user, data or user
const pickUser = (response) => {
  const body = response.data;
  const user = body.data?.user ?? body.data ?? body.user;
  if (!user?.email) throw new Error("Unexpected response from server");
  return user;
};

export const registerUser = (form) => axiosClient.post("/auth/register", form, skip);

export const loginUser = (credentials) =>
  axiosClient.post("/auth/login", credentials, skip).then(pickUser);

export const getMe = ({ initial = false } = {}) =>
  axiosClient.get("/auth/me", { skipAuthRedirect: initial }).then(pickUser);

export const logoutUser = () => axiosClient.post("/auth/logout", null, skip);
