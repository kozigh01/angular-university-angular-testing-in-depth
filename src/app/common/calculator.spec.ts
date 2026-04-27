import { describe, expect, it, vi } from 'vitest';
import { calculator } from './calculator';
import { beforeEach } from 'node:test';

const skipTest = true;
const runSlowTests = process.env?.['RUN_SLOW_TESTS'] === 'true';

describe.skip('Vitest Fundamentals', () => {
  beforeEach(() => {
    // can also set this once in the vitest-base.config.ts
    vi.clearAllMocks();
    vi.resetAllMocks();
    vi.restoreAllMocks();
  });

  it('should add two numbers', () => {
    const result = calculator.add(2, 3);
    expect(result).toBe(5);
  });

  it('shows how spies work', () => {
    const spy = vi.spyOn(calculator, 'add');

    let result = calculator.add(3, 4);
    // result = calculator.add(5, 4);

    expect(result).toBe(7);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(3, 4);
  });

  it('shows how mocking works', () => {
    const spy = vi.spyOn(calculator, 'add').mockReturnValue(5);

    const result = calculator.add(2, 2);

    expect(result).toBe(5);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(2, 2);
  });

  it('shows how to use pure mocks', () => {
    const addMock = vi.fn().mockReturnValue(10);

    const result = addMock(5, 6, 7);

    expect(result).toBe(10);
    expect(addMock).toHaveBeenCalledTimes(1);
    expect(addMock).toHaveBeenCalledWith(5, 6, 7);
  });

  it('shows how mock clearing works', () => {
    const spy = vi.spyOn(calculator, 'add');
    const result = calculator.add(2, 3);
    expect(result).toBe(5);
    expect(spy).toHaveBeenCalledTimes(1);

    spy.mockClear();

    const result2 = calculator.add(5, 5);
    expect(result2).toBe(10);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('shows how mockReset() works for spies', () => {
    const spy = vi.spyOn(calculator, 'add');
    spy.mockReturnValue(10);

    const result = calculator.add(4, 5);
    expect(result).toBe(10);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(4, 5);

    spy.mockReset();
    const result2 = calculator.add(5, 6);
    expect(result2).toBe(11);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('shows how mockReset() works for pure mocks', () => {
    const spy = vi.fn().mockReturnValue(10);

    const result = spy(5, 5);
    expect(result).toBe(10);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(5, 5);

    spy.mockReset();
    const result2 = spy(5, 7);
    expect(result2).toBe(undefined);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(5, 7);
  });

  it('shows how mockRestore() works', () => {
    const spy = vi.spyOn(calculator, 'add');
    spy.mockReturnValue(99);

    const result = calculator.add(2, 7);
    expect(result).toBe(99);
    expect(spy).toHaveBeenCalledTimes(1);

    spy.mockRestore(); // also does a mockClear() and a mockReset()
    const result2 = calculator.add(2, 7);
    expect(result2).toBe(9);
    expect(spy).toHaveBeenCalledTimes(0);
  });

  it.skipIf(skipTest)('should add two numbers V2', () => {
    const result = calculator.add(3, 3);
    expect(result).toBe(5);
  });

  it.skipIf(!runSlowTests)('should add two numbers V3', () => {
    const result = calculator.add(4, 3);
    expect(result).toBe(5);
  });
});
