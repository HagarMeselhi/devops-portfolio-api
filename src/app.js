const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "DevOps Portfolio API",
    status: "running",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime()
  });
});

module.exports = app;
