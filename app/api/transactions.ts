import type { Transaction } from "~/lib/types";
import api from "./axios";

export async function getTransactions(cookie: string): Promise<Transaction[]> {
    try {
        const response = await api.get('/transactions', {
            headers: {
                Authorization: `Bearer ${cookie}`,
                Accept: 'application/json',
            }
        })

        const normalizedData: Transaction[] = response.data.map((tx: any) => ({
            ...tx,
            amount: Number(tx.amount),
        }));

        return normalizedData
        
    } catch (err) {
        console.error(err);
        return [];
    }
}

export const getUserTransaction = async (cookie:string, id:number) => {
    try{
        const response = await api.get(`/transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${cookie}`,
                Accept: 'application/json',
                "Content-Type": "application/json",
            }
        });
        return response.data;
    }catch(err) {
        console.error(err);
        return null;
    }
}

export const addTransactions = async (cookie: string, formData: {description: string, category: string, amount: string, type: string, date: string}) => {
    try {
        const response = await api.post(
            '/transactions',
            {
                description: formData.description,
                category_id: formData.category,
                amount: parseFloat(formData.amount),
                type: formData.type,
                date: formData.date,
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

export const updateTransactions = async (cookie: string, formData: Transaction) => {
    try { 
        const response = await api.post(
            `/transactions/${formData?.id}`, {
                description: formData.description,
                category_id: formData.category.id,
                amount: formData.amount,
                type: formData.type,
                date: formData.date,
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

export const deleteTransaction = async (cookie: string, id: number) => {
    try {
        const response = await api.delete(`/transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${cookie}`,
                'Content-Type': 'application/json',
            }
        })
        return response.data
    } catch(err) {
        console.error(err);
    }
}