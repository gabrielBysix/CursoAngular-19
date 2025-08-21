import { Component, computed, input } from '@angular/core';
import { BalanceCard } from './components/balance-card/balance-card';

@Component({
  selector: 'app-balance',
  imports: [BalanceCard],
  templateUrl: './balance.html',
  styleUrl: './balance.scss',
})
export class Balance {
  transactions = input.required<Array<{ value: number; type: string }>>();

  totalIncomes = computed(() => {
    return this.transactions()
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.value, 0);
  });

  totalOutcomes = computed(() => {
    return this.transactions()
      .filter((t) => t.type === 'outcome')
      .reduce((acc, t) => acc + t.value, 0);
  });

  balance = computed(() => {
    return this.totalIncomes() - this.totalOutcomes();
  });
}
