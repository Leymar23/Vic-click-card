import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import VipBadge from '@/components/vip/ui/VipBadge';
import type { Promotion } from '@/types/vip';
import { cn } from '@/lib/utils';

interface FeaturedPromosProps {
    promotions: Promotion[];
    /** Max items to display (default 3) */
    limit?: number;
}

const FeaturedPromos = ({ promotions, limit = 3 }: FeaturedPromosProps) => {
    const displayed = promotions.slice(0, limit);

    return (
        <section className="bg-vip-surface/20 py-24 vip-dot-pattern">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
                    <SectionTitle
                        label="Experiencias"
                        title="Lo que te espera"
                        subtitle="Una muestra de las experiencias disponibles en nuestra red."
                    />
                    <Link
                        href="/promociones"
                        className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-vip-emerald transition-colors hover:text-vip-emerald-light"
                    >
                        Ver todas
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {displayed.map((promo, index) => (
                        <article
                            key={promo.id}
                            className={cn(
                                'group relative overflow-hidden rounded-2xl border border-vip-emerald/10 bg-linear-to-br',
                                promo.gradient,
                                'bg-vip-surface/50 backdrop-blur-xl p-6 transition-all duration-300 hover:border-vip-emerald/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-vip-emerald/10 animate-vip-fade-up opacity-0-anim',
                                index === 0 && 'delay-100',
                                index === 1 && 'delay-200',
                                index === 2 && 'delay-300',
                            )}
                        >
                            {/* Badge */}
                            {promo.badge && (
                                <div className="mb-4">
                                    <VipBadge color="gold">{promo.badge}</VipBadge>
                                </div>
                            )}

                            {/* Category */}
                            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-vip-emerald/70">
                                {promo.category}
                            </p>

                            <h3 className="mb-3 text-lg font-bold text-vip-text leading-snug group-hover:text-vip-emerald-light transition-colors">
                                {promo.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-vip-muted">{promo.description}</p>

                            <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-vip-emerald opacity-0 transition-opacity group-hover:opacity-100">
                                Conocer más
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPromos;
