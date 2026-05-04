import { LogEntity } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";

interface CheckServiceUseCase {
    execute: (url: string) => Promise<Boolean>
}

export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly repository: LogRepository,
        private readonly successCallback: (() => void) | undefined,
        private readonly errorCallback: ((error: string) => void) | undefined
    ) { }

    async execute(url: string): Promise<Boolean> {
        try {
            const request = await fetch(url);

            if (!request.ok) {
                throw new Error(`Error on check service ${url}`)
            }
            this.repository.saveLog(new LogEntity({ level: 'low', message: `Success on check service ${url}!`, origin: 'check-service.ts' }))
            this.successCallback && this.successCallback()
            return true

        } catch (error) {
            this.errorCallback && this.errorCallback(`${error}`)
            this.repository.saveLog(new LogEntity({ level: 'high', message: `Error on check service ${url}`, origin: 'check-service.ts' }))
            return false
        }
    }
}