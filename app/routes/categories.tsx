import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { getUserCategories } from "~/api/api";
import { Card, CardContent } from "~/components/shadcn-components";
import type { Category } from "~/lib/types";
import { useAuthCheck } from "~/hooks/authCheck";

export default function Categories() {
  const { user } = useAuthCheck();
  const [categoriesData, setCategoriesData] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [cookies] = useCookies();

  useEffect(() => {
    async function fetchCategoriesData () {
      if(!user?.id) return;
      setLoading(true);
      const data = await getUserCategories(cookies.token, user.id);
      setCategoriesData(data);
      setLoading(false);
    }
    fetchCategoriesData();
  }
  ,[user, cookies.data])
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Categories</h1>
              <p className="text-muted-foreground mt-1">Analyse your expense categories</p>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoriesData.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-xl`}
                        >
                          {category.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">{(category.transactions ?? []).length ?? 0} transactions</p>
                        </div>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm text-muted-foreground">Total Spent</p>
                      <p className="text-2xl font-bold text-foreground">${category.spent}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
    )
}