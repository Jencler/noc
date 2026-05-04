import { LogDatasource } from "../../domain/datasource/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import { SeverityLevel } from "../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";

//Obejto literal
const severityMap = {
    low: SeverityLevel.LOW,
    medium: SeverityLevel.MEDIUM,
    high: SeverityLevel.HIGH,
};

export class PostgresDatasource implements LogDatasource {
    async saveLog(log: LogEntity): Promise<void> {
        await prisma.log.create({
            data: {
                level: severityMap[log.level],
                message: log.message,
                origin: log.origin
            }
        })

        console.log('Postgres saved')

    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        const logs = await prisma.log.findMany({ where: { level: severityMap[severityLevel] } })
        return logs.map(LogEntity.fromObject)
    }

}