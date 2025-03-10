import { Request, Response, NextFunction } from 'express';
import { ApiResponse, createResponse } from '../utils/response.util';

const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "An unexpected error occurred.";

    // Handle different error types
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = "Validation failed.";
    } else if (err.name === 'NotFoundError') {
        statusCode = 404;
        message = "Resource not found.";
    } else if (err instanceof Error) {
        message = err.message;
    }

    console.log(err);
    const response: ApiResponse<null> = createResponse(false, null, [message], message);

    res.status(statusCode).json(response);
};

export default errorMiddleware;
