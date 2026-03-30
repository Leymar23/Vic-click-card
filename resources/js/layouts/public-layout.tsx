import type { PropsWithChildren } from 'react';
import { Navbar, Footer } from '@/components/vip';

/**
 * Shared layout for all public-facing pages.
 * Provides the fixed Navbar, main content area (with top padding
 * to clear the navbar), and the Footer.
 *
 * Usage (Inertia persistent layout):
 *   PageComponent.layout = (page: React.ReactNode) => <PublicLayout children={page} />;
 */
const PublicLayout = ({ children }: PropsWithChildren) => {
    return (
        <div className="flex min-h-screen flex-col bg-vip-bg text-vip-text">
            <Navbar />
            <main className="flex-1 pt-20">{children}</main>
            <Footer />
        </div>
    );
};

export default PublicLayout;
