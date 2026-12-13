import cors from "cors";
import express from "express";
import router from "./src/routes/index.js";
import { appConfig } from "./src/config/app.config.js";
import { errorHandler, notFoundHandler } from "./src/middlewares/errorHandler.js";
import { ok } from "./src/utils/response.js";

const app = express();

app.use(cors({ origin: appConfig.corsOrigin }));
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) =>
    ok(res, { status: "online" }, "Model Register API is running. Use /api/models or /api/categories."),
);

app.use("/api", router);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
