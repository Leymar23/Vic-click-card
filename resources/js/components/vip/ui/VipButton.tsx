import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { ButtonVariant, ButtonSize } from '@/types/vip';

interface VipButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    className?: string;
    children: React.ReactNode;
    onClick?: () => void;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2',
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    primary:
        'bg-vip-emerald text-white hover:bg-vip-emerald-dark shadow-lg shadow-vip-emerald/20 hover:shadow-vip-emerald/40',
    outline:
        'border border-vip-emerald/60 text-vip-emerald hover:bg-vip-emerald hover:text-white hover:border-vip-emerald',
    ghost: 'text-vip-emerald hover:bg-vip-emerald/10',
};

const BASE_CLASSES =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vip-emerald/50 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap';

const VipButton = ({
    variant = 'primary',
    size = 'md',
    href,
    type = 'button',
    disabled = false,
    className,
    children,
    onClick,
}: VipButtonProps) => {
    const classes = cn(BASE_CLASSES, SIZE_CLASSES[size], VARIANT_CLASSES[variant], className);

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} disabled={disabled} onClick={onClick} className={classes}>
            {children}
        </button>
    );
};

export default VipButton;
