import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    route("/", "layouts/AppLayout.tsx", [
        index("routes/home.tsx"),
        route("transactions", "routes/transactions.tsx"),
        route("transactions/new", "routes/transactions.new.tsx"),
        route("transactions/$id", "routes/transactions.$id.tsx"),
        route("budget", "routes/budget.tsx"),
        route("profile", "routes/profile.tsx"),
        route("reports", "routes/reports.tsx"),
        route("categories", "routes/categories.tsx"),
    ]),
    route("register", "routes/register.tsx"),
    route("login", "routes/login.tsx"),
    route("verify", "routes/verify.tsx"),
] satisfies RouteConfig;
