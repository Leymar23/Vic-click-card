import SectionTitle from '@/components/vip/ui/SectionTitle';
import { STEPS } from '@/data/vip-data';
import { CreditCard, Fingerprint, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEP_ICONS = [CreditCard, Fingerprint, Sparkles];

const HowItWorks = () => {
    return (
        <section className="bg-vip-bg py-24 vip-grid-pattern">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle
                    label="Proceso"
                    title="Así de simple"
                    subtitle="Tres pasos para comenzar a vivir experiencias que marcan la diferencia."
                    centered
                />

                <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Connector line (desktop) */}
                    <div
                        aria-hidden="true"
                        className="absolute top-12 left-1/6 right-1/6 hidden h-px bg-linear-to-r from-transparent via-vip-emerald/30 to-transparent md:block"
                    />

                    {STEPS.map((step, index) => {
                        const Icon = STEP_ICONS[index];
                        return (
                            <div
                                key={step.number}
                                className={cn(
                                    'relative flex flex-col items-center text-center animate-vip-fade-up opacity-0-anim',
                                    index === 0 && 'delay-100',
                                    index === 1 && 'delay-200',
                                    index === 2 && 'delay-300',
                                )}
                            >
                                {/* Step number + icon */}
                                <div className="relative mb-6">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-vip-emerald/20 bg-vip-surface/80 backdrop-blur-sm vip-glow transition-all duration-300 hover:vip-glow-strong">
                                        <Icon className="h-10 w-10 text-vip-emerald" strokeWidth={1.5} />
                                    </div>
                                    {/* Step number badge */}
                                    <span className="absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full bg-vip-emerald text-xs font-bold text-white shadow-lg shadow-vip-emerald/40">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-vip-text">{step.title}</h3>
                                <p className="text-sm leading-relaxed text-vip-muted">{step.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
