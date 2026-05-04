const LogSeverityLevel = {
    high: 'high',
    medium: 'medium',
    low: 'low'
} as const;

export type LogSeverityLevel = typeof LogSeverityLevel[keyof typeof LogSeverityLevel];

// Primero defines la interfaz del objeto
interface LogEntityOptions {
    level: LogSeverityLevel;
    message: string;
    origin: string;
    createAt?: Date;        // opcional con ?
}

export class LogEntity {
    public level: LogSeverityLevel;
    public message: string;
    public createAt: Date;
    public origin: string;

    constructor(options: LogEntityOptions) {
        const { level, message, origin, createAt = new Date() } = options;
        this.level = level;
        this.message = message;
        this.origin = origin
        this.createAt = createAt;
    };

    static fromJson = (json: string): LogEntity => {
        const { level, message, createAt, origin } = JSON.parse(json);

        const log = new LogEntity({
            message,
            level,
            createAt: new Date(createAt),
            origin
        });

        return log;
    }

    static fromObject = (object: { [key: string]: any }): LogEntity => {
        const { level, message, origin, createAt } = object;
        const log = new LogEntity({ level: level.toLowerCase() as LogSeverityLevel, message, origin, createAt });
        return log;
    }
};