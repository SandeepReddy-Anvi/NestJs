import { Controller, Get } from '@nestjs/common';
import { get } from 'http';

@Controller('user')
export class UserController {
    @Get()
    getUser() {
        return 'This is the user controller';
    } 

}
