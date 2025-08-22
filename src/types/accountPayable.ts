export interface IAccountPayable {
  id: string;
  supplierId: string;
  description: string;
  category: string;
  originalAmount: number;
  paidAmount: number;
  issueDate: string;
  dueDate: string;
  status: string;
  notes: string;
}

export interface IAccountPayableForm {
  supplierId: string;
  description: string;
  category: string;
  originalAmount: number;
  paidAmount: number;
  issueDate: string;
  dueDate: string;
  status: string;
  notes: string;
}
