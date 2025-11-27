import express from "express";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import handler404 from "./middleware/404handler.js";
import menuRouter from "./router/menuRouter.js";
import orderRouter from "./router/orderRouter.js";
import customerRouter from "./router/customerRouter.js";
import authRouter from "./router/authRouter.js";
const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.send({ message: "Welcome to Restaurant Ordering API" });
});
//mounting
app.use("/menu", menuRouter);
app.use("/customers", customerRouter);
app.use("/orders", orderRouter);

app.use(handler404);
app.use(errorHandler);

export default app;