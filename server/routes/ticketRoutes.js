import express from "express";

import { workflowOrchestrator }
  from "../orchestrator/workflowOrchestrator.js";

const router = express.Router();

router.post("/ticket", async (req, res) => {
  try {
    const { ticket } = req.body;

    const result =
      await workflowOrchestrator(ticket);

    res.json(result);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "AI Workflow Failed",
    });
  }
});

export default router;