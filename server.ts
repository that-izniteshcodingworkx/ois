import express, { type Express } from "express";
import globalErrorHandler from "./src/middlewares/globalErrorHandler.js";
import connectDB from "./src/provider/mongodb.js";
import cityRoute from "./src/routers/cityRoute.js";
import stateRoute from "./src/routers/stateRoute.js";
import morgan from "morgan";

const app: Express = express();

app.use(express.json());
app.use(morgan("dev"));

const PORT: number = Number(process.env.PORT) || 3000;

app.use("/app", cityRoute);
app.use("/app",stateRoute);

app.use(globalErrorHandler);


connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err: Error) => {
        console.error("Error while connecting to database:", err);
        // process.exit(1);
    });