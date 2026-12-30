import { type Response } from 'express';

interface SuccessResponse<T> {
    statusCode:number;
    message: string;
    data?: T | null;
}
class ApiResponse {
    static success<T>(
        res: Response,
        message: string,
        data?: T,
        statusCode = 200
    ): void {
        const response: SuccessResponse<T> = {statusCode:statusCode,message:message};
        if (data !== undefined) {
            response.data = data;
        }
        res.status(statusCode).send(response);
    }

}

export default ApiResponse