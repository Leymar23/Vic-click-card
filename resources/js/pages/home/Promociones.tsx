import { Head } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';
import { CtaSection } from '@/components/vip';
import VipBadge from '@/components/vip/ui/VipBadge';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import { PROMOTIONS } from '@/data/vip-data';
import { cn } from '@/lib/utils';

const Promociones = () => {
    return (
        <>
            <Head>
                <title>Experiencias — Vip Click Card</title>
                <meta
                    name="description"
                    content="Descubre las experiencias y momentos exclusivos disponibles para los miembros de Vip Click Card."
                />
            </Head>

            {/* Hero Banner */}
            <section className="bg-vip-bg py-24 vip-dot-pattern">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute top-0 right-1/3 h-[400px] w-[500px] rounded-full bg-vip-emerald/5 blur-[100px]" />
                </div>
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald animate-vip-fade-in">
                        Experiencias
                    </p>
                    <h1 className="animate-vip-fade-up opacity-0-anim text-4xl font-extrabold leading-tight text-vip-text sm:text-5xl">
                        Momentos diseñados{' '}
                        <span className="vip-gradient-text">para ti</span>
                    </h1>
                    <p className="animate-vip-fade-up opacity-0-anim delay-200 mt-6 text-lg leading-relaxed text-vip-muted">
                        Cada experiencia en nuestra plataforma ha sido curada con un criterio claro: que valga la pena vivirla.
                    </p>
                </div>
            </section>

            {/* Promotions Grid */}
            <section className="bg-vip-surface/10 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle
                        label="Disponibles ahora"
                        title="Experiencias activas"
                        subtitle="El contenido se actualiza constantemente desde nuestra plataforma."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {PROMOTIONS.map((promo, index) => (
                            <article
                                key={promo.id}
                                className={cn(
                                    'group relative overflow-hidden rounded-2xl border border-vip-emerald/10 bg-linear-to-br bg-vip-surface/50 backdrop-blur-xl p-6 transition-all duration-300 hover:border-vip-emerald/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-vip-emerald/10 animate-vip-fade-up opacity-0-anim',
                                    promo.gradient,
                                    index < 3 && ['delay-100', 'delay-200', 'delay-300'][index],
                                )}
                            >
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-vip-emerald/70">
                                        {promo.category}
                                    </p>
                                    {promo.badge && (
                                        <VipBadge color="gold">{promo.badge}</VipBadge>
                                    )}
                                </div>

                                <h2 className="mb-3 text-xl font-bold leading-snug text-vip-text group-hover:text-vip-emerald-light transition-colors duration-200">
                                    {promo.title}
                                </h2>
                                <p className="text-sm leading-relaxed text-vip-muted">
                                    {promo.description}
                                </p>

                                <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-vip-emerald opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:gap-2">
                                    Conocer más
                                    <ArrowRight className="h-4 w-4" />
                                </div>

                                {/* Decorative corner accent */}
                                <div
                                    aria-hidden="true"
                                    className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-vip-emerald/5 blur-xl transition-all duration-300 group-hover:bg-vip-emerald/15"
                                />
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="¿Listo para vivir estas experiencias?"
                subtitle="Obtén tu Vip Click Card y accede a un mundo de experiencias seleccionadas."
            />
        </>
    );
};

Promociones.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

export default Promociones;
