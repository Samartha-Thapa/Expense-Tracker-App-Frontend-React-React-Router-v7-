import api from "./axios";

export const getUserCategories = async(cookie:string, id: number) => {
    try{ 
        const response = await api.get(`/categories/${id}`, {
            headers: {
                Authorization: `Bearer ${cookie}`,
                Accept: 'application/json',
            }
        });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

export const getCategories = async() => {
    try{
        const response = await api.get("/categories", {
            headers: {

                Accept: 'applications/json',
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    } catch (err) {
        console.error(err);
        return [];
    }
}
