import app from "./app.js";
import { appConfig } from "./src/config/app.config.js";
import { prisma } from "./src/utils/prismaClient.js";

const server = app.listen(appConfig.port, () => {
    console.log(`Model Register API listening at http://localhost:${appConfig.port}`);
});

const shutdown = () => {
    server.close(async (error) => {
        if (error) {
            console.error("Could not close the HTTP server cleanly.", error);
            process.exitCode = 1;
        }
        await prisma.$disconnect();
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
