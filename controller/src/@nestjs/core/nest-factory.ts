import { Logger, NestApplication } from './index'

export class NestFactory {
  static async create(module: any) {
    Logger.log('Starting Nest application...', 'NestFactory')
    return new NestApplication(module)
  }
} 
