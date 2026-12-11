import { TestimonialCard } from "@/components/testimonials/testimonial-video";
import { TESTIMONIALS, TESTIMONIAL_DISCLOSURE } from "@/data/testimonials";
import { SectionIndex } from "@/components/brand/section-index";
import { Reveal } from "@/components/ui/reveal";

export function TestimonialsSection() {
  return (
    <Reveal
      id="testimonials"
      className="border-b border-neutral-900 bg-[#050505] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex
              index="05"
              label="The Experience Behind the Method"
              tone="emerald"
              meta="Mentoring Origins"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Built on years of working with{" "}
              <span className="text-emerald-400">software engineers.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Interview KGB builds on practical experience helping developers
              understand recruitment processes, prepare for technical interviews
              and recognize what hiring teams evaluate. Here&apos;s what
              engineers who worked with us through Rockstar Programmer mentoring
              have shared.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id}
              indexLabel={`Clip 0${idx + 1}`}
              src={testimonial.videoSrc}
              poster={testimonial.poster}
              name={testimonial.name}
              title={testimonial.title}
              quote={testimonial.quote}
            />
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-neutral-800/80 bg-neutral-950/70 px-5 py-4">
          <p className="font-mono text-xs text-neutral-400 leading-relaxed">
            <span className="font-semibold uppercase tracking-wider text-neutral-300">
              Context disclosure:{" "}
            </span>
            {TESTIMONIAL_DISCLOSURE}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
