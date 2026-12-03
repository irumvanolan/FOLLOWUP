
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    app: "FOLLOWUP",
    version: "1.0.0",
    platforms: [
      "YouTube",
      "TikTok",
      "Instagram",
      "Facebook"
    ]
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`FOLLOWUP running on port ${PORT}`);
});
