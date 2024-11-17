import { CategorizedTransaction, Category } from "./entities";

// export const serverUrl = 'http://localhost:8000';
// export const serverUrl = 'https://ted-expense-tracker.herokuapp.com';
export const serverUrl = 'https://ted-expense-tracker-d20e9d5230dd.herokuapp.com'

export const apiUrlFragment = '/api/v1/';

export type StringToTransactionsLUT = {
  [key: string]: CategorizedTransaction[];
}
