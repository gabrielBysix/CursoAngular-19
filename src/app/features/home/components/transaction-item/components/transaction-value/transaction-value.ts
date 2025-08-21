import { Component, computed, input } from '@angular/core';
import { ITransaction } from '../../../../../../shared/interfaces/ITransaction';
import { TransactionType } from '../../../../../../shared/enums/transactionType';


const cssClasses = {
  [TransactionType.INCOME]: 'income',
  [TransactionType.OUTCOME]: 'outcome',
};

@Component({
  selector: 'app-transaction-value',
  imports: [],
  templateUrl: './transaction-value.html',
  styleUrl: './transaction-value.scss',
  host: {
    '[class]': 'cssClass()',
  },
})
export class TransactionValue {
  transaction = input.required<ITransaction>();

  cssClass = computed(() => {
    return cssClasses[this.transaction().type as TransactionType];
  });
}
