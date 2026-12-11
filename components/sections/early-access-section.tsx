import { EarlyAccessForm } from "@/components/forms/early-access-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const BENEFITS = [
  "Receive your Kickstarter launch notification.",
  "Get access to the exclusive Founder's Early-Bird offer.",
  "Receive product development updates.",
  "Get priority invitations to upcoming beta testing opportunities.",
];

export function EarlyAccessSection() {
  return (
    <Reveal id="early-access" className="py-24 border-y border-border/40 bg-black/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="07 // EARLY ACCESS"
          heading="Your next interview deserves better preparation."
          description={
            <>
              We&apos;re preparing Interview KGB for its Kickstarter launch. Join
              the Founder&apos;s Early-Access List to:
            </>
          }
        />

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-sm text-text-secondary leading-relaxed list-disc pl-6">
            {BENEFITS.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <EarlyAccessForm />
            <p className="text-xs text-text-muted leading-relaxed">
              No payment required to join the pre-launch list. Joining does
              not automatically reserve a Kickstarter reward.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
