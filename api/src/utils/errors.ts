import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  status?: number;
  statusCode?: number;
}

export function notFound(req: Request, res: Response, next: NextFunction): void {
  const error = new Error(`Not Found - ${req.originalUrl}`) as AppError;
  error.status = 404;
  next(error);
}

export function errorHandler(
  err: AppError, 
  _req: Request, 
  res: Response, 
  _next: NextFunction
): void {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  // Log error details in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error Details:', {
      status,
      message,
      stack: err.stack
    });
  }
  
  res.status(status).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
}

export function createError(message: string, status: number = 500): AppError {
  const error = new Error(message) as AppError;
  error.status = status;
  return error;
}
