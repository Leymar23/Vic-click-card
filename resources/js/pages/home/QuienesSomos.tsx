import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { CtaSection, GlowCard, SectionTitle } from '@/components/vip';
import { DIFFERENTIATORS } from '@/data/vip-data';
import { Shield, Layers, Users, LineChart } from 'lucide-react';
import { cn } from '@/lib/utils';

const DIFF_ICONS: Record<string, React.ElementType> = { Shield, Layers, Users, LineChart };

// ─── Mission / Vision Cards ───────────────────────────────────────────────────
const MVVCard = ({ label, text }: { label: string; text: string }) => (
    <GlowCard gradientBorder className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald">{label}</p>
        <p className="text-base leading-relaxed text-vip-text">{text}</p>
    </GlowCard>
);

const QuienesSomos = () => {
    return (
        <>
            <Head>
                <title>Quiénes somos — Vip Click Card</title>
                <meta
                    name="description"
                    content="Conoce la historia, propósito, misión y visión detrás de Vip Click Card. Una plataforma construida con propósito."
                />
            </Head>

            {/* Hero Banner */}
            <section className="relative bg-vip-bg py-28 vip-dot-pattern">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                >
                    <div className="h-[500px] w-[500px] rounded-full bg-vip-emerald/5 blur-[120px]" />
                </div>
                <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald animate-vip-fade-in">
                        Quiénes somos
                    </p>
                    <h1 className="animate-vip-fade-up opacity-0-anim text-4xl font-extrabold leading-tight text-vip-text sm:text-5xl">
                        Más que una tarjeta,{' '}
                        <span className="vip-gradient-text">un ecosistema</span>
                    </h1>
                    <p className="animate-vip-fade-up opacity-0-anim delay-200 mt-6 text-lg leading-relaxed text-vip-muted">
                        Nacimos con la convicción de que las conexiones significativas transforman vidas y negocios.
                    </p>
                </div>
            </section>

            {/* Historia */}
            <section className="bg-vip-surface/20 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
                        <div>
                            <SectionTitle
                                label="Historia"
                                title="De una idea a un movimiento"
                                subtitle="Vip Click Card nació de la necesidad de crear un espacio donde calidad, exclusividad y tecnología conviven para generar experiencias con propósito real."
                            />
                            <p className="mt-6 text-base leading-relaxed text-vip-muted">
                                Identificamos que existía una brecha entre consumidores que buscan calidad y los negocios que la ofrecen. La solución: construir el puente correcto, con la tecnología adecuada y los valores precisos.
                            </p>
                            <p className="mt-4 text-base leading-relaxed text-vip-muted">
                                Hoy somos una plataforma en constante crecimiento, impulsada por datos e impacto humano.
                            </p>
                        </div>

                        {/* MVV Cards */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <MVVCard
                                label="Propósito"
                                text="Conectar personas con experiencias que transforman su forma de vivir."
                            />
                            <MVVCard
                                label="Misión"
                                text="Construir la red de acceso exclusivo más confiable y escalable de la región."
                            />
                            <MVVCard
                                label="Visión"
                                text="Ser la plataforma de referencia en experiencias de valor para personas y negocios."
                            />
                            <MVVCard
                                label="Valores"
                                text="Calidad · Innovación · Confianza · Propósito · Conexión"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Diferenciadores */}
            <section className="bg-vip-bg py-24 vip-grid-pattern">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle
                        label="Diferenciadores"
                        title="Lo que nos hace únicos"
                        subtitle="Un enfoque que va más allá de lo transaccional."
                        centered
                    />
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {DIFFERENTIATORS.map((item, i) => {
                            const Icon = DIFF_ICONS[item.icon] ?? Shield;
                            return (
                                <GlowCard
                                    key={item.title}
                                    className={cn(
                                        'text-center animate-vip-fade-up opacity-0-anim',
                                        ['delay-100', 'delay-200', 'delay-300', 'delay-400'][i],
                                    )}
                                >
                                    <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-vip-emerald/10">
                                        <Icon className="h-6 w-6 text-vip-emerald" strokeWidth={1.75} />
                                    </div>
                                    <h3 className="mb-2 font-semibold text-vip-text">{item.title}</h3>
                                    <p className="text-sm leading-relaxed text-vip-muted">{item.description}</p>
                                </GlowCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Únete a algo que vale la pena"
                subtitle="Forma parte de la plataforma que está cambiando la forma de conectar personas y experiencias."
            />
        </>
    );
};

QuienesSomos.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

export default QuienesSomos;
