import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AppErrorCode } from '../common/constants/error-codes';
import { generateTraceId } from '../common/utils/trace.util';

@Catch()
export class AppExceptionHandler implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? (exception.getResponse() as any)?.message ?? exception.message
        : AppErrorCode.INTERNAL_SYSTEM_ERROR.message;

    const code =
      exception instanceof HttpException
        ? AppErrorCode.VALIDATION_ERROR.code
        : AppErrorCode.INTERNAL_SYSTEM_ERROR.code;

    response.status(status).json({
      code,
      title: 'Error',
      message: Array.isArray(message) ? message.join(', ') : message,
      data: null,
      traced_id: generateTraceId(),
    });
  }
}
