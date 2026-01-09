import { applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';


export function Auth() {
  return applyDecorators(
    // SetMetadata('roles', roles),
    UseGuards(AuthGuard('jwt')),
    // ApiBearerAuth(),
    // ApiUnauthorizedResponse({ description: 'Unauthorized' }),
  );
}
