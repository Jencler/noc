import { LogEntity } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log.repository";
import { CheckServiceMultiple } from "./check-service-multiple";

describe('check-service-multiple.ts', () => {


    const mockRepo1 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }

    const mockRepo2 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }

    const mockRepo3 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }


    const mockSuccessCallback = jest.fn();
    const mockErrorCallback = jest.fn();


    const checkService = new CheckServiceMultiple(
        [mockRepo1, mockRepo2, mockRepo3],
        mockSuccessCallback,
        mockErrorCallback
    )

    const mockCallAll = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks()
    })

    afterEach(() => {
        jest.restoreAllMocks()
    })

    test('should return true check service', async () => {
        // Mock fetch exitoso
        jest.spyOn(global, 'fetch').mockResolvedValueOnce({
            ok: true,
        } as Response);

        const service = await checkService.execute('https://google.com');
        expect(service).toBe(true)
        expect(mockSuccessCallback).toHaveBeenCalled();
        expect(mockErrorCallback).not.toHaveBeenCalled()
        expect(mockRepo1.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
        expect(mockRepo2.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
        expect(mockRepo3.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
    })

    test('should return false check service', async () => {
        // Mock fetch fallido
        jest.spyOn(global, 'fetch').mockResolvedValueOnce({
            ok: false,
        } as Response);

        const service = await checkService.execute('http://localhost:3000');
        expect(service).toBe(false)
        expect(mockSuccessCallback).not.toHaveBeenCalled();
        expect(mockErrorCallback).toHaveBeenCalledWith(expect.any(String))
        expect(mockRepo1.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
        expect(mockRepo2.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
        expect(mockRepo3.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
    })
})