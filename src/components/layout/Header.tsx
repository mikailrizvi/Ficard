'use client';

interface HeaderProps {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
}

export function Header({ title, subtitle, action }: HeaderProps) {
    return (
        <header className="mb-8">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-1">{title}</h1>
                    {subtitle && (
                        <p className="text-muted text-lg">{subtitle}</p>
                    )}
                </div>
                {action && <div>{action}</div>}
            </div>
        </header>
    );
}

export default Header;
