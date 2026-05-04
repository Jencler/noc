import { LogEntity } from "../../domain/entities/log.entity";
import { PostgresDatasource } from "./postgres.datasource";

// Mock prisma antes de importar PostgresDatasource
jest.mock('../../lib/prisma', () => ({
    prisma: {
        log: {
            create: jest.fn().mockResolvedValue({}),
            findMany: jest.fn().mockResolvedValue([]),
        }
    }
}));

describe('postgres.datasource.ts', () => {

    const log = new LogEntity({
        level: 'low',
        message: 'hello from mongo datasource test',
        origin: 'mongo.datasource.test.ts',
        createAt: new Date()
    })
    const postgresDatasource = new PostgresDatasource()

    test('should create log postgres', async () => {
        const logSpy = jest.spyOn(console, 'log');
        await postgresDatasource.saveLog(log)
        expect(logSpy).toHaveBeenCalledWith('Postgres saved');
    });

    test('should get logs', async () => {

        // Sobreescribe el mock para este test
        const { prisma } = require('../../lib/prisma');
        (prisma.log.findMany as jest.Mock).mockResolvedValueOnce([log]);

        await postgresDatasource.saveLog(log);
        const logs = await postgresDatasource.getLogs('low');
        expect(logs[0]).toBeInstanceOf(LogEntity);

    });
});