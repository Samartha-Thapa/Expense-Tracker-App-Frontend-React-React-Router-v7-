import { useEffect, useState } from "react";
import { useCookies } from "react-cookie"
import type { User } from "~/lib/types";

export const useAuthCheck = () => {
    const [cookies] = useCookies(["token"]);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setLoading(true);
        const checkAuth = async () => {
            try {
                const response = await fetch('http://127.0.0.1:8000/api/user', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${cookies.token}`,
                        'Accept': 'application/json'
                    },                
                });
                if (!response.ok) throw Error('Not logged in');
                const data = await response.json();
                setUser(data.user);
                setIsLoggedIn(data.logged_in);
            }catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            } 
            }
        if(cookies.token) checkAuth();
        else setLoading(false);
    },[cookies.token]);

    return { user, loading, isLoggedIn};
}