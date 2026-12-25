import { Injectable } from '@nestjs/common';
import { ResponseDto } from './common/dto/response.dto';

@Injectable()
export class AppService {
  getHealth(): ResponseDto {
    return { status: 'ok', message: 'API is healthy' };
  }
}