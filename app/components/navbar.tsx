import { Wallet, Home, TrendingUp, PieChart, BarChart3, LogOutIcon, LogInIcon } from "lucide-react";
import { useCookies } from "react-cookie";
import { Link, useLocation, useNavigate } from "react-router"
import { useAuthCheck } from "~/hooks/authCheck";
import { cn } from "~/lib/utils";

const navItems = [
    {id: 1, href: "/", label: "Dashboard", icon: Home},
    {id: 2, href: "/budget", label: "Budget", icon:Wallet },
    {id: 3, href: "/transactions", label: "Transactions", icon:TrendingUp },
    {id: 4, href: "/categories", label: "Categories", icon:PieChart },
    {id: 5, href: "/reports", label: "Reports", icon:BarChart3 },
]
export default function Navbar() {
    const location = useLocation();
    const pathname = location.pathname; 
    const { user, isLoggedIn} = useAuthCheck();   
    const [cookies, removeCookie] = useCookies(["token"]);
    const navigate = useNavigate();

    async function handleLogOut() {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/logout', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${cookies.token}`,
                    'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Logout Failed');

            removeCookie("token", { path: "/" }); // only after successful logout
            navigate("/login");
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <nav className="border-b border-border bg-card">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Wallet className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-lg hidden sm:inline">ExpenseTracker</span>
                    </Link>

                    <div className="flex items-center gap-1">
                        {navItems.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.href
                            return (
                                <Link 
                                    key={item.id}
                                    to={item.href}
                                    className={cn("flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors", isActive ? "bg-primary text-white" : "text-foreground hover:bg-muted")}
                                >
                                        <Icon className="w-4 h-4" />
                                        <span className="hidden sm:inline">{item.label}</span>
                                </Link>
                            )
                        })}
                        {isLoggedIn? 
                            (
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-foreground hover:bg-muted"
                                        onClick={handleLogOut}
                                >
                                    <LogOutIcon className="w-4 h-4" />
                                    <span className="hidden sm:inline">Logout</span>
                                </button>
                            ):(
                                <Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-foreground hover:bg-muted">
                                    <LogInIcon className="w-4 h-4" />
                                    <span className="hidden sm:inline">SignIn</span>
                                </Link>
                            )
                        }
                    </div>
                </div>
            </div>
        </nav>
    )
}