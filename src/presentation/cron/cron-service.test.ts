import { CronService } from "./cron-service";

describe('cron-service.ts', () => {

    const mockOnTick = jest.fn();

    test('should create a job', (done) => {

        const job = CronService.createJob({
            cronTime: '* * * * * *',
            onTick: mockOnTick
        })

        setTimeout(() => {
            expect(mockOnTick).toHaveBeenCalledTimes(2)
            job.stop();
            done()
        }, 2000)

    });
});