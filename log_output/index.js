
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Generate a random string at startup
const randomString = Math.random().toString(36).substring(2, 15);

// Get current status
function getStatus() {
  return {
    timestamp: new Date().toISOString(),
    randomString: randomString
  };
}

// Output logs every 5 seconds
setInterval(() => {
  const status = getStatus();

  console.log(
    `Timestamp: ${status.timestamp} | Random string: ${status.randomString}`
  );
}, 5000);

// Status endpoint
app.get("/", (req, res) => {
  res.json(getStatus());
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
