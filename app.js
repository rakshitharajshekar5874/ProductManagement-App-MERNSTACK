import express from "express";
import productRouter from "./routes/productRoutes.js";
import userRouter from "./routes/userRoutes.js";
import logger from "./middleware/logger.js";
import notFound from "./middleware/notFound.js";
import error from "./middleware/error.js";
import morgan from "morgan";
import cors from "cors";

const app = express();

app.use(cors());

//built in middleware - parse JSON to JS Object
app.use(express.json());
//logger
app.use(morgan("dev"));
app.use(logger);

//mounting middleware
app.use("/products", productRouter);
app.use("/users", userRouter);

app.use(notFound);
app.use(error);

export default app;
