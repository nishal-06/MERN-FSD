// Error with a custom HTTP status code
const appError = (statusCode, message) =>
  Object.assign(new Error(message), { statusCode });

module.exports = appError;
