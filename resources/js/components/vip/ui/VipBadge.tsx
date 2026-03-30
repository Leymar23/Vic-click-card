import { cn } from '@/lib/utils';

type BadgeColor = 'emerald' | 'gold' | 'rose' | 'violet' | 'sky' | 'amber';

interface VipBadgeProps {
    children: React.ReactNode;
    color?: BadgeColor;
    className?: string;
}

const COLOR_CLASSES: Record<BadgeColor, string> = {
    emerald: 'bg-vip-emerald/10 text-vip-emerald border-vip-emerald/20',
    gold:    'bg-vip-gold/10 text-vip-gold border-vip-gold/20',
    rose:    'bg-rose-500/10 text-rose-400 border-rose-500/20',
    violet:  'bg-violet-500/10 text-violet-400 border-violet-500/20',
    sky:     'bg-sky-500/10 text-sky-400 border-sky-500/20',
    amber:   'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

const VipBadge = ({ children, color = 'emerald', className }: VipBadgeProps) => {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide uppercase',
                COLOR_CLASSES[color],
                className,
            )}
        >
            {children}
        </span>
    );
};

export default VipBadge;
