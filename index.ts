import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import errorMiddleware from './src/middlewares/errorMiddleware.js';
import connectDB from './src/provider/mongodb.js';
import ApiResponse from './src/utils/ApiResponse.js';

const app: Express = express();
app.use(express.json());
const PORT: string = process.env.port || '3000';

connectDB();


app.get("/",(req:Request,res:Response)=>{

    res.status(200).json(
      new ApiResponse("Server is running successfully",null)
    );
    
})
 
app.use(errorMiddleware);

app.listen(PORT , ()=>{
    console.log(`server is running on port ${PORT}`);
})
