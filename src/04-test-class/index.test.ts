import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(1000);
    expect(account.getBalance()).toBe(1000);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(1000);

    expect(() => account.withdraw(1001)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const accountA = getBankAccount(1000);
    const accountB = getBankAccount(0);

    expect(() => accountA.transfer(1001, accountB)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const accountA = getBankAccount(1000);

    expect(() => accountA.transfer(1001, accountA)).toThrow(
      TransferFailedError,
    );
  });

  test('should deposit money', () => {
    const accountA = getBankAccount(1000);
    accountA.deposit(5);

    expect(accountA.getBalance()).toBe(1005);
  });

  test('should withdraw money', () => {
    const accountA = getBankAccount(1000);
    accountA.withdraw(500);

    expect(accountA.getBalance()).toBe(500);
  });

  test('should transfer money', () => {
    const accountA = getBankAccount(1000);
    const accountB = getBankAccount(0);

    accountA.transfer(600, accountB);

    expect(accountA.getBalance()).toBe(400);
    expect(accountB.getBalance()).toBe(600);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const accountA = getBankAccount(1000);

    const result = await accountA.fetchBalance();
    expect(result === null || typeof result === 'number').toBe(true);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const accountA = getBankAccount(1000);
    jest.spyOn(accountA, 'fetchBalance').mockResolvedValue(250);

    await accountA.synchronizeBalance();

    expect(accountA.getBalance()).toBe(250);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const accountA = getBankAccount(1000);
    jest.spyOn(accountA, 'fetchBalance').mockResolvedValue(null);

    await expect(accountA.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
