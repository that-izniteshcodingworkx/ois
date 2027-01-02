import express, { type Express } from "express";
import globalErrorHandler from "./src/middlewares/globalErrorHandler.js";
import connectDB from "./src/provider/mongodb.js";
import cityRoute from "./src/routers/cityRoute.js";
import stateRoute from "./src/routers/stateRoute.js";
import morgan from "morgan";
import notFound from "./src/middlewares/notFoundMiddleware.js";
import userRoute from "./src/routers/userRoute.js";
import userOtpRoute from "./src/routers/userOtpRoute.js";
import adminRoute from "./src/routers/admin/adminRoute.js";
import congregationRouter from "./src/routers/congregationRoute.js";

const app: Express = express();

app.use(express.json());
app.use(morgan("dev"));

const PORT: number = Number(process.env.PORT) || 3000;

app.use("/app", cityRoute);
app.use("/app",stateRoute);
app.use("/app",userRoute);
app.use("/app", userOtpRoute);
app.use("/app/admin",adminRoute);
app.use("/app",congregationRouter);

app.use(notFound);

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