import { envs } from "../../config/plugins/envs.plugin";
import { EmailService, SendEmailOptions } from "./email-service";
import nodemailer from 'nodemailer'

describe('email.service.ts', () => {
    const mockSendEmail = jest.fn();

    nodemailer.createTransport = jest.fn().mockReturnValue({
        sendMail: mockSendEmail
    })

    const sendEmail = new EmailService()

    const sendOption: SendEmailOptions = {
        to: 'jhuachesvasquez44@gmail.com',
        subject: 'Subject test',
        text: 'Helo text',
        html: '<h1>Titulo html</h1>',
    }

    beforeEach(() => {
        jest.clearAllMocks()
    })

    test('should send email', async () => {

        await sendEmail.sendEmail(sendOption)
        const isSend = await sendEmail.sendEmail(sendOption)
        expect(isSend).toBe(true);
        expect(mockSendEmail).toHaveBeenCalledWith({
            attachments: expect.any(Array),
            from: "sophiamichelc@gmail.com",
            html: "<h1>Titulo html</h1>",
            subject: "Subject test",
            text: "Helo text",
            to: "jhuachesvasquez44@gmail.com",
        })
    });

    test('should send sendEmai with attachements', async () => {
        mockSendEmail.mockResolvedValue(true);
        await sendEmail.sendEmailWithFilesystemLogs(sendOption.to)

        expect(mockSendEmail).toHaveBeenCalledWith({
            from: expect.any(String),       // ← no hardcodees el email
            to: "jhuachesvasquez44@gmail.com",
            subject: 'Logs del servidor',   // ← este es el correcto
            text: 'Texto de relleno',       // ← este también
            html: expect.any(String),
            attachments: expect.arrayContaining([
                { filename: 'logs-all', path: './logs/logs-all.log' },
                { filename: 'logs-high', path: './logs/logs-high.log' },
                { filename: 'logs-medium', path: './logs/logs-medium.log' },
            ])
        })
    });
});