import express from "express";
import path from "path";

const app = express();
const PORT = process.env.PRIVACY_PORT || 3001;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "../public")));

// Privacy policy route
app.get("/privacy-policy", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/privacy-policy.html"));
});

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/privacy-policy.html"));
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Privacy policy server is running" });
});

app.listen(PORT, () => {
  console.log(`Privacy policy server running on port ${PORT}`);
  console.log(`Access privacy policy at http://localhost:${PORT}/privacy-policy`);
});
