/**Reglas de negocio de como queremos que funcione */

import { LogEntity, LogSeverityLevel } from "../entities/log.entity";

export abstract class LogDatasource {
    abstract saveLog(log: LogEntity): Promise<void>;
    abstract getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]>
}