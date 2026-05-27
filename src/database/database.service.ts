import { Injectable } from '@nestjs/common';
import { OnModuleInit, OnApplicationShutdown } from '@nestjs/common';
@Injectable()
export class DatabaseService {
    private isConnected = false;

    onModuleInit(){
      this.isConnected = true
      console.log('Database connected');
    }

    onApplocationShutdown(signal: string){
        this.isConnected = false
        console.log(`Database disconnected ${signal}`);
         
    }
    getStatus(){
        return this.isConnected ? 'Database is connected' : 'Database is disconnected';
    }


}
