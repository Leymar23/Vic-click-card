import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionTitle from '@/components/vip/ui/SectionTitle';
import VipBadge from '@/components/vip/ui/VipBadge';
import type { Ally } from '@/types/vip';

interface AlliesScrollProps {
    allies: Ally[];
}

const AlliesScroll = ({ allies }: AlliesScrollProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({
            left: direction === 'left' ? -320 : 320,
            behavior: 'smooth',
        });
    };

    return (
        <section className="bg-vip-bg py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex items-end justify-between">
                    <SectionTitle
                        label="Aliados"
                        title="Nuestra red"
                        subtitle="Negocios seleccionados que comparten nuestra visión de calidad."
                    />
                    <div className="hidden gap-2 sm:flex">
                        <button
                            id="allies-scroll-left"
                            onClick={() => scroll('left')}
                            aria-label="Anterior"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-vip-emerald/20 text-vip-muted transition-all hover:border-vip-emerald/50 hover:bg-vip-emerald/10 hover:text-vip-emerald"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            id="allies-scroll-right"
                            onClick={() => scroll('right')}
                            aria-label="Siguiente"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-vip-emerald/20 text-vip-muted transition-all hover:border-vip-emerald/50 hover:bg-vip-emerald/10 hover:text-vip-emerald"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Scrollable Row */}
                <div
                    ref={scrollRef}
                    className="flex gap-5 overflow-x-auto pb-4 hide-scrollbar"
                >
                    {allies.map((ally) => (
                        <div
                            key={ally.id}
                            className="flex w-64 shrink-0 flex-col rounded-2xl border border-vip-emerald/10 bg-vip-surface/80 p-5 backdrop-blur-xl transition-all duration-300 hover:border-vip-emerald/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-vip-emerald/10"
                        >
                            {/* Avatar */}
                            <div
                                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white shadow-lg"
                                style={{ backgroundColor: ally.accentColor + '22', color: ally.accentColor, boxShadow: `0 4px 14px ${ally.accentColor}33` }}
                            >
                                {ally.initials}
                            </div>
                            <h3 className="mb-1 font-semibold text-vip-text">{ally.name}</h3>
                            <p className="mb-3 text-xs leading-relaxed text-vip-muted flex-1">{ally.description}</p>
                            <VipBadge>{ally.category}</VipBadge>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AlliesScroll;
