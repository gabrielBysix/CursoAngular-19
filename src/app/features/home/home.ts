import { Component, signal } from '@angular/core';
import { Balance } from './components/balance/balance';
import { TransactionItem } from './components/transaction-item/transaction-item';
import { ITransaction } from '../../shared/interfaces/ITransaction';
import { TransactionType } from '../../shared/enums/transactionType';
import { NoTransactions } from "./components/no-transactions/no-transactions";

@Component({
  selector: 'app-home',
  imports: [Balance, TransactionItem, NoTransactions],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  transactions = signal<ITransaction[]>([
    { value: 100, type: TransactionType.INCOME, title: 'Salary' },
    { value: 50, type: TransactionType.OUTCOME, title: 'Rent' },
    { value: 75, type: TransactionType.INCOME, title: 'Freelance' },
    { value: 25, type: TransactionType.OUTCOME, title: 'Groceries' },
  ]);
}
