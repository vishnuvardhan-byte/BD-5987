// import { Controller } from '@nestjs/common';

// @Controller('auth')
// export class AuthController {}

import { Controller, Post, Body, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoggingInterceptor } from 'src/Interceptors';

// @UseInterceptors(LoggingInterceptor )
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')

  register(@Body() body) {
    return this.auth.register(body);
  }

  @Post('login')
    // @UseInterceptors(new LoggingInterceptor());
  login(@Body() body) {
    return this.auth.login(body.email, body.password);
  }
}
