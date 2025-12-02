import { Edit2, FilterIcon, Search, Trash2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useCookies } from "react-cookie"
import { deleteTransaction, getTransactions, updateTransactions } from "~/api/api"
import { AddTransactionDialog } from "~/components/add-transaction-dialog"
import { EditTransactionDialog } from "~/components/edit-transaction-dialog"
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Input } from "~/components/shadcn-components"
import type { EditTransaction, Transaction } from "~/lib/types"

export default function TransactionListPage() {
    const [transactions, setTranscations] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [cookies] = useCookies();
    const [editingTransaction, setEditingTransaction] = useState<(typeof transactions)[0] | null>(null)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [filterTransactions, setFilterTransactions] = useState<Transaction[]>([]);

    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      async function fetchTransactions() {
        setLoading(true);
        try{
          const data = await getTransactions(cookies.token);
          setTranscations(data);
          setFilterTransactions(data);
        } catch (err) {
          console.error(err);
        }finally{
          setLoading(false);
        }
      }
      fetchTransactions();

      return () => {
        if(debounceRef.current) clearTimeout(debounceRef.current);
      }
    }, [cookies.token])
    
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      const text = e.target.value;

      if (debounceRef.current) clearTimeout(debounceRef.current);

      debounceRef.current = setTimeout(() => {
        const q = text.trim().toLowerCase();

        if(q === "" ){
          setFilterTransactions(transactions);
          return;
        }

        const filtered = transactions.filter((tx) => {
          return (
          (tx.description ?? "").toLowerCase().includes(q) ||
          (tx.category?.name ?? "").toLowerCase().includes(q)
          );
      })

      setFilterTransactions(filtered);
      }, 800)
    }

    const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + Math.abs(Number(tx.amount)), 0)

    const handleEditTransaction = (transaction: (typeof transactions)[0]) => {
      setEditingTransaction(transaction);
      setEditDialogOpen(true);
    }

const handleSaveTransaction = async (updatedTransaction: EditTransaction) => {
  try {
    updatedTransaction.amount = String(Math.abs(Number(updatedTransaction.amount)));

    const data = await updateTransactions(cookies.token, updatedTransaction);

    setTranscations(prev =>
      prev.map(tx =>
        tx.id === updatedTransaction.id
          ? { ...tx, ...updatedTransaction }
          : tx
      )
    );
  } catch (err) {
    console.error(err);
  }
};

    const handleDeleteTransaction = async (transaction: Transaction) => {
        try {
          const data = await deleteTransaction(cookies.token, transaction.id);
            setTranscations(prev => prev.filter(tx => tx.id !== transaction.id));
            setFilterTransactions(prev => prev.filter(tx => tx.id !== transaction.id));
        } catch (err) {
            console.log(err);
        }
    }
    if(loading) return <div>Loading...</div>
    return (
      <>
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Transcations</h1>
                    <p className="text-muted-foreground mt-1">View and manage all your transactions</p>
                </div>
                <AddTransactionDialog setTransactions={setTranscations} />
            </div>

            {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Income</p>
                    <p className="text-2xl font-bold text-green-500">${totalIncome.toFixed(2)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📈</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Expenses</p>
                    <p className="text-2xl font-bold text-destructive">${totalExpense.toFixed(2)}</p>
                  </div>
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📉</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>


            {/* Filters */}
            <Card>
                <CardContent className="">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-3 w-4 h-4" />
                            <Input placeholder="Search transactions..." className="pl-10" onChange={(e) => handleSearch(e)}/>
                        </div>
                    <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                        <FilterIcon className="w-4 h-4 mr-2" />
                    </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Transactions List */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>All your income and expenses</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b">
                                <tr className="text-left font-semibold ">
                                  <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                                  <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                                  <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                                  <th className="text-right py-3 px-4 font-semibold text-foreground">Amount</th>
                                  <th className="text-right py-3 px-4 font-semibold text-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterTransactions.map((tx) => (
                                    <tr key={tx.id} className="border-b border-border hover:bg-muted/50 transition-colors text-foreground">
                                        <td className="py-3 px-4">{tx.description}</td>
                                        <td className="py-3 px-4">{tx.category.name}</td>
                                        <td className="py-3 px-4">{tx.date}</td>
                                        <td 
                                            className={`py-3 px-4 text-right font-semibold ${tx.type === "income" ? "text-green-500" : "text-red-500"}`}
                                            >   {tx.type === "income" ? "+" : "-"}
                                                ${Number(tx.amount).toFixed(2)}
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                          <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                              <Button variant="ghost" size="sm">
                                                ⋮
                                              </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                              <DropdownMenuItem onClick={() => handleEditTransaction(tx)}>
                                                <Edit2 className="w-4 h-4 mr-2" />
                                                Edit
                                              </DropdownMenuItem>
                                              <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteTransaction(tx)}>
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Delete
                                              </DropdownMenuItem>
                                            </DropdownMenuContent>
                                          </DropdownMenu>
                                        </td>  
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
              <EditTransactionDialog 
                transaction={editingTransaction}
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                onSave={handleSaveTransaction}
              />
        </>
    )
}