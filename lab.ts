
console.log("Task 1 Row sums of matrix\n");

const matrix: number[][] = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
];

matrix.forEach((row, i) => console.log(`Row ${i}: [${row.join(", ")}]`));

type ArraySumDelegate = (matrix: number[][]) => number[];

const getRowSumsLambda: ArraySumDelegate = (m) => m.map(row => row.reduce((sum, val) => sum + val, 0));

const getRowSumsAnonymous: ArraySumDelegate = function(m: number[][]): number[] {
    const result: number[] = [];
    for (let i = 0; i < m.length; i++) {
        let sum = 0;
        for (let j = 0; j < m[i].length; j++) {
            sum += m[i][j];
        }
        result.push(sum);
    }
    return result;
};

console.log("\nlambda expression:");
console.log("Row sums:", getRowSumsLambda(matrix));

console.log("\nanonymous method:");
console.log("Row sums:", getRowSumsAnonymous(matrix));


console.log("\nTask 2-3 Bank account Overdraft\n");

type OverdraftEvent = {
    account: string;
    balance: number;
    attempted: number;
    shortage: number;
};

type OverdraftHandler = (event: OverdraftEvent) => void;

class BankAccount {
    private balance: number;
    private creditLimit: number;
    private overdraftHandlers: OverdraftHandler[] = [];

    constructor(public account: string, balance: number, creditLimit: number) {
        this.balance = balance;
        this.creditLimit = creditLimit;
    }

    onOverdraft(handler: OverdraftHandler): void {
        this.overdraftHandlers.push(handler);
    }

    private triggerOverdraft(attempted: number): void {
        const event: OverdraftEvent = {
            account: this.account,
            balance: this.balance,
            attempted: attempted,
            shortage: attempted - (this.balance + this.creditLimit)
        };
        this.overdraftHandlers.forEach(handler => handler(event));
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposit: +${amount} UAH. Balance: ${this.balance} UAH`);
    }

    withdraw(amount: number): boolean {
        const available = this.balance + this.creditLimit;
        
        if (amount > available) {
            this.triggerOverdraft(amount);
            return false;
        }
        
        this.balance -= amount;
        console.log(`Withdrawal: -${amount} UAH. Balance: ${this.balance} UAH`);
        return true;
    }

    getInfo(): string {
        return `Account ${this.account}: ${this.balance} UAH (credit limit: ${this.creditLimit} UAH, available: ${this.balance + this.creditLimit} UAH)`;
    }
}

const myAccount = new BankAccount("UA123456789", 1000, 500);

myAccount.onOverdraft((e) => {
    console.log(`\nOVERDRAFT! Account ${e.account}: attempted to withdraw ${e.attempted} UAH, shortage: ${e.shortage} UAH\n`);
});

myAccount.onOverdraft(function(e: OverdraftEvent) {
    console.log(`WARNING: Balance: ${e.balance} UAH. Operation for ${e.attempted} UAH rejected!`);
});

console.log(myAccount.getInfo());

myAccount.deposit(500);

myAccount.withdraw(800);

myAccount.withdraw(1500);

myAccount.withdraw(600);

myAccount.withdraw(200);

console.log(myAccount.getInfo());
