import { Controller, Get } from '@nestjs/common';
import { ResponseDto } from './common/dto/response.dto';

@Controller()
export class AppController {
  @Get('health')
  healthCheck(): ResponseDto {
    return { status: 'ok', message: 'API is healthy' };
  }
}