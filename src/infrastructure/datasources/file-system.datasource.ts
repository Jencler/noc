import { LogDatasource } from "../../domain/datasource/log.datasource";
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';
import fs from 'node:fs';

export class FileSystemDataSource implements LogDatasource {

    private readonly logPath = 'logs/';
    private readonly allLogsPath = 'logs/logs-all.log';
    private readonly mediumLogPath = 'logs/logs-medium.log';
    private readonly highLogPath = 'logs/logs-high.log';

    constructor() {
        this.createLogFiles();
    };


    private createLogFiles = () => {
        if (!fs.existsSync(this.logPath)) {
            fs.mkdirSync(this.logPath, { recursive: true })
        }

        [
            this.allLogsPath,
            this.mediumLogPath,
            this.highLogPath
        ].forEach(path => {
            if (!fs.existsSync(path)) {
                fs.writeFileSync(path, '', 'utf-8')
                return
            }
        })
    };

    async saveLog(newLog: LogEntity): Promise<void> {

        const logJSON = `${JSON.stringify(newLog)}\n`

        fs.appendFileSync(this.allLogsPath, logJSON, 'utf-8');

        const pathBySeverity: Partial<Record<LogSeverityLevel, string>> = {
            'medium': this.mediumLogPath,
            'high': this.highLogPath
        };

        const targetPath = pathBySeverity[newLog.level]

        if (targetPath) {
            fs.appendFileSync(targetPath, logJSON)
        }

        console.log('File System saved')

    };

    private getLogsFromFile = (path: string): LogEntity[] => {
        const content = fs.readFileSync(path, 'utf-8');
        return content
            .split('\n') // Separamos por saltos de lineas string[]
            .filter(line => line.length > 0) // filtramos lineas con contenido
            .map(line => LogEntity.fromJson(line)) // Convertimos cada linea al objeto LogEntity
    };

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {

        const pathBySeverity: Record<LogSeverityLevel, string> = {
            'medium': this.mediumLogPath,
            'high': this.highLogPath,
            'low': this.allLogsPath
        };

        const targetPath = pathBySeverity[severityLevel];

        return this.getLogsFromFile(targetPath)
    };
};