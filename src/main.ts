import "dotenv/config";
import app from "./app.js";
import { logger } from "./middlewares/logger.js";

const PORT = process.env.PORT;

app.listen(PORT, () => {
  logger.info("Server is running on port:", { PORT });
});
