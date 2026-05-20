import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { router } from "./api/index.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.get("/health", (_req, res) => res.json({ status: "ok", service: "mindgrid-backend" }));
app.use("/api", router);

const port = Number(process.env.PORT || 5000);
app.listen(port, () => console.log(`MindGrid backend running on ${port}`));
