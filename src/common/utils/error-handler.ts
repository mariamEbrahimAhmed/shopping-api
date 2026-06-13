import { HttpException } from '@nestjs/common';
export function errorHandler(statusCode: number, message: string): never {
    throw new HttpException({ statusCode, message }, statusCode);
  }
