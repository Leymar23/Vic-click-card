import { useState } from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { CtaSection } from '@/components/vip';
import VipBadge from '@/components/vip/ui/VipBadge';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import { ALLIES } from '@/data/vip-data';
import { ALLY_CATEGORIES, type AllyCategory } from '@/types/vip';
import { cn } from '@/lib/utils';

const Aliados = () => {
    const [activeCategory, setActiveCategory] = useState<AllyCategory>('Todos');

    const filtered = activeCategory === 'Todos'
        ? ALLIES
        : ALLIES.filter((a) => a.category === activeCategory);

    return (
        <>
            <Head>
                <title>Aliados — Vip Click Card</title>
                <meta
                    name="description"
                    content="Explora nuestra red de aliados estratégicos. Negocios seleccionados en gastronomía, bienestar, entretenimiento y más."
                />
            </Head>

            {/* Hero Banner */}
            <section className="bg-vip-bg py-24 vip-dot-pattern">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-vip-emerald/5 blur-[100px]" />
                </div>
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald animate-vip-fade-in">
                        Nuestra red
                    </p>
                    <h1 className="animate-vip-fade-up opacity-0-anim text-4xl font-extrabold leading-tight text-vip-text sm:text-5xl">
                        Aliados que comparten{' '}
                        <span className="vip-gradient-text">nuestra visión</span>
                    </h1>
                    <p className="animate-vip-fade-up opacity-0-anim delay-200 mt-6 text-lg leading-relaxed text-vip-muted">
                        Cada negocio en nuestra red ha sido seleccionado por su compromiso con la calidad y la experiencia al cliente.
                    </p>
                </div>
            </section>

            {/* Filter + Grid */}
            <section className="bg-vip-surface/10 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionTitle
                        label="Categorías"
                        title={`${filtered.length} aliado${filtered.length !== 1 ? 's' : ''} disponible${filtered.length !== 1 ? 's' : ''}`}
                    />

                    {/* Category filters */}
                    <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
                        {ALLY_CATEGORIES.map((cat: AllyCategory) => (
                            <button
                                key={cat}
                                id={`filter-${cat.replace(/\s+/g, '-').replace('&', 'y').toLowerCase()}`}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    'rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200',
                                    activeCategory === cat
                                        ? 'border-vip-emerald bg-vip-emerald/10 text-vip-emerald'
                                        : 'border-white/10 text-vip-muted hover:border-vip-emerald/30 hover:text-vip-text',
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Allies grid */}
                    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filtered.map((ally, i) => (
                            <div
                                key={ally.id}
                                className={cn(
                                    'group flex flex-col rounded-2xl border border-vip-emerald/10 bg-vip-surface/80 p-5 backdrop-blur-xl transition-all duration-300 hover:border-vip-emerald/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-vip-emerald/10 animate-vip-fade-up opacity-0-anim',
                                    i < 4 && ['delay-100', 'delay-200', 'delay-300', 'delay-400'][i],
                                )}
                            >
                                {/* Initials avatar */}
                                <div
                                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-bold shadow-lg"
                                    style={{
                                        backgroundColor: ally.accentColor + '1a',
                                        color: ally.accentColor,
                                        boxShadow: `0 4px 16px ${ally.accentColor}25`,
                                    }}
                                >
                                    {ally.initials}
                                </div>
                                <h2 className="mb-1.5 font-semibold text-vip-text group-hover:text-vip-emerald-light transition-colors">
                                    {ally.name}
                                </h2>
                                <p className="mb-4 flex-1 text-sm leading-relaxed text-vip-muted">
                                    {ally.description}
                                </p>
                                <VipBadge>{ally.category}</VipBadge>
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="py-20 text-center text-vip-muted">
                            No hay aliados en esta categoría aún.
                        </div>
                    )}
                </div>
            </section>

            <CtaSection
                title="¿Tienes un negocio de calidad?"
                subtitle="Únete a nuestra red de aliados y conecta con un segmento de clientes comprometidos con la excelencia."
                ctaLabel="Quiero ser aliado"
            />
        </>
    );
};

Aliados.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

export default Aliados;
