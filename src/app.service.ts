import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    console.log("xxxxx")
    return 'Hello from NestJS with Argo CD!';
  }
}
