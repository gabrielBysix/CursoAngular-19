import { TransactionType } from '../enums/transactionType';

export interface ITransaction {
  type: TransactionType;
  title: string;
  value: number;
}
