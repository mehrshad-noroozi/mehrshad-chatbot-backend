require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "*"
}));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "Mehrshad Chatbot API",
    status: "running"
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "mehrshad-chatbot-backend"
  });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Mehrshad Chatbot API listening on port ${port}`);
});