//Es quien va permitir llamar a mi datasource.
import { LogEntity, LogSeverityLevel } from "../entities/log.entity";

export abstract class LogRepository {
    //datasources
    abstract saveLog(log: LogEntity): Promise<void>;
    abstract getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>
}