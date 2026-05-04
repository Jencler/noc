import { EmailService } from "../../../presentation/email/email-service";
import { LogEntity } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";
import { SendEmailLogs } from "./send-email-logs";

describe('send-email-log.ts', () => {
    const mockLogRepository: LogRepository = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    };

    const mockEmailService = {
        sendEmailWithFilesystemLogs: jest.fn().mockReturnValue(true),
    };

    const mockEmailLog = new SendEmailLogs(
        mockEmailService as unknown as EmailService,
        mockLogRepository
    )


    beforeEach(() => {
        jest.clearAllMocks()
    })


    test('should call sendEmail and saveLog', async () => {
        const isSend = await mockEmailLog.execute('jhuachesvasquez44@gmail.com')
        expect(isSend).toBe(true)
        expect(mockEmailService.sendEmailWithFilesystemLogs).toHaveBeenCalledTimes(1);
        expect(mockEmailService.sendEmailWithFilesystemLogs).toHaveBeenCalledWith(expect.any(String));
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity));
    });

    test('should clog in case of error', async () => {

        mockEmailService.sendEmailWithFilesystemLogs.mockResolvedValue(false)

        const isSend = await mockEmailLog.execute('jhuachesvasquez44@gmail.com')
        expect(isSend).toBe(false)
        expect(mockEmailService.sendEmailWithFilesystemLogs).toHaveBeenCalledTimes(1)
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity));
    });


})