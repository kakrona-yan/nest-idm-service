import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { map } from 'rxjs/operators';
import { TITLE_METADATA } from '../annotations/title.decorator';
import { generateTraceId } from '../utils/trace.util';
import { AppSuccessCode } from '../constants/error-codes';
import { Observable } from 'rxjs';
import { StandardResponse } from '../interfaces/standard-response';

@Injectable()
export class StandardResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector = new Reflector()) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const title =
      this.reflector.get<string>(TITLE_METADATA, context.getHandler()) ?? 'OK';
    const traced_id = generateTraceId();
    return next.handle().pipe(
      map((data) => {
        const payload: StandardResponse = {
          code: AppSuccessCode.SUCCESS.code,
          title,
          message: AppSuccessCode.SUCCESS.message,
          data,
          traced_id,
        };
        return payload;
      }),
    );
  }
}
