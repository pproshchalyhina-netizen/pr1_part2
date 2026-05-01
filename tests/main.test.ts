import { calculateBalance, getMonthlyCategorySummary } from '../refactored/main';

describe('Financial Utils', () => {
    const mockData = [
        { type: 'income', amount: 100, category: 'Salary', date: '2026-05-01' },
        { type: 'expense', amount: 50, category: 'Food', date: '2026-05-02' },
        { type: 'expense', amount: 30, category: 'Food', date: '2026-05-15' },
        { type: 'income', amount: 200, category: 'Bonus', date: '2026-06-01' }
    ];

    test('calculateBalance correctly sums income and subtracts expenses', () => {
        expect(calculateBalance(mockData as any)).toBe(220);
    });

    test('calculateBalance returns 0 for empty array', () => {
        expect(calculateBalance([])).toBe(0);
    });

    test('getMonthlyCategorySummary groups items correctly for May', () => {
        const summary = getMonthlyCategorySummary(mockData as any, 4); // May is 4
        expect(summary).toEqual({ 'Salary': 100, 'Food': 80 });
    });

    test('getMonthlyCategorySummary returns empty object if no data for month', () => {
        const summary = getMonthlyCategorySummary(mockData as any, 10);
        expect(summary).toEqual({});
    });

    test('calculateBalance handles negative amounts correctly', () => {
        const data = [{ type: 'income', amount: -100, category: 'Err', date: '2026-05-01' }];
        expect(calculateBalance(data as any)).toBe(-100);
    });

    test('getMonthlyCategorySummary handles empty data', () => {
        expect(getMonthlyCategorySummary([], 5)).toEqual({});
    });

    test('getMonthlyCategorySummary counts only specified month', () => {
        const summary = getMonthlyCategorySummary(mockData as any, 5); // June
        expect(summary).toEqual({ 'Bonus': 200 });
    });

    test('Integration: summary amounts match total transactions', () => {
        const summary = getMonthlyCategorySummary(mockData as any, 4);
        const total = Object.values(summary).reduce((a, b) => a + b, 0);
        expect(total).toBe(180); // 100 (Salary) + 50 (Food) + 30 (Food)
    });
});