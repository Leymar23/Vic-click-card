import { Link } from '@inertiajs/react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { NAV_ITEMS } from '@/data/vip-data';

const SOCIAL_LINKS = [
    { Icon: Instagram, href: '#', label: 'Instagram' },
    { Icon: Facebook, href: '#', label: 'Facebook' },
    { Icon: Twitter, href: '#', label: 'Twitter / X' },
];

const CONTACT_INFO = [
    { Icon: Mail, text: 'contacto@vipclickcard.com' },
    { Icon: Phone, text: '+57 300 000 0000' },
    { Icon: MapPin, text: 'Colombia' },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-vip-emerald/10 bg-vip-bg">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 group w-fit">
                            <div className="flex items-center justify-center rounded-xl bg-white px-2 py-1 shadow-sm">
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
                        <p className="mt-4 text-sm leading-relaxed text-vip-muted">
                            Una nueva forma de conectar con lo que realmente importa. Diseñada para quienes buscan experiencias diferentes.
                        </p>
                        {/* Social Links */}
                        <div className="mt-6 flex gap-3">
                            {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-vip-muted transition-all duration-200 hover:border-vip-emerald/30 hover:bg-vip-emerald/10 hover:text-vip-emerald"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-vip-emerald">
                            Plataforma
                        </h3>
                        <ul className="space-y-3">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-vip-muted transition-colors duration-200 hover:text-vip-emerald"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-vip-emerald">
                            Contacto
                        </h3>
                        <ul className="space-y-3">
                            {CONTACT_INFO.map(({ Icon, text }) => (
                                <li key={text} className="flex items-start gap-2.5 text-sm text-vip-muted">
                                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-vip-emerald/60" />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter / CTA */}
                    <div>
                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-vip-emerald">
                            Únete
                        </h3>
                        <p className="mb-4 text-sm text-vip-muted">
                            Sé de los primeros en conocer las nuevas experiencias disponibles.
                        </p>
                        <Link
                            href="/contacto"
                            className="inline-flex items-center justify-center rounded-xl bg-vip-emerald px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-vip-emerald/20 transition-all duration-200 hover:bg-vip-emerald-dark hover:shadow-vip-emerald/40"
                        >
                            Quiero mi tarjeta
                        </Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
                    <p className="text-xs text-vip-muted/60">
                        © {currentYear} Vip Click Card. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-vip-muted/60 hover:text-vip-muted transition-colors">
                            Términos de uso
                        </a>
                        <a href="#" className="text-xs text-vip-muted/60 hover:text-vip-muted transition-colors">
                            Política de privacidad
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
