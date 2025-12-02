import type { Route } from "./+types/home";
import { CartesianGrid, ResponsiveContainer, Line, Tooltip, XAxis, YAxis, LineChart } from "recharts";
import { Link } from "react-router";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/shadcn-components";
import { useEffect, useState } from "react";
import type { Budget, Transaction } from "~/lib/types";
import { useCookies } from "react-cookie";
import { getBudgets, getTransactions } from "~/api/api";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Expense Tracker" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [cookies] = useCookies();
      const [transactions, setTranscations] = useState<Transaction[]>([]);
    const [budgets, setBudget] = useState<Budget []>([]);
    useEffect(() => {
      async function fetchTransactions() {
        setLoading(true);
        const data = await getTransactions(cookies.token);
        setTranscations(data);
        setLoading(false);
      }
      fetchTransactions();
      async function fetchBudgets () {
        setLoading(true)
        const data = await getBudgets(cookies.token);
        setBudget(data);
        setLoading(false);
      }
      fetchBudgets();
    }, [cookies.token])
    

    const totalSpent = budgets.reduce((sum, b) => sum + Number(b.spent), 0)
    const monthlyBudget =  budgets.reduce((sum, b) => sum + Number(b.limit), 0)
    const remaining = monthlyBudget - totalSpent;
    const uniqueCategory = new Set(budgets.map(b => b.category.id));
    const totalCategory = uniqueCategory.size;

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const chartData = months.map((month, index) => {
      const spent = transactions.filter(t => new Date(t.created_at).getMonth() === index && t.type === "expense").reduce((sum ,t) => sum + Number(t.amount), 0);
      const budget = budgets.filter(b => new Date(b.start_date).getMonth() === index).reduce((sum, b) => sum + Number(b.limit), 0);

      return { month, spent, budget};
    });
  return (
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your financial overview</p>
        </div>

        {/* Key Mertics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits:2 })}</div>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${monthlyBudget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits:2 })}</div>
                <p className="text-xs text-muted-foreground mt-1">Monthly limit</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${totalSpent > monthlyBudget ? "text-red-500" : "text-green-500"}`}>${remaining.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits:2 })}</div>
                <p className='text-xs mt-1 "text-muted-foreground"}'>{Math.round((remaining / monthlyBudget) * 100)}% left</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCategory}</div>
                <p className="text-xs text-muted-foreground mt-1">Active categories</p>
              </CardContent>
            </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Spending Trend</CardTitle>
              <CardDescription>Monthly spending vs budget</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="spent" stroke="var(--chart-1)" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="budget"
                    stroke="var(--chart-2)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
              <CardDescription>Spending by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {budgets.map((b) => (
                  <div key={b.category.name}
                    className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{b.category.name}</span>
                        <span className="text-muted-foreground">${b.spent}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${b.percentage}%`, minWidth:'2px'}}></div>
                      </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <Link to="/transactions">
            <Button variant="outline">View Transactions</Button>
          </Link>
          <Link to="/budget">
            <Button>Manage Budget</Button>
          </Link>
        </div>
      </div>
  );
}
