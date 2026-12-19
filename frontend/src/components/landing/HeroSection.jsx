import Button from '@/components/common/Button';
import { ROUTES } from '@/routes/routePaths';
import WireframeMesh from './WireframeMesh';

export default function HeroSection() {
  return (
    <section className="hero-glow-radial relative flex flex-col items-center justify-start overflow-hidden pb-12 pt-36 text-center md:pt-44" aria-labelledby="hero-title">
      <div className="z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6">
        <h1
          id="hero-title"
          className="bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan bg-clip-text text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-transparent sm:text-6xl lg:text-[76px]"
        >
          Detect. Report. Repair.
        </h1>
        <p className="mt-1 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl lg:text-[76px]">
          Smarter Roads. Scalable AI.
        </p>

        <p className="mt-7 max-w-[620px] text-sm font-normal leading-relaxed text-[#9CA3AF] md:text-base">
          SPOT uses AI to detect potholes, cracks and garbage from photos and videos, verifies the location inside your service area, and sends the right
          crew, prioritised by severity.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button to={ROUTES.SIGNUP}>Get started</Button>
          <Button to={ROUTES.LOGIN} variant="glass">
            View Live Map
          </Button>
        </div>
      </div>

      <WireframeMesh />
    </section>
  );
}