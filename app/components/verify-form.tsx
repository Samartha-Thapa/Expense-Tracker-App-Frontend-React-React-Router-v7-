import { useCookies } from "react-cookie";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router";

export const VerifyForm = () => {
    const [email, setEmail] = useState<string | null>(null);
    const [cookies, setCookie, removeCookie] = useCookies(["token"]);
    const [code, setCode] = useState("");
    const navigation = useNavigate();
    const searchParams = new URLSearchParams(window.location.search);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


        useEffect(() => {
            // Get email from query params safely on client
            const emailParam = searchParams.get("email");
            setEmail(emailParam);
        }, [searchParams]);
    const handleVerify = async () => {
        setLoading(true);
        setError("");

        try{
            const res = await fetch("http://127.0.0.1:8000/api/verifyCode", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({ email, code}),
            });

            const data = await res.json();

            if(!res.ok) {
                setError(data.message || "Verification failed");
                setLoading(false);
                return;
            }
            removeCookie("token", { path: "/"});
            setCookie("token", data.access_token, { path: "/", maxAge: 60 * 60 * 24 * 7 });
            // localStorage.setItem("token", data.access_token);

            setMessage("Email verified successfully! Redirecting...");

            // Redirect to dashboard or home page
            setTimeout(() => {
                navigation("/");
            }, 2000);
        } catch(err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return(
                <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
                    <h1 className="text-2xl font-bold text-center text-gray-800">
                        Verify Your Email
                    </h1>
                    <p className="text-center text-gray-600 mt-2">
                        We sent a code to <span className="font-semibold">{email}</span>
                    </p>

                    <div className="mt-6">
                        <input
                            type="text"
                            placeholder="Enter verification code"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full border rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            maxLength={6}
                        />
                    </div>

                    {error && (
                        <p className="mt-3 text-sm text-red-500 text-center">{error}</p>
                    )}
                    {message && (
                        <p className="mt-3 text-sm text-green-600 text-center">{message}</p>
                    )}

                    <button
                        onClick={handleVerify}
                        disabled={loading || code.length !== 6}
                        className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                    >
                        {loading ? "Verifying..." : "Verify"}
                    </button>
        </div>
    )
}