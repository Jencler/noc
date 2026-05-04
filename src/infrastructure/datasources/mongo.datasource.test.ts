import { MongoDatabase } from "../../data/mongo/init";
import { LogEntity } from "../../domain/entities/log.entity";
import { MongoDataSource } from "./mongo.datasource";
import { envs } from '../../config/plugins/envs.plugin';
import mongoose from "mongoose";
import { LogModel } from "../../data/mongo/models/log.model";

describe('mongo.datasource.ts', () => {
    const log = new LogEntity({
        level: 'low',
        message: 'hello from mongo datasource test',
        origin: 'mongo.datasource.test.ts',
        createAt: new Date()
    })

    beforeAll(async () => {
        await MongoDatabase.connect({ mongoUrl: envs.MONGO_URL, dbName: envs.MONGO_DB_NAME })
    })

    afterAll(async () => {
        await LogModel.deleteMany();
        mongoose.connection.close();
    })

    const mongoDataSource = new MongoDataSource()

    test('MongoDataSource should implements LogDatasource', () => {
        expect(mongoDataSource).toHaveProperty('saveLog')
        expect(mongoDataSource).toHaveProperty('getLogs')
    });

    test('should create a log', async () => {

        const logSpy = jest.spyOn(console, 'log')


        await mongoDataSource.saveLog(log)
        expect(logSpy).toHaveBeenCalled();
        expect(logSpy).toHaveBeenCalledWith('Mongo saved');
    })

    test('should get logs', async () => {
        await mongoDataSource.saveLog(log);
        const logs = await mongoDataSource.getLogs('low')
        expect(logs[0]).toBeInstanceOf(LogEntity);
    })
});