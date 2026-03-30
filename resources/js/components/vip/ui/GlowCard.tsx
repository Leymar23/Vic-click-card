import { cn } from '@/lib/utils';

interface GlowCardProps {
    children: React.ReactNode;
    className?: string;
    /** Enables hover lift + border glow */
    interactive?: boolean;
    /** Applies permanent glow effect */
    glowing?: boolean;
    /** Adds gradient border pseudo-element */
    gradientBorder?: boolean;
}

const GlowCard = ({
    children,
    className,
    interactive = true,
    glowing = false,
    gradientBorder = false,
}: GlowCardProps) => {
    return (
        <div
            className={cn(
                'rounded-2xl border border-vip-emerald/10 bg-vip-surface/80 backdrop-blur-xl p-6 transition-all duration-300',
                interactive && 'hover:border-vip-emerald/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-vip-emerald/10 cursor-default',
                glowing && 'vip-glow',
                gradientBorder && 'vip-border-gradient',
                className,
            )}
        >
            {children}
        </div>
    );
};

export default GlowCard;
