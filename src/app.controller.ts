import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  private buffers: Buffer[] = [];

  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): object {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('saturate')
  saturateMemory(@Query('mb') mb: string): object {
    const megabytes = parseInt(mb) || 10;
    console.log(`Creating buffer of ${megabytes}MB`);

    try {
      // Crear un buffer del tamaño especificado
      const buffer = Buffer.alloc(megabytes * 1024 * 1024);
      this.buffers.push(buffer);

      const totalMB = this.buffers.reduce((acc, buf) => acc + buf.length, 0) / (1024 * 1024);

      console.log(`Total buffers in memory: ${totalMB.toFixed(2)}MB`);
      console.log(`Number of buffers: ${this.buffers.length}`);

      return {
        status: 'success',
        message: `Created ${megabytes}MB buffer`,
        totalMemoryUsed: `${totalMB.toFixed(2)}MB`,
        buffersCount: this.buffers.length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error creating buffer:', error.message);
      return {
        status: 'error',
        message: error.message,
        timestamp: new Date().toISOString(),
      };
    }
  }

  @Get('clear')
  clearMemory(): object {
    const totalMB = this.buffers.reduce((acc, buf) => acc + buf.length, 0) / (1024 * 1024);
    console.log(`Clearing ${totalMB.toFixed(2)}MB from memory`);

    this.buffers = [];

    if (global.gc) {
      global.gc();
      console.log('Garbage collection triggered');
    }

    return {
      status: 'success',
      message: 'Memory cleared',
      clearedMemory: `${totalMB.toFixed(2)}MB`,
      timestamp: new Date().toISOString(),
    };
  }
}
