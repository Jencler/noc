import { LogEntity } from "./log.entity";

describe('log.entity.ts', () => {

    const newLog = {
        level: 'low',
        message: 'test-message',
        origin: 'log.entity.test.ts',
        createAt: new Date()
    }

    test('should create a LogEntity instance ', () => {
        const log = new LogEntity(newLog as LogEntity)
        expect(log).toBeInstanceOf(LogEntity)
        expect(log.message).toBe(newLog.message)
        expect(log.message).toBe(newLog.message)
        expect(log.origin).toBe(newLog.origin)
        expect(log.createAt).toBeInstanceOf(Date)
    })

    test('fromJson should return an LogEntity', () => {

        const log = LogEntity.fromJson(JSON.stringify(newLog))
        expect(log).toBeInstanceOf(LogEntity)
        expect(log).toEqual(newLog);
    });

    test('fromObject should return an LogEntity', () => {
        const log = LogEntity.fromObject(newLog)
        expect(log).toBeInstanceOf(LogEntity)
        expect(log).toEqual(newLog);
    });
});