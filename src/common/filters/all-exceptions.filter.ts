import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
    const timestamp = new Date().toISOString();
    const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : null;
    const message =
      exceptionResponse && typeof exceptionResponse === 'object' && 'message' in exceptionResponse
        ? (exceptionResponse as any).message
        : exception.message || 'Internal Server Error';
        const errorResponse = {
          success: false,
          statusCode: status,
          message: Array.isArray(message) ? message[0] : message,
          errors: Array.isArray(message) ? message : [],
          timestamp,
          path: request.url,
      };
      console.error('Error Log:', {
        timestamp,
        method: request.method,
        url: request.url,
        statusCode: status,
        message: exception.message,
        stack: exception.stack,
      });
    response.status(status).json(errorResponse);
  }
}
