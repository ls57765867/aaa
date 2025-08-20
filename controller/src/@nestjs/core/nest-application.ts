import { Logger } from '@nestjs/common'
import express, { type Express } from 'express'

export class NestApplication {
  private readonly app: Express = express()
  constructor(protected readonly module: any) {}

  public async init() {}

  public async listen(port: number) {
    this.app.listen(port, () => {
      Logger.log('app start listen')
    })
  }
}
