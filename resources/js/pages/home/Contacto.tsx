import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Send } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import VipButton from '@/components/vip/ui/VipButton';
import GlowCard from '@/components/vip/ui/GlowCard';
import type { ContactFormData } from '@/types/vip';

const CONTACT_INFO = [
    { Icon: Mail, label: 'Email', value: 'contacto@vipclickcard.com', href: 'mailto:contacto@vipclickcard.com' },
    { Icon: Phone, label: 'Teléfono', value: '+57 300 000 0000', href: 'tel:+573000000000' },
    { Icon: MapPin, label: 'Ubicación', value: 'Colombia', href: '#' },
];

const SOCIAL_LINKS = [
    { Icon: Instagram, label: 'Instagram', href: '#' },
    { Icon: Facebook, label: 'Facebook', href: '#' },
    { Icon: Twitter, label: 'Twitter / X', href: '#' },
];

const INITIAL_FORM: ContactFormData = { name: '', email: '', subject: '', message: '' };

const Contacto = () => {
    const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: connect to Laravel API endpoint
        setSubmitted(true);
    };

    const inputClass =
        'w-full rounded-xl border border-vip-emerald/15 bg-vip-surface/60 px-4 py-3 text-sm text-vip-text placeholder:text-vip-muted/50 backdrop-blur-sm transition-all duration-200 focus:border-vip-emerald/50 focus:outline-none focus:ring-2 focus:ring-vip-emerald/15';

    return (
        <>
            <Head>
                <title>Contacto — Vip Click Card</title>
                <meta
                    name="description"
                    content="Contáctanos para más información sobre Vip Click Card, cómo ser miembro o cómo ser aliado."
                />
            </Head>

            {/* Hero Banner */}
            <section className="bg-vip-bg py-24 vip-dot-pattern">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute top-0 left-1/2 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-vip-emerald/5 blur-[100px]" />
                </div>
                <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald animate-vip-fade-in">
                        Hablemos
                    </p>
                    <h1 className="animate-vip-fade-up opacity-0-anim text-4xl font-extrabold leading-tight text-vip-text sm:text-5xl">
                        Estamos aquí{' '}
                        <span className="vip-gradient-text">para ti</span>
                    </h1>
                    <p className="animate-vip-fade-up opacity-0-anim delay-200 mt-5 text-lg leading-relaxed text-vip-muted">
                        ¿Tienes preguntas, quieres ser miembro o sumarte como aliado? Escríbenos.
                    </p>
                </div>
            </section>

            {/* Contact Body */}
            <section className="bg-vip-surface/10 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* Form */}
                        <div>
                            <SectionTitle
                                label="Formulario"
                                title="Envíanos un mensaje"
                                subtitle="Respondemos en menos de 24 horas hábiles."
                            />

                            {submitted ? (
                                <GlowCard className="mt-8 text-center py-12" glowing>
                                    <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-vip-emerald/20">
                                        <Send className="h-6 w-6 text-vip-emerald" />
                                    </div>
                                    <h3 className="mb-2 text-xl font-bold text-vip-text">¡Mensaje enviado!</h3>
                                    <p className="text-sm text-vip-muted">
                                        Nos pondremos en contacto contigo pronto.
                                    </p>
                                    <button
                                        onClick={() => { setForm(INITIAL_FORM); setSubmitted(false); }}
                                        className="mt-6 text-sm font-semibold text-vip-emerald hover:text-vip-emerald-light transition-colors"
                                    >
                                        Enviar otro mensaje
                                    </button>
                                </GlowCard>
                            ) : (
                                <form
                                    id="contact-form"
                                    onSubmit={handleSubmit}
                                    className="mt-8 flex flex-col gap-4"
                                    noValidate
                                >
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-vip-muted">
                                                Nombre completo
                                            </label>
                                            <input
                                                id="contact-name"
                                                name="name"
                                                type="text"
                                                required
                                                placeholder="Tu nombre"
                                                value={form.name}
                                                onChange={handleChange}
                                                className={inputClass}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-vip-muted">
                                                Correo electrónico
                                            </label>
                                            <input
                                                id="contact-email"
                                                name="email"
                                                type="email"
                                                required
                                                placeholder="tu@email.com"
                                                value={form.email}
                                                onChange={handleChange}
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-vip-muted">
                                            Asunto
                                        </label>
                                        <select
                                            id="contact-subject"
                                            name="subject"
                                            value={form.subject}
                                            onChange={handleChange}
                                            required
                                            className={inputClass}
                                        >
                                            <option value="" disabled>Selecciona un asunto</option>
                                            <option value="membresia">Quiero ser miembro</option>
                                            <option value="aliado">Quiero ser aliado</option>
                                            <option value="info">Información general</option>
                                            <option value="soporte">Soporte</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-vip-muted">
                                            Mensaje
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows={5}
                                            required
                                            placeholder="Cuéntanos cómo podemos ayudarte..."
                                            value={form.message}
                                            onChange={handleChange}
                                            className={inputClass}
                                        />
                                    </div>

                                    <VipButton type="submit" size="lg" className="mt-2 w-full sm:w-auto">
                                        Enviar mensaje
                                        <Send className="h-4 w-4" />
                                    </VipButton>
                                </form>
                            )}
                        </div>

                        {/* Info Sidebar */}
                        <div className="flex flex-col gap-6">
                            <SectionTitle
                                label="Información"
                                title="También puedes encontrarnos aquí"
                            />

                            <div className="mt-2 flex flex-col gap-4">
                                {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        className="group flex items-center gap-4 rounded-2xl border border-vip-emerald/10 bg-vip-surface/60 px-5 py-4 backdrop-blur-xl transition-all duration-200 hover:border-vip-emerald/30 hover:bg-vip-emerald/5"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vip-emerald/10 transition-colors group-hover:bg-vip-emerald/20">
                                            <Icon className="h-5 w-5 text-vip-emerald" strokeWidth={1.75} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-vip-muted">{label}</p>
                                            <p className="font-medium text-vip-text">{value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <GlowCard className="mt-2">
                                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-vip-emerald">
                                    Síguenos
                                </p>
                                <div className="flex gap-3">
                                    {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            aria-label={label}
                                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-vip-muted transition-all hover:border-vip-emerald/30 hover:bg-vip-emerald/10 hover:text-vip-emerald"
                                        >
                                            <Icon className="h-5 w-5" />
                                        </a>
                                    ))}
                                </div>
                            </GlowCard>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

Contacto.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

export default Contacto;
