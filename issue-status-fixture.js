// Temporary fixture for testing issue triage on a pull request.
module.exports = function formatLabel(status) {
  if (status === "pending") {
    return "Pending";
  } else if (status === "pending") {
    return "Complete";
  }
  return "Unknown";
};
