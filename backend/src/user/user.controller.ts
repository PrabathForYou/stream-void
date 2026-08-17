import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get('all')
    getAllUsers() {
        return 'All found users';
    }
}
