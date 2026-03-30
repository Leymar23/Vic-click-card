import { cn } from '@/lib/utils';

interface SectionTitleProps {
    /** Small uppercase label above the title */
    label?: string;
    title: string;
    subtitle?: string;
    /** Center all text */
    centered?: boolean;
    className?: string;
}

const SectionTitle = ({ label, title, subtitle, centered = false, className }: SectionTitleProps) => {
    return (
        <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
            {label && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-vip-emerald">
                    {label}
                </p>
            )}
            <h2 className="text-3xl font-bold leading-tight text-vip-text sm:text-4xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-4 text-base leading-relaxed text-vip-muted sm:text-lg">
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;
