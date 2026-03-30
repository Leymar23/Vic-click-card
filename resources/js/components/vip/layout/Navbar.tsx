import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/data/vip-data';
import VipButton from '@/components/vip/ui/VipButton';

const Navbar = () => {
    const { url } = usePage();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close mobile menu on page change
    useEffect(() => {
        setIsMobileOpen(false);
    }, [url]);

    const isActive = (href: string) => (href === '/' ? url === '/' : url.startsWith(href));

    return (
        <header
            className={cn(
                'fixed top-0 inset-x-0 z-50 transition-all duration-300',
                isScrolled
                    ? 'bg-vip-bg/90 backdrop-blur-xl border-b border-vip-emerald/10 shadow-lg shadow-black/30'
                    : 'bg-transparent',
            )}
        >
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="flex items-center justify-center rounded-xl bg-white px-2 py-1 shadow-sm transition-transform duration-200 group-hover:scale-105">
                        <img
                            src="/images/logo_vip_click.png"
                            alt="Vip Click Card logo"
                            className="h-8 w-auto"
                        />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-vip-text">
                        Vip <span className="text-vip-emerald">Click</span> Card
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center gap-1">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={cn(
                                    'relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg',
                                    isActive(item.href)
                                        ? 'text-vip-emerald'
                                        : 'text-vip-muted hover:text-vip-text hover:bg-white/5',
                                )}
                            >
                                {item.label}
                                {isActive(item.href) && (
                                    <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-vip-emerald" />
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA + Mobile toggle */}
                <div className="flex items-center gap-3">
                    <VipButton href="/contacto" size="sm" className="hidden lg:inline-flex">
                        Obtener tarjeta
                    </VipButton>

                    <button
                        id="navbar-mobile-toggle"
                        aria-label={isMobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                        onClick={() => setIsMobileOpen((prev) => !prev)}
                        className="lg:hidden rounded-lg border border-white/10 p-2 text-vip-muted hover:text-vip-text hover:bg-white/5 transition-colors"
                    >
                        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'lg:hidden overflow-hidden transition-all duration-300',
                    isMobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0',
                )}
            >
                <div className="border-t border-vip-emerald/10 bg-vip-bg/95 backdrop-blur-xl px-4 pb-6 pt-4">
                    <ul className="flex flex-col gap-1">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                                        isActive(item.href)
                                            ? 'bg-vip-emerald/10 text-vip-emerald'
                                            : 'text-vip-muted hover:text-vip-text hover:bg-white/5',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 pt-4 border-t border-white/5">
                        <VipButton href="/contacto" className="w-full justify-center">
                            Obtener tarjeta
                        </VipButton>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
