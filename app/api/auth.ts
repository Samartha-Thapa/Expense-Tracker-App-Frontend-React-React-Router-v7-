import api from "./axios";

export async function registerUser(formData: {email: string, userName: string, password: string, confirmPassword: string}) {
    try{ 
        const response = await api.post('/register', {
            email: formData.email,
            name: formData.userName,
            password: formData.password,
            confirmPassword: formData.confirmPassword,
        },
        {
            headers: {  
                'Content-Type': 'application/json',
                Accept: 'application/json',
            }
        });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

export async function loginUser(formData: {email: string, password: string}) {
    try {
        const response = await api.post('/login', {
            email: formData.email,
            password: formData.password,
        },
        {
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            }
        });
        return response.data;
    } catch(err) {
        console.error(err);
    }
}