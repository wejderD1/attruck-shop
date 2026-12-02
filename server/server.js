const app = require("./src/app");
const { logger } = require("./src/utils/logger");
const { port } = require("./src/config/env");

function startServer() {
  app.listen(port, () => {
    logger.info(`ATTRUCK offline JSON server running at http://localhost:${port}`);
  });
}

startServer();
