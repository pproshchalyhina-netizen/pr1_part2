/**
 * Represents a financial transaction.
 */
interface Transaction {
    type: 'income' | 'expense';
    amount: number;
    category: string;
    date: string;
}

/**
 * Calculates the total balance from an array of transactions.
 * @param transactions Array of transaction objects.
 * @returns The total net balance.
 */
export function calculateBalance(transactions: Transaction[]): number {
    return transactions.reduce((balance, transaction) => {
        return transaction.type === 'income' 
            ? balance + transaction.amount 
            : balance - transaction.amount;
    }, 0);
}

/**
 * Groups and sums transactions by category for a specific month.
 * @param data Array of transactions.
 * @param month Zero-based month index (0-11).
 * @returns An object mapping categories to their total amounts.
 */
export function getMonthlyCategorySummary(data: Transaction[], month: number): Record<string, number> {
    return data
        .filter(item => new Date(item.date).getMonth() === month)
        .reduce((summary, item) => {
            const category = item.category;
            summary[category] = (summary[category] || 0) + item.amount;
            return summary;
        }, {} as Record<string, number>);
}