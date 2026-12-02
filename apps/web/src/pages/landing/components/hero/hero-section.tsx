import { HeroClouds } from './hero-clouds';
import { HeroCopy } from './hero-copy';
import { HeroStage } from './hero-stage';

const BEZEL_BUTTONS = ['left', 'center', 'right'] as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[linear-gradient(100deg,var(--color-rabbit),var(--color-bear)_35%,var(--color-cat)_65%,var(--color-dog))] px-[clamp(10px,1.6vw,20px)] pb-3"
    >
      <div className="lcd-screen rounded-b-[32px] bg-size-[16px_16px] pt-[clamp(48px,6vw,84px)]">
        <HeroClouds />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <HeroCopy />
          <HeroStage />
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-5.5 bg-[repeating-linear-gradient(90deg,var(--color-lcd-stripe)_0_12px,var(--color-lcd-stripe-soft)_12px_24px)]"
        />
      </div>
      <div aria-hidden="true" className="flex justify-center gap-4.5 pt-3">
        {BEZEL_BUTTONS.map((key) => (
          <span key={key} className="size-5 rounded-full bg-surface shadow-[inset_0_-3px_0_rgb(0_0_0/0.12)]" />
        ))}
      </div>
    </section>
  );
}
