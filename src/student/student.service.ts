import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'John Doe', age: 20 },
        { id: 2, name: 'Jane Smith', age: 22 },
        { id: 3, name: 'Michael Johnson', age: 19 },
    ];
    getAllStudents() {
        return this.students;
    }
    getStudentById(id: number) {
        const student =  this.students.find(s => s.id === id);
        if (!student) throw new NotFoundException(`Student with id ${id} not found`);
        return student;
    }
    //post
    createstudent(data: { name: string; age: number }) {
        const newstudent = {
            id : Date.now(),
            ...data
        }
        this.students.push(newstudent);
        return newstudent;
        }
    //put 
    updatestudent(id: number, data: { name?: string; age?: number })  {
   const index =  this.students.findIndex(s => s.id === id);
        if (index === -1) throw new NotFoundException(`Student with id ${id} not found`);
        this.students[index] = { ...this.students[index], ...data };
        return this.students[index];
    };

    //patch
    patchstudent(id: number, data: Partial<{name: string; age: number}>) {
        const stundent = this.getStudentById(id);
        Object.assign(stundent, data);
        return stundent;
    } 
     
    //delete
    deletestudent(id: number) {
        const index = this.students.findIndex((s) => s.id === id);
        if(index === -1) throw new NotFoundException(`Student with id ${id} not found`);
        const deleted = this.students.splice(index, 1);
        return { message : 'student deleted successfully', student: deleted[0] };
    }

  
 
};