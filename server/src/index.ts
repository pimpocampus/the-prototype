import express from "express";
import cors from "cors";
import worldsRouter from "./routes/worlds";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ ok: true, name: "THE PROTOTYPE API" });
});

app.use("/api/worlds", worldsRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
