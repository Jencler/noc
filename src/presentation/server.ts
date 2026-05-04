import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { MongoDataSource } from "../infrastructure/datasources/mongo.datasource";
import { PostgresDatasource } from "../infrastructure/datasources/postgres.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl";
import { CronService } from "./cron/cron-service";

const logRepositoryFileSystem = new LogRepositoryImpl(
    new FileSystemDataSource()
)
const logRepositoryMongo = new LogRepositoryImpl(
    new MongoDataSource()
)
const logRepositoryPostgres = new LogRepositoryImpl(
    new PostgresDatasource()
)
//const emailService = new EmailService()

export class Server {
    public static async start() {
        console.log('Server started...')

        // Mandar email
        //new SendEmailLogs(emailService, repositoryImpl).execute('jhuachesvasquez44@gmail.com')

        // CronService.createJob({
        //     cronTime: '*/2 * * * * *',
        //     onTick: () => {
        //         const url = 'https://google.com'

        //         new CheckServiceMultiple(
        //             [logRepositoryFileSystem, logRepositoryMongo, logRepositoryPostgres],
        //             () => { console.log(`Success on check service ${url}!`) },
        //             (error) => { console.log(error) }
        //         ).execute(url)

        //         // new CheckService(
        //         //     logRepository,
        //         //     () => { console.log(`Success on check service ${url}!`) },
        //         //     (error) => { console.log(error) }
        //         // ).execute(url)

        //         //new CheckService().execute('http://localhost:3000/')

        //     }
        // });

        // const newLog = new LogEntity({
        //     level: 'high',
        //     message: 'Test con high level postgres',
        //     origin: 'server.ts',
        // })

        // await logRepository.saveLog(newLog)

        // const logs = await logRepository.getLogs('high');
        // console.log(logs)




    }
}