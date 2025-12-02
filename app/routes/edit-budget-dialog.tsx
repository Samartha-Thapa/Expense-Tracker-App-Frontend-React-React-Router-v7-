import type React from "react"
import { useState, useEffect } from "react"
import { Button, Input, Label, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/shadcn-components"
import type { Category, EditBudget, EditBudgetDialogProps } from "~/lib/types"
import { getCategories } from "~/api/api"

export function EditBudgetDialog({ budget, open, onOpenChange, onSave }: EditBudgetDialogProps) {
  const [formData, setFormData] = useState<EditBudget>({
    id: 0,
    category: {
      id: "",
      name: "",
    },
    limit: "",
    period: "",
    start_date: new Date(),
    end_date: new Date(),
    spent: 0,
    active: false,
    transactions: [],
    percentage: 0,
  });
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    if (budget) {
      setFormData(budget)
    }
    async function fetchCategories() {
      const data = await getCategories();
      setCategories(data);
    }
    fetchCategories()
  }, [budget, open])

  useEffect(() => {
    cnvPeriod();
  }, [formData?.start_date, formData?.end_date, formData?.id])
  
  const cnvPeriod = () => {
    if(!formData?.start_date || !formData?.end_date) return;
    const created = new Date(formData.start_date);
    const end = new Date(formData.end_date);
    const diffMs = end.getTime() - created.getTime() ;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if(diffDays >= 7 && diffDays < 14) {
      setFormData({ ...formData, period:"weekly" });
    } else if (diffDays >= 28 && diffDays <= 31) {
      setFormData({ ...formData, period:"monthly" });
    } else if (diffDays >= 365 && diffDays <= 366 ){
      setFormData({ ...formData, period:"yearly" });
    }
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData) {
      onSave(formData)
      onOpenChange(false)
    }
  }

  if (!formData) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Budget</DialogTitle>
          <DialogDescription>Update your budget limit</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={String(formData.category.id || "")} onValueChange={(value) => {
              const selected = categories.find((cat) => String(cat.id) === value);
              if(selected) {
                setFormData({
                  ...formData,
                  category: {id: selected.id, name: selected.name}
                })
              }}  
            }
              >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={String(cat.id)}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="limit">Budget Limit</Label>
              <Input
                id="limit"
                type="number"
                placeholder="0.00"
                step="0.01"
                value={formData.limit}
                onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="period">Period</Label>
              <Select value={formData.period || ""} onValueChange={(value) => setFormData({ ...formData, period: value})}>
                <SelectTrigger id="period">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="spent">Currently Spent</Label>
            <Input
              id="spent"
              type="number"
              placeholder="0.00"
              step="0.01"
              value={formData.spent}
              disabled
              className="bg-muted"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Save Changes
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
