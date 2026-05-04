import { CronJob } from "cron"

interface OptionJob {
    cronTime: string | Date,
    onTick: () => void
}

export class CronService {
    static createJob(option: OptionJob): CronJob {

        const { cronTime, onTick } = option;
        const job = new CronJob(cronTime, onTick);
        job.start();
        return job;
    };
}