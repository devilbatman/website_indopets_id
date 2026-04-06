"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === "admin@indopets.id" && password === "admin123") {
            router.push("/admin/dashboard");
        } else {
            setError("Invalid credentials. Try admin@indopets.id / admin123");
        }
    };

    return (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
            <div className="glass-panel" style={{ width: "100%", maxWidth: "420px", padding: "2.5rem", borderRadius: "1.5rem" }}>
                <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem", textAlign: "center" }}>Admin Login</h1>
                <p style={{ color: "var(--text-secondary)", textAlign: "center", marginBottom: "2rem" }}>Enter your credentials to access the CMS.</p>

                {error && <div style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", padding: "0.75rem", borderRadius: "0.5rem", marginBottom: "1rem", fontSize: "0.875rem", textAlign: "center", border: "1px solid rgba(239, 68, 68, 0.2)" }}>{error}</div>}

                <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 600 }}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@indopets.id"
                            style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none", transition: "border-color var(--transition-fast)" }}
                            onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                            required
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 600 }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none", transition: "border-color var(--transition-fast)" }}
                            onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: "100%", padding: "1rem", marginTop: "1rem", display: "flex", justifyContent: "center", fontSize: "1.05rem" }}>Sign In</button>
                </form>
            </div>
        </div>
    );
}
