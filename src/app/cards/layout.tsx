import { Sidebar } from '@/components/layout/Sidebar';

export default function CardsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
