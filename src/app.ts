import express, { Application, Request, Response } from "express";
import userRoutes from "./routes/user.routes";

const app: Application = express();

app.use(express.json());
app.use("/api/v1/users", userRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("🚀 MySQL + Express + TypeScript API running...");
});

export default app;
