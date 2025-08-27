import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, originalUrl, body: requestBody } = req;
    const start = Date.now();

    return next.handle().pipe(
      tap((responseBody) => {
        const res = context.switchToHttp().getResponse();
        const { statusCode } = res;
        const duration = Date.now() - start;

        this.logger.log(
          `${method} ${originalUrl} ${statusCode} - ${duration}ms\n` +
            `Request body: ${JSON.stringify(requestBody)}\n` +
            `Response body: ${JSON.stringify(responseBody)}`,
        );
      }),
    );
  }
}
