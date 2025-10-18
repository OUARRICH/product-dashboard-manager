import { ShortDatePipe } from './short-date.pipe';

describe('ShortDatePipe', () => {
  let pipe: ShortDatePipe;

  beforeEach(() => {
    pipe = new ShortDatePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should format date as "25 J 2025" for July 25, 2025', () => {
    const date = '2025-07-25T10:30:00Z';
    const result = pipe.transform(date);
    expect(result).toBe('25 J 2025');
  });

  it('should format date as "1 J 2025" for January 1, 2025', () => {
    const date = '2025-01-01T00:00:00Z';
    const result = pipe.transform(date);
    expect(result).toBe('1 J 2025');
  });

  it('should format date as "15 D 2024" for December 15, 2024', () => {
    const date = '2024-12-15T12:00:00Z';
    const result = pipe.transform(date);
    expect(result).toBe('15 D 2024');
  });

  it('should handle Date object', () => {
    const date = new Date('2025-03-10T08:00:00Z');
    const result = pipe.transform(date);
    expect(result).toBe('10 M 2025');
  });

  it('should return empty string for null', () => {
    const result = pipe.transform(null);
    expect(result).toBe('');
  });

  it('should return empty string for undefined', () => {
    const result = pipe.transform(undefined);
    expect(result).toBe('');
  });

  it('should return empty string for invalid date', () => {
    const result = pipe.transform('invalid-date');
    expect(result).toBe('');
  });

  it('should format all months correctly', () => {
    const testCases = [
      { date: '2025-01-15', expected: '15 J 2025' },  // Janvier
      { date: '2025-02-15', expected: '15 F 2025' },  // Février
      { date: '2025-03-15', expected: '15 M 2025' },  // Mars
      { date: '2025-04-15', expected: '15 A 2025' },  // Avril
      { date: '2025-05-15', expected: '15 M 2025' },  // Mai
      { date: '2025-06-15', expected: '15 J 2025' },  // Juin
      { date: '2025-07-15', expected: '15 J 2025' },  // Juillet
      { date: '2025-08-15', expected: '15 A 2025' },  // Août
      { date: '2025-09-15', expected: '15 S 2025' },  // Septembre
      { date: '2025-10-15', expected: '15 O 2025' },  // Octobre
      { date: '2025-11-15', expected: '15 N 2025' },  // Novembre
      { date: '2025-12-15', expected: '15 D 2025' }   // Décembre
    ];

    testCases.forEach(({ date, expected }) => {
      expect(pipe.transform(date)).toBe(expected);
    });
  });
});

