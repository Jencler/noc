import { existsSync, mkdirSync, readdirSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { LogEntity } from "../../domain/entities/log.entity";
import { FileSystemDataSource } from "./file-system.datasource";

describe('file-system.datasource.ts', () => {

    const log = new LogEntity({
        level: 'low',
        message: 'hello from mongo datasource test',
        origin: 'mongo.datasource.test.ts',
        createAt: new Date()
    })

    const log2 = new LogEntity({
        level: 'medium',
        message: 'hello from mongo datasource test',
        origin: 'mongo.datasource.test.ts',
        createAt: new Date()
    })

    beforeEach(() => {
        // Limpia ANTES de cada test
        rmSync('./logs', { recursive: true, force: true })
    })

    afterEach(() => {
        // Limpia DESPUÉS también por si acaso
        rmSync('./logs', { recursive: true, force: true })
    })

    test('should create log a files if they do not exist', () => {
        new FileSystemDataSource();
        const readFiles = readdirSync('./logs');
        expect(readFiles).toEqual(['logs-all.log', 'logs-high.log', 'logs-medium.log'])
    });

    test('should create a log', async () => {
        const fileSystemDatasource = new FileSystemDataSource()
        const logSpy = jest.spyOn(console, 'log');
        await fileSystemDatasource.saveLog(log)
        await fileSystemDatasource.saveLog(log2)
        expect(logSpy).toHaveBeenCalledWith('File System saved');

        const mediumLogs = await fileSystemDatasource.getLogs('medium')
        expect(mediumLogs[0]).toBeInstanceOf(LogEntity)
    });

    test('should get logs', async () => {
        const fileSystemDatasource = new FileSystemDataSource()
        await fileSystemDatasource.saveLog(log);
        const logs = await fileSystemDatasource.getLogs('low');
        expect(logs[0]).toBeInstanceOf(LogEntity)
    });
});