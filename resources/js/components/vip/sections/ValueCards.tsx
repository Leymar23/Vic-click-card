import GlowCard from '@/components/vip/ui/GlowCard';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import type { ValueItem } from '@/types/vip';
import {
    KeyRound, Star, Zap, Globe,
    TrendingUp, RefreshCw, Heart, BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ElementType> = {
    KeyRound, Star, Zap, Globe, TrendingUp, RefreshCw, Heart, BarChart3,
};

interface ValueCardsGroupProps {
    label: string;
    title: string;
    subtitle: string;
    items: ValueItem[];
    accentDelay?: boolean;
}

const ValueCardsGroup = ({ label, title, subtitle, items, accentDelay = false }: ValueCardsGroupProps) => (
    <div>
        <SectionTitle label={label} title={title} subtitle={subtitle} />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {items.map((item, i) => {
                const Icon = ICON_MAP[item.icon] ?? Star;
                return (
                    <GlowCard
                        key={item.title}
                        className={cn(
                            'animate-vip-fade-up opacity-0-anim',
                            accentDelay
                                ? ['delay-100', 'delay-200', 'delay-300', 'delay-400'][i]
                                : ['delay-100', 'delay-200', 'delay-300', 'delay-400'][i],
                        )}
                    >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-vip-emerald/10 transition-transform duration-200 group-hover:scale-110">
                            <Icon className="h-5 w-5 text-vip-emerald" strokeWidth={1.75} />
                        </div>
                        <h3 className="mb-2 font-semibold text-vip-text">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-vip-muted">{item.description}</p>
                    </GlowCard>
                );
            })}
        </div>
    </div>
);

interface ValueCardsProps {
    userValues: ValueItem[];
    businessValues: ValueItem[];
}

const ValueCards = ({ userValues, businessValues }: ValueCardsProps) => {
    return (
        <section className="bg-vip-surface/30 py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
                    <ValueCardsGroup
                        label="Para ti"
                        title="Lo que obtienes"
                        subtitle="Experiencias y acceso diseñados para elevar tu estilo de vida."
                        items={userValues}
                    />
                    <ValueCardsGroup
                        label="Para tu negocio"
                        title="Lo que logras"
                        subtitle="Visibilidad, fidelización y datos reales para hacer crecer tu negocio."
                        items={businessValues}
                        accentDelay
                    />
                </div>
            </div>
        </section>
    );
};

export default ValueCards;
