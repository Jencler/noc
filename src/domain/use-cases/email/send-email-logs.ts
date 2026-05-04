import { EmailService } from "../../../presentation/email/email-service";
import { LogEntity } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

interface SendLogEmailUseCases {
    execute: (to: string | string[]) => Promise<boolean>
}

export class SendEmailLogs implements SendLogEmailUseCases {
    constructor(
        private readonly emailService: EmailService,
        private readonly logRepository: LogRepository,
    ) { };

    async execute(to: string | string[]) {
        try {
            const sent = await this.emailService.sendEmailWithFilesystemLogs(to)
            if (!sent) {
                throw new Error('Email log not sent')
            }
            this.logRepository.saveLog(new LogEntity({ level: 'low', message: 'Log email sent', origin: 'send-email-log.ts' }))
            return true
        } catch (error) {
            this.logRepository.saveLog(new LogEntity({ level: 'high', message: `${error}`, origin: 'send-email-log.ts' }))
            return false
        }
    }
    ;
}