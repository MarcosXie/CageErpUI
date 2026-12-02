import { api } from './api'
import type { TransactionDetail, TransactionPage } from '../types/transactions'

const endpoint = '/CageOutTransaction'

export async function getTransactions(page: number, pageSize = 50): Promise<TransactionPage> {
  const response = await api.get<TransactionPage>(endpoint, { params: { page, pageSize } })
  return response.data
}

export async function getTransaction(id: string): Promise<TransactionDetail> {
  const response = await api.get<TransactionDetail>(`${endpoint}/${id}`)
  return response.data
}