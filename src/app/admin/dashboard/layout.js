"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function DashboardLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        router.push("/admin/login");
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* Sidebar */}
            <aside className="glass-panel" style={{ width: "260px", padding: "2rem 1.5rem", display: "flex", flexDirection: "column", borderRight: "1px solid var(--border-color)", borderTop: "none", borderBottom: "none", borderLeft: "none", borderRadius: 0 }}>
                <div style={{ marginBottom: "3rem" }}>
                    <h2 className="text-gradient" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Admin CMS.</h2>
                </div>

                <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <Link href="/admin/dashboard" style={{ padding: "0.75rem 1rem", borderRadius: "0.5rem", backgroundColor: pathname === "/admin/dashboard" ? "rgba(20, 184, 166, 0.1)" : "transparent", color: pathname === "/admin/dashboard" ? "var(--accent-color)" : "var(--text-secondary)", fontWeight: pathname === "/admin/dashboard" ? 600 : 500, transition: "all var(--transition-fast)" }}>
                        Overview
                    </Link>
                    <Link href="/admin/dashboard/inventory" style={{ padding: "0.75rem 1rem", borderRadius: "0.5rem", backgroundColor: pathname === "/admin/dashboard/inventory" ? "rgba(20, 184, 166, 0.1)" : "transparent", color: pathname === "/admin/dashboard/inventory" ? "var(--accent-color)" : "var(--text-secondary)", fontWeight: pathname === "/admin/dashboard/inventory" ? 600 : 500, transition: "all var(--transition-fast)" }}>
                        Inventory
                    </Link>
                    <Link href="/admin/dashboard/orders" style={{ padding: "0.75rem 1rem", borderRadius: "0.5rem", backgroundColor: pathname === "/admin/dashboard/orders" ? "rgba(20, 184, 166, 0.1)" : "transparent", color: pathname === "/admin/dashboard/orders" ? "var(--accent-color)" : "var(--text-secondary)", fontWeight: pathname === "/admin/dashboard/orders" ? 600 : 500, transition: "all var(--transition-fast)" }}>
                        Orders
                    </Link>
                </nav>

                <div style={{ marginTop: "auto" }}>
                    <button onClick={handleLogout} className="btn-secondary" style={{ width: "100%", padding: "0.75rem", fontSize: "0.9rem", display: "flex", justifyContent: "center" }}>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: "3rem", overflowY: "auto", position: "relative" }}>
                {children}
            </main>
        </div>
    );
}
