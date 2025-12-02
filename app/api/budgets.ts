import type { Budget } from "~/lib/types";
import api from "./axios";

export async function getBudgets(cookie: string): Promise<Budget []> {
    try{
        const response = await api.get('/budgets', {
            headers: {
                Authorization: `Bearer ${cookie}`,
                'Accept': 'application/json',
            }
        })

        return response.data;
    } catch (err) {
        console.error(err);
        return [];
    }
}

export const addBudget = async (cookie:string, formData: {category: string, limit: string, period: string}) => {
    try {
        const response = await api.post(
            '/budgets',
            {
                category_id: formData.category,
                limit: formData.limit,
                period: formData.period,
            },
            {
                headers: {
                    Authorization: `Bearer ${cookie}`,
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                }
            }
                );
            return response.data;
    } catch(err) {
        console.error(err);
        return null;
    }
}

export const updateBudgets = async (cookie: string, 
    formData: Budget
) => {
    try {
        const response = await api.post(
            `/budgets/${formData?.id}`, {
              id: formData.id,
              category_id: formData.category.id,
              limit: formData.limit,
              period: formData.period,
            },
            {
                headers: {
                    Authorization: `Bearer ${cookie}`,
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                }
            }
        );
        return response.data;
    } catch (err) {
        console.error(err);
        return null;
    }
}

export const deleteBudget = async (cookie: string, id: number) => {
    try {
        const response = await api.delete(`/budgets/${id}`, {
            headers: {
                Authorization: `Bearer ${cookie}`,
                'Content-Type': 'application/json',
            }
        })
        return response.data;
    } catch(err) {
        console.error(err);
    }
}