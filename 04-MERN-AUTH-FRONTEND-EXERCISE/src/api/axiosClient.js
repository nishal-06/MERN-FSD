import axios from "axios";

const axiosClient = axios.create({ baseURL: "/api" });

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // login, register, logout and the first /me set skipAuthRedirect
    if (error.response?.status === 401 && !error.config?.skipAuthRedirect) {
      onUnauthorized();
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error) {
  const message = error.response?.data?.message;
  if (message) return message;
  if (!error.response || error.response.status >= 500) {
    return "Cannot reach the server. Please try again.";
  }
  return "Something went wrong. Please try again.";
}

export default axiosClient;
