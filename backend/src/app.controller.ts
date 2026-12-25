import { Controller, Get } from "@nestjs/common";
import { Public } from "./common/decorators/public.decorator";
import { ResponseDto } from "./common/dto/response.dto";

@Controller()
export class AppController {
  @Public()
  @Get("health")
  healthCheck(): ResponseDto {
    return new ResponseDto("ok", "API is healthy");
  }
}
