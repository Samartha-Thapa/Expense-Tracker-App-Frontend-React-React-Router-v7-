import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/shadcn-components"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { useEffect, useMemo, useState } from "react"
import type { Transaction, Category } from "~/lib/types"
import { getTransactions, getUserCategories } from "~/api/api"
import { useCookies } from "react-cookie"
import { useAuthCheck } from "~/hooks/authCheck"

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]

export default function ReportsPage() {
  const { user } = useAuthCheck();
  const [categoriesData, setCategoriesData] = useState<Category[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [cookies] = useCookies();

  useEffect(() => {
    if(!user?.id) return;

    const fetchData = async() => {
        setLoading(true);
        const [transactionsData, categoriesData ] = await Promise.all([
            getTransactions(cookies.token),
            getUserCategories(cookies.token, user.id),
        ]);
        setTransactions(transactionsData);
        setCategoriesData(categoriesData);
        setLoading(false);
    }
    fetchData();
}, [user?.id , cookies.token])


const {totalIncome, totalExpense, savings, monthlyData} = useMemo(() => {

    // Last 6 months data
    const monthly: { month: string; income: number; expenses: number }[] = [];
    const today = new Date();
    
    for(let i=5;i>=0;i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const monthName = date.toLocaleString("deafult", {month: "short"});
        const year = date.getFullYear();
        const month = date.getMonth();
        
        const monthIncome = transactions.filter((tx) => tx.type === "income" && new Date(tx.date).getMonth() === month && new Date(tx.date).getFullYear() === year).reduce((sum, tx) => sum + Number(tx.amount), 0);

        const monthExpense = transactions.filter((tx) => tx.type === "expense" && new Date(tx.date).getMonth() === month && new Date(tx.date).getFullYear() === year).reduce((sum, tx) => sum + Number(tx.amount), 0);

        monthly.push({ month: monthName, income: monthIncome, expenses: monthExpense});
        
    }
    const totalIncome = monthly.reduce((sum, m) => sum + m.income, 0);
    const totalExpense = monthly.reduce((sum, m) => sum + m.expenses, 0)
    const savings = totalIncome - totalExpense;
        return {
            totalIncome,
            totalExpense,
            savings,
            monthlyData: monthly,
        };
}, [transactions]);
    
    // const monthlyData = getLast6MonthsData();
    const filteredCategories = useMemo(()=>categoriesData.filter(category => (category.spent ?? 0) > 0),[categoriesData])

    if(loading) return <div>Loading...</div>
    if (!transactions.length) return <div>No transactions found</div>
  return (
    <div className="min-h-screen bg-background">
      <main className="flex-1 p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
              <p className="text-muted-foreground mt-1">Analyze your spending patterns and financial health</p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Income</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">${totalIncome.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Last 6 months</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalExpense.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Last 6 months</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${Number(savings) > 0 ? "text-green-500" : "text-red-500"}`}>${savings.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{Math.round((savings / totalIncome) * 100)}% saved</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Monthly</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${Math.round(totalExpense / 6).toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Expenses</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Income vs Expenses</CardTitle>
                <CardDescription>Monthly comparison over 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="var(--chart-2)" />
                    <Bar dataKey="expenses" fill="var(--chart-1)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expense Distribution</CardTitle>
                <CardDescription>Breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={filteredCategories}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, spent }) => `${name}: $${spent}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="spent"
                    >
                      {filteredCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Spending Trend</CardTitle>
              <CardDescription>Monthly expense trend over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="expenses" stroke="var(--chart-1)" strokeWidth={2} />
                  <Line type="monotone" dataKey="income" stroke="var(--chart-2)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
