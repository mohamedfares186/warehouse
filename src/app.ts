import express from "express";
import cookieParser from "cookie-parser";
import ErrorHandling from "./middlewares/error.js";
import requestLogger from "./middlewares/logger.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(requestLogger);

app.use(ErrorHandling.notFoundError);
app.use(ErrorHandling.internalServerError);

export default app;
