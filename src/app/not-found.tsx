import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[78vh] items-center bg-navy-onyx py-32 text-white-pure">
      <Container size="narrow" className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-champagne">
          Error 404
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-white-pure sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-gold-soft/80">
          The page you are looking for may have been moved, renamed, or is not currently published.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <PrimaryButton href="/" theme="dark">
            Return Home
          </PrimaryButton>
          <SecondaryButton href="/contact" theme="dark">
            Contact Us
          </SecondaryButton>
        </div>
      </Container>
    </section>
  );
}
