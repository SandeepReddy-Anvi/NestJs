import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {};
    
    @Get()   
    getAll(){
        return this.studentService.getAllStudents();
    }

      @Get()
  getAllStudents() {
    return 'All students';
  }
    @Get(':id')
    getOne(@Param('id') id: number) {
        return this.studentService.getStudentById(Number(id))
    } 
    
    @Post()
    create(@Body() body: { name: string; age: number}) {
        return this.studentService.createstudent(body);
    
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body : { name: string; age: number}){
        return this.studentService.updatestudent(Number(id), body);

    }

    @Patch(':id')
    Patch(@Param('id') id: string, @Body() body : { name: string; age: number}){
    return this.studentService.patchstudent(Number(id), body);
    }

    @Delete(':id')
    remove(@Param('id') id:string){
        return this.studentService.deletestudent(Number(id));
    }
    
}
