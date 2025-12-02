export type Category = {
    id:string;
    name: string;
    color?: string;
    icon?:string;   
    spent?: number;
    transactions?: Transaction[];
}

export type Transaction = {
    id: number;
    user_id: number;
    description: string;
    amount: string;
    category: Category;
    date: string;
    type: "income" | "expense";
    created_at: string;
    updated_at: string;
}   

export type Budget = {
    id: number;
    category: Category;
    limit: string;
    spent: number;
    percentage: number;
    period?: string;
    start_date: Date;
    active: boolean;
    transactions: Transaction[]; 
    end_date?: Date;   
}

export type User = {
    id: number;
    name: string;
    email: string;
    email_verified_at: string;
}

export type EditTransaction = {
  id: number;
  description: string;
  category: { id: string; name: string };
  amount: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  date: string;
  type: "expense" | "income";
}

export type EditTransactionDialogProps = {
  transaction: EditTransaction | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (transaction: EditTransaction) => void
}

export type EditBudget = {
  id: number
  category: { id: string; name: string}
  limit: string
  period?: string
  start_date: Date
  end_date?: Date
  spent: number;
  percentage: number;
  active: boolean;
  transactions: Transaction[]; 
}


export type EditBudgetDialogProps = {
  budget: EditBudget | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (budget: EditBudget) => void
}