export interface TransactionItem {
  productCode: string
  productName: string
  quantity: number
  unitPrice: number
  subtotal: number
}

export interface TransactionSummary {
  id: string
  clientTransactionId: string
  checkoutId: string
  completedAt: string
  totalAmount: number
  itemCount: number
  createdAt: string
}

export interface TransactionDetail extends TransactionSummary {
  items: TransactionItem[]
}

export interface TransactionPage {
  items: TransactionSummary[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}