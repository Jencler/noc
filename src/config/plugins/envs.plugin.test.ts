import { envs } from "./envs.plugin"

describe('envs.plugin.ts', () => {
    test('should return .env options', () => {
        expect(envs).toEqual({
            PORT: 3001,
            MAILER_EMAIL: 'sophiamichelc@gmail.com',
            MAILER_SECRET: 'ycoz nilt jbsz lafv',
            MONGO_URL: 'mongodb://jencler:123456789@localhost:27017/?authSource=admin',
            MONGO_DB_NAME: 'noctest',
            MONGO_USER: 'jencler',
            MONGO_PASS: '123456789'
        })
    })
})