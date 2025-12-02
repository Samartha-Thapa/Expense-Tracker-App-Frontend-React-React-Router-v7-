import { Edit2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { deleteBudget, getBudgets, updateBudgets } from "~/api/api";
import AddBudgetDialog from "~/components/add-budget-dialog";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/shadcn-components";
import type { Budget, EditBudget } from "~/lib/types";
import { EditBudgetDialog } from "./edit-budget-dialog";

export default function Budget() {
  const [editingBudget, setEditingBudget] = useState<(typeof budgets)[0] | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [cookies] = useCookies();

  const [loading, setLoading] = useState(false);
  const [budgets, setBudget] = useState<Budget []>([]);
    useEffect(() => {
      async function fetchBudgets () {
        setLoading(true)
        const data = await getBudgets(cookies.token);
        setBudget(data);
        setLoading(false);
      }
      fetchBudgets();
    }, [cookies.token])


  const handleEditBudget = (budget: (typeof budgets)[0]) => {
    setEditingBudget(budget)
    setEditDialogOpen(true)
  }

    const handleSaveBudget = async (updatedBudget: EditBudget) => {
      try {
        const data = await updateBudgets(cookies.token, updatedBudget);
          setBudget(prev => 
            prev.map(bg => bg.id === updatedBudget.id ? { ...bg, ...updatedBudget} : bg)
          );
      } catch(err) {
        console.error(err);
      }
    }

    const handleDeleteBudget = async (budget: Budget) => {
      try {
        const data = deleteBudget(cookies.token, budget.id)
      } catch (err) {
        console.error(err);
      }
    }
    const totalBudget = budgets.reduce((sum, b) => sum + Number(b.limit), 0)
    const totalSpent = budgets.reduce((sum, b) => sum + Number(b.spent), 0)
    return (
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Budget Management</h1>
              <p className="text-muted-foreground mt-1">Set and track your spending limits</p>
            </div>
            <AddBudgetDialog />
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalBudget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits:2 })}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalSpent.toLocaleString(undefined, { minimumFractionDigits:2, maximumFractionDigits:2})}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">${(totalBudget - totalSpent).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
              </CardContent>
            </Card>
          </div>

          {/* Budget List */}
          <Card>
            <CardHeader>
              <CardTitle>Budget Categories</CardTitle>
              <CardDescription>Manage your spending limits by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {budgets.map((budget) => (
                  <div key={budget.id} className="space-y-3 pb-6 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{budget.category.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          ${budget.spent} of ${budget.limit}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEditBudget(budget)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteBudget(budget)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          budget.percentage > 90
                            ? "bg-destructive"
                            : budget.percentage > 75
                              ? "bg-chart-4"
                              : "bg-primary"
                        }`}
                        style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground text-right">{budget.percentage}% used</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
      <EditBudgetDialog
        budget={editingBudget}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSave={handleSaveBudget}
      />
        </div>
    )
}