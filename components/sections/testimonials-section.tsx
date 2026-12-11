import { TestimonialCard } from "@/components/testimonials/testimonial-video";
import { TESTIMONIALS, TESTIMONIAL_DISCLOSURE } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function TestimonialsSection() {
  return (
    <Reveal id="testimonials" className="py-24 border-y border-border/40 bg-black/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="05 // THE EXPERIENCE BEHIND THE METHOD"
          heading="Built on years of working with software engineers."
          description={
            <>
              Interview KGB builds on practical experience helping developers
              understand recruitment processes, prepare for technical
              interviews and recognize what hiring teams evaluate. Here&apos;s what
              engineers who worked with us through Rockstar Programmer
              mentoring have shared.
            </>
          }
        />

        <div className="mt-16 flex flex-col gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              src={testimonial.videoSrc}
              poster={testimonial.poster}
              name={testimonial.name}
              title={testimonial.title}
              quote={testimonial.quote}
            />
          ))}
        </div>

        <div className="mt-12 border-t border-border/60 pt-8">
          <p className="max-w-xl mx-auto text-xs text-text-muted leading-relaxed">
            {TESTIMONIAL_DISCLOSURE}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
