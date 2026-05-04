import { LogEntity } from "../../entities/log.entity";
import { CheckService } from "./check-service"

describe('check-service.ts', () => {


    const mockRepository = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }

    const mockSuccessCallback = jest.fn();
    const mockErrorCallback = jest.fn();


    const checkService = new CheckService(
        mockRepository,
        mockSuccessCallback,
        mockErrorCallback
    )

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
        expect(mockRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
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
        expect(mockRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity))
    })
})