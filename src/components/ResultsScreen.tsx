import type { AssessmentResult } from "../lib/api";
import { Arrow, PrimaryButton } from "./ui";

const subjectGroups = [
  { label: "Sciences", key: "sciences" },
  { label: "Arts", key: "arts" },
  { label: "Commercials", key: "commercials" },
] as const;

export function ResultsScreen({
  result,
  onNewAssessment,
}: {
  result: AssessmentResult;
  onNewAssessment: () => void;
}) {
  return (
    <section className="flex-1 overflow-auto p-[25px_28px_36px] min-[720px]:mx-auto min-[720px]:max-w-[820px] min-[720px]:p-[42px_clamp(44px,6vw,76px)]">
      <p className="eyebrow">YOUR PERSONALISED ROADMAP</p>
      <h1 className="heading text-[44px] min-[720px]:text-[56px]">
        Your next steps.
      </h1>
      <p className="mt-4 text-sm leading-[1.65] text-muted">{result.summary}</p>

      <section className="mt-8" aria-labelledby="career-matches-heading">
        <h2 id="career-matches-heading" className="font-display text-[30px] font-semibold tracking-[-.04em] text-forest">
          Career matches
        </h2>
        <div className="mt-4 grid gap-3">
          {result.careerMatches.map((match) => (
            <article key={match.title} className="rounded-[18px] border border-line bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f0f5d7] text-xl" aria-hidden="true">
                    {match.icon}
                  </span>
                  <h3 className="text-base font-bold text-forest">{match.title}</h3>
                </div>
                <span className="rounded-full bg-[#e9f0d0] px-2.5 py-1 text-[11px] font-bold text-forest">
                  {match.growth} growth
                </span>
              </div>
              <p className="mt-4 text-sm leading-[1.6] text-forest">{match.description}</p>
              <div className="mt-4 grid gap-3 border-t border-line pt-4 text-xs leading-[1.55] text-muted sm:grid-cols-2">
                <p><strong className="block text-forest">In Nigeria</strong>{match.localContext}</p>
                <p><strong className="block text-forest">Entry outlook</strong>{match.salaryRange}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-9 rounded-[20px] bg-forest p-5 text-white" aria-labelledby="subject-path-heading">
        <p className="font-mono text-[11px] font-semibold tracking-[.1em] text-lime">SUBJECT PATH</p>
        <h2 id="subject-path-heading" className="mt-2 font-display text-[30px] font-semibold tracking-[-.04em]">
          {result.subjectPath.recommendedStream}
        </h2>
        <p className="mt-3 text-sm leading-[1.6] text-[#d9e4d6]">{result.subjectPath.rationale}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {subjectGroups.map(({ label, key }) => {
            const subjects = result.subjectPath[key];
            return subjects.length > 0 ? <div key={key}><h3 className="text-xs font-bold text-lime">{label}</h3><ul className="mt-2 flex flex-wrap gap-1.5">{subjects.map((subject) => <li key={subject} className="rounded-full bg-white/12 px-2.5 py-1 text-[11px] text-white">{subject}</li>)}</ul></div> : null;
          })}
        </div>
      </section>

      <section className="mt-9" aria-labelledby="universities-heading">
        <h2 id="universities-heading" className="font-display text-[30px] font-semibold tracking-[-.04em] text-forest">
          University options
        </h2>
        <p className="mt-2 text-sm text-muted">Explore these as starting points, then verify current requirements directly.</p>
        <div className="mt-4 grid gap-3">
          {result.universities.map((university) => (
            <article key={university.name} className="rounded-[18px] border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-bold text-forest">{university.name}</h3><p className="mt-1 text-xs text-muted">{university.location}</p></div><span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-forest">{university.type}</span></div>
              <p className="mt-4 text-sm leading-[1.6] text-forest">{university.reason}</p>
              <div className="mt-4 grid gap-3 border-t border-line pt-4 text-xs leading-[1.55] text-muted sm:grid-cols-2"><p><strong className="block text-forest">Relevant programmes</strong>{university.programmes.join(" · ")}</p><p><strong className="block text-forest">JAMB guidance</strong>{university.jambCutoff}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-9" aria-labelledby="action-plan-heading">
        <h2 id="action-plan-heading" className="font-display text-[30px] font-semibold tracking-[-.04em] text-forest">Your action plan</h2>
        <ol className="mt-4 grid gap-2">{result.actionPlan.map((action, index) => <li key={action} className="rounded-[14px] border border-line bg-white p-4 text-sm leading-[1.5] text-forest"><span className="mr-2 font-mono text-coral">0{index + 1}</span>{action}</li>)}</ol>
      </section>

      <blockquote className="mt-8 rounded-[18px] border border-dashed border-[#b6b7a8] bg-[#f0eee5] p-5 text-sm leading-[1.65] text-forest">“{result.encouragement}”</blockquote>
      <PrimaryButton type="button" className="mt-8" onClick={onNewAssessment}>Start another assessment <Arrow /></PrimaryButton>
    </section>
  );
}
