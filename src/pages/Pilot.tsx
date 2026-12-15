import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "../components/ui/button";
import { CONTACT_EMAIL, contactHref } from "../lib/contact";
import type { PILOT_COPY } from "../lib/pilot";
import { TYPE_LABEL } from "../lib/typeStyles";
import { cn } from "../lib/utils";

export function Pilot({ copy }: { copy: typeof PILOT_COPY.en }) {
  return (
    <article
      id="hero"
      className="mx-auto w-full max-w-[94rem] px-5 pt-22 font-body text-foreground sm:px-8 sm:pt-26 lg:px-12"
    >
      <header className="grid items-center gap-8 pb-7 min-[55rem]:grid-cols-[0.85fr_1.15fr] min-[55rem]:gap-10 min-[55rem]:pb-12">
        <div className="py-3 sm:px-3 min-[55rem]:py-10 lg:pl-5">
          <p
            className={cn(
              TYPE_LABEL,
              "mb-5 font-mono text-xs font-medium text-muted-foreground sm:mb-8",
            )}
          >
            {copy.name}
          </p>
          <h1 className="whitespace-pre-line font-display text-[clamp(2.9rem,5.8vw,5.65rem)] font-medium leading-[0.97] tracking-[-0.065em] [html[lang=zh]_&]:leading-[1.13] [html[lang=zh]_&]:tracking-[-0.045em]">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-[37ch] text-pretty text-base leading-relaxed text-muted-foreground md:mt-7 md:text-lg">
            {copy.lead}
          </p>
          <Button
            asChild
            className="mt-6 min-h-11 gap-3 rounded-full bg-foreground px-5 text-background shadow-none hover:bg-foreground/85 sm:mt-8"
          >
            <a href={contactHref("Formulation pilot")} title={CONTACT_EMAIL}>
              {copy.contact}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <figure className="relative isolate overflow-hidden bg-[var(--molcrafts-slate)]">
          <img
            src="/pilot-samples.webp"
            alt=""
            width="1440"
            height="960"
            fetchPriority="high"
            className="aspect-[1.85] w-full object-cover object-[62%_50%] min-[55rem]:aspect-[1.24] xl:aspect-[1.36]"
          />
          <figcaption className="absolute right-3 bottom-3 rounded-sm bg-black/65 px-2 py-1 font-mono text-[0.625rem] text-white sm:right-4 sm:bottom-4">
            {copy.illustration}
          </figcaption>
        </figure>
      </header>
      <section
        aria-labelledby="pilot-story"
        className="grid items-start gap-8 border-t border-foreground/20 py-10 sm:px-3 sm:py-14 min-[55rem]:grid-cols-[0.85fr_1.15fr] min-[55rem]:gap-10 lg:pl-5"
      >
        <div className="min-[55rem]:sticky min-[55rem]:top-25">
          <h2
            id="pilot-story"
            className="max-w-[15ch] text-balance font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          >
            {copy.story}
          </h2>
          <p className="mt-4 max-w-[36ch] text-pretty leading-relaxed text-muted-foreground">
            {copy.opening}
          </p>
        </div>
        <ol className="m-0 list-none">
          {copy.rounds.map((round) => (
            <li
              key={round.stage}
              className="relative ml-1 border-l border-foreground/20 pb-8 pl-6 last:border-transparent last:pb-0 sm:pb-10 sm:pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[4.5px] size-2 rounded-full bg-[var(--molcrafts-forest-mid)] dark:bg-[var(--molcrafts-forest-soft)]"
              />
              <p className="font-mono text-xs leading-5 text-muted-foreground">{round.stage}</p>
              <h3 className="mt-1 max-w-[32ch] text-pretty font-display text-xl font-medium leading-snug sm:text-2xl">
                {round.title}
              </h3>
              <p className="mt-2 max-w-[62ch] text-pretty text-base leading-relaxed text-muted-foreground">
                {round.body}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <dl className="grid gap-6 border-t border-foreground/20 py-7 sm:px-3 sm:py-9 min-[55rem]:grid-cols-[0.85fr_1.15fr] min-[55rem]:gap-10 lg:pl-5">
        <div>
          <dt className="mb-2 text-sm text-muted-foreground">{copy.experience}</dt>
          <dd className="text-pretty font-display text-lg font-medium sm:text-xl">{copy.fields}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">{copy.benchmark}</dt>
          <dd>
            <details className="group max-w-xl">
              <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                <strong className="font-display text-[1.75rem] font-medium leading-none tracking-tight tabular-nums">
                  ≈37%
                </strong>
                <span className="text-sm leading-snug">{copy.measure}</span>
                <Plus
                  className="size-4 shrink-0 text-muted-foreground group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-1 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground">
                {copy.comparison}
              </p>
            </details>
            <p className="mt-2 max-w-[62ch] text-pretty text-sm leading-relaxed text-muted-foreground">
              {copy.benchmarkStory}
            </p>
          </dd>
        </div>
      </dl>
    </article>
  );
}
