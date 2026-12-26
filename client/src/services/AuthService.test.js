import AuthService from './AuthService';
import apiClient from './apiClient';

jest.mock('./apiClient', () => ({ __esModule: true, default: { get: jest.fn() } }));

test('me() devolve e guarda o usuário que vem dentro de "data"', async () => {
  const ana = { id: 1, name: 'Ana Exemplo' };
  apiClient.get.mockResolvedValue({ data: { data: ana } });

  expect(await AuthService.me()).toEqual(ana);
  expect(AuthService.getUser()).toEqual(ana);
});
