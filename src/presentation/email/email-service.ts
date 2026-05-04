import nodemailer from 'nodemailer'
import { envs } from '../../config/plugins/envs.plugin'

export interface SendEmailOptions {
    from?: string,
    to: string | string[],
    subject: string,
    text: string,
    html: string,
    attachments?: Attachments[]
}

export interface Attachments {
    filename: string,
    path: string
}

export class EmailService {

    private transporter = nodemailer.createTransport({

    })

    constructor(
    ) { };

    async sendEmail(options: SendEmailOptions): Promise<boolean> {

        const { from = envs.MAILER_EMAIL, html, subject, text, to, attachments = [] } = options;
        try {
            const info = await this.transporter.sendMail({
                from,// sender address
                to, // list of recipients
                subject,// subject line
                text,// plain text body
                html, // HTML body
                attachments
            });

            console.log(info);
            return true
        } catch (err) {
            console.error("Error while sending mail:", err);
            return false
        }
    }

    async sendEmailWithFilesystemLogs(to: string | string[]): Promise<boolean> {

        const attachments: Attachments[] = [
            {
                filename: 'logs-all',
                path: './logs/logs-all.log'
            },
            {
                filename: 'logs-high',
                path: './logs/logs-high.log'
            },
            {
                filename: 'logs-medium',
                path: './logs/logs-medium.log'
            },
        ]

        try {
            await this.sendEmail({
                to,
                subject: 'Logs del servidor',
                text: 'Texto de relleno',
                html: '<h2/>Logs del servidor en html</h2>',
                attachments: attachments
            })

            return true
        } catch (error) {
            return false
        }
    };
}