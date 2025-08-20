import clc from 'cli-color'

export class Logger {
  static log(message: string, context: string) {
    const timestamp = new Date().toLocaleString()
    const pid = process.pid
    const result = `[${clc.green('Nest')}] ${clc.green(pid)}  - ${clc.white(timestamp)}     ${clc.green('LOG')} ${clc.yellow(`[${context}]`)} ${clc.green(message)}`
    console.log(result)
  }
}

// [Nest] 75361  - 2025/08/20 16:58:59     LOG [NestFactory] Starting Nest application...
