import express from "express";
import { env } from "./env.js";

const app = express();

const PORT = env.PORT;

app.get("/", (_, res) => {
  res.json({message: "Music Ranker"});
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});