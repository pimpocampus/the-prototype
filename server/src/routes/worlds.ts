import { Router } from "express";
import { saveWorld, getWorld, listWorlds } from "../db/memoryStore";

const router = Router();

router.get("/", (_req, res) => {
  res.json(listWorlds());
});

router.get("/:id", (req, res) => {
  const world = getWorld(req.params.id);
  if (!world) return res.status(404).json({ error: "Not found" });
  res.json(world);
});

router.post("/", (req, res) => {
  const { id, name, data } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: "id and name required" });
  }
  const world = { id, name, data };
  saveWorld(world);
  res.status(201).json(world);
});

export default router;
