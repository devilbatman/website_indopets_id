export const metadata = {
    title: "Admin CMS | IndoPets",
};

export default function AdminLayout({ children }) {
    return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {children}
        </div>
    );
}
