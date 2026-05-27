import { Controller, Get } from '@nestjs/common';

@Controller('employee')
export class EmployeeController {
    @Get()
    getemployee(){
return "employee modules code success"
    }
}
