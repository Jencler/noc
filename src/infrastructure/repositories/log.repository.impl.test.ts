import { LogEntity } from "../../domain/entities/log.entity";
import { LogRepositoryImpl } from "./log.repository.impl";

describe('log.repository.impl.ts', () => {

    const log = new LogEntity({
        level: 'low',
        message: 'hello from mongo datasource test',
        origin: 'mongo.datasource.test.ts',
        createAt: new Date()
    })

    const mockRepository = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }

    test('should call saveLog with log', async () => {
        const logRepositoryImpl = new LogRepositoryImpl(mockRepository)
        await logRepositoryImpl.saveLog(log);
        expect(mockRepository.saveLog).toHaveBeenCalledWith(log)
    });

    test('should call getLogs with severity log', async () => {
        const logRepositoryImpl = new LogRepositoryImpl(mockRepository)
        await logRepositoryImpl.getLogs('low');
        expect(mockRepository.getLogs).toHaveBeenCalledWith('low')
    });
});