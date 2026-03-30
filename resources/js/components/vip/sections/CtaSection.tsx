import VipButton from '@/components/vip/ui/VipButton';
import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
    title?: string;
    subtitle?: string;
    ctaLabel?: string;
    ctaHref?: string;
}

const CtaSection = ({
    title = 'Sé parte de Vip Click Card',
    subtitle = 'Una decisión que transforma la forma en que experimentas el mundo.',
    ctaLabel = 'Quiero mi tarjeta',
    ctaHref = '/contacto',
}: CtaSectionProps) => {
    return (
        <section className="relative overflow-hidden bg-vip-bg py-28">
            {/* Glow blob */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
                <div className="h-[500px] w-[500px] rounded-full bg-vip-emerald/8 blur-[120px]" />
            </div>

            {/* Decorative ring */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full border border-vip-emerald/5 animate-vip-spin-slow"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full border border-vip-emerald/8"
            />

            <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-vip-emerald">
                    Únete ahora
                </p>
                <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-vip-text sm:text-5xl">
                    {title}
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-vip-muted">
                    {subtitle}
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                    <VipButton href={ctaHref} size="lg" className="animate-vip-glow-pulse">
                        {ctaLabel}
                        <ArrowRight className="h-5 w-5" />
                    </VipButton>
                    <VipButton href="/aliados" size="lg" variant="outline">
                        Ver aliados
                    </VipButton>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
