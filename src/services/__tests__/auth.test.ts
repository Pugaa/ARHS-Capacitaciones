jest.mock('bcrypt', () => ({
  genSalt: jest.fn(),
  hash: jest.fn(),
  compare: jest.fn(),
}));

import AuthService from '../auth';
import jsonwebtoken from 'jsonwebtoken';

describe('AuthService.generateToken', () => {
  it('should include sub, role, name and set expires to 10d', () => {
    const service = new AuthService(undefined as any, { error: jest.fn() } as any, undefined as any);
    const { token, expires } = (service as any).generateToken({ id: 1, name: 'John Doe', role: 2 });
    const jwt = token.split(' ')[1];
    const decoded = jsonwebtoken.decode(jwt) as any;
    expect(decoded).toMatchObject({ sub: 1, name: 'John Doe', role: 2 });
    expect(expires).toBe('10d');
  });
});
