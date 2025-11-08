import serverless from "serverless-http";
import app from "../app";
import type { VercelRequest, VercelResponse } from "@vercel/node";

const handler = serverless(app);

export default async (req: VercelRequest, res: VercelResponse) => {
  return handler(req, res);
};
