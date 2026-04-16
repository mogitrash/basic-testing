import axios, { AxiosInstance } from 'axios';
import { THROTTLE_TIME, throttledGetDataFromApi } from './index';

jest.mock('axios', () => {
  const actual = jest.requireActual('axios');

  return {
    ...actual,
    create: jest.fn(),
  };
});

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('throttledGetDataFromApi', () => {
  test('should create instance with provided base url', async () => {
    mockedAxios.create.mockReturnValue({
      get: jest.fn().mockResolvedValue({ data: { ok: true } }),
    } as unknown as AxiosInstance);

    await throttledGetDataFromApi('path');

    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const mockedInstance = {
      get: jest.fn().mockResolvedValue({ data: { ok: true } }),
    } as unknown as AxiosInstance;

    mockedAxios.create.mockReturnValue(mockedInstance);

    jest.useFakeTimers();
    jest.advanceTimersByTime(THROTTLE_TIME);

    await throttledGetDataFromApi('path');

    expect(mockedInstance.get).toHaveBeenCalledWith('path');
  });

  test('should return response data', async () => {
    const responsePayload = { ok: true };
    const mockedInstance = {
      get: jest.fn().mockResolvedValue({ data: responsePayload }),
    } as unknown as AxiosInstance;

    mockedAxios.create.mockReturnValue(mockedInstance);

    jest.useFakeTimers();
    jest.advanceTimersByTime(THROTTLE_TIME);

    await expect(throttledGetDataFromApi('path')).resolves.toEqual(
      responsePayload,
    );
  });
});
