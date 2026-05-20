import { Router } from "express";

export const router = Router();

router.get("/dashboard/overview", (_req, res) => {
  res.json({
    emotionalRiskScore: 42,
    burnoutRisk: "moderate",
    wellnessTrend: [58, 60, 57, 63, 65],
    stressZones: ["North Campus", "Ops Floor 4"]
  });
});

router.post("/events/behavioral", (req, res) => {
  // Placeholder: sanitize and persist incoming signals.
  res.status(202).json({ accepted: true, received: req.body || {} });
});
