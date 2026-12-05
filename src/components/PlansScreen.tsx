import type { SubscriptionPackage } from "../lib/api";
import { Arrow, PrimaryButton } from "./ui";

type Props = {
  packages: SubscriptionPackage[];
  audience: "individual" | "organization";
  selectedPackageId?: string;
  email: string;
  organisationName: string;
  seats: number;
  error: string;
  isCheckingOut: boolean;
  onRetryVerification?: () => void;
  onAudience: (value: "individual" | "organization") => void;
  onPlan: (id: string) => void;
  onEmail: (email: string) => void;
  onOrganisationName: (value: string) => void;
  onSeats: (value: number) => void;
  onBack: () => void;
  onCheckout: () => void;
};
const money = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
const eligible = (plan: SubscriptionPackage, seats: number) =>
  seats >= plan.minSeats && (plan.maxSeats === null || seats <= plan.maxSeats);

export function PlansScreen(props: Props) {
  const plans = props.packages.filter(
    (item) => item.audience === props.audience
  );
  const organisationPlan = plans.find((plan) => eligible(plan, props.seats));
  const selected = plans.find((plan) => plan.id === props.selectedPackageId);
  const active =
    props.audience === "organization" ? organisationPlan : selected;
  const updateSeats = (value: number) => {
    props.onSeats(value);
    const match = plans.find((plan) => eligible(plan, value));
    if (match) props.onPlan(match.id);
  };
  return (
    <section className="flex-1 overflow-auto p-[15px_28px_36px] min-[720px]:mx-auto min-[720px]:max-w-[720px] min-[720px]:p-[28px_clamp(44px,6vw,76px)_54px]">
      <button
        type="button"
        onClick={props.onBack}
        className="mb-7 bg-transparent text-sm font-bold text-muted"
      >
        ← Your preview
      </button>
      <p className="eyebrow">UNLOCK YOUR ROADMAP</p>
      <h1 className="heading text-[44px] min-[720px]:text-[56px]">
        Keep the momentum going.
      </h1>
      <p className="mb-[23px] mt-[13px] max-w-[600px] text-sm leading-[1.55] text-muted min-[720px]:text-base">
        Choose a plan that gives you room to explore—not a deadline to decide
        your life.
      </p>
      <div className="mb-5 flex gap-2" aria-label="Purchase type">
        {(["individual", "organization"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => props.onAudience(type)}
            className={`min-h-11 rounded-full border px-4 text-sm font-bold capitalize ${
              props.audience === type
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-muted"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
      {props.audience === "organization" ? (
        <div className="grid gap-4">
          <label className="grid gap-2 text-[13px] font-bold text-forest">
            How many learners need access?
            <input
              className="h-[57px] rounded-[14px] border border-line bg-white px-[15px] text-base"
              type="number"
              min="1"
              value={props.seats}
              onChange={(event) =>
                updateSeats(Math.max(1, Number(event.target.value) || 1))
              }
            />
          </label>
          <div className="grid gap-3" aria-label="Organization packages">
            {plans.map((plan) => {
              const isEligible = eligible(plan, props.seats);
              const range =
                plan.maxSeats === null
                  ? `${plan.minSeats}+ learners`
                  : `${plan.minSeats}–${plan.maxSeats} learners`;
              return (
                <div
                  key={plan.id}
                  className={`grid min-h-[88px] grid-cols-[19px_1fr_auto] items-center gap-3 rounded-[18px] border p-4 ${
                    active?.id === plan.id
                      ? "border-2 border-forest bg-[#f0f5d7]"
                      : "border-line bg-white"
                  }`}
                  aria-current={active?.id === plan.id ? "true" : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`h-[18px] w-[18px] rounded-full border-[1.5px] ${
                      active?.id === plan.id
                        ? "border-[5px] border-forest"
                        : "border-[#9aa49b]"
                    }`}
                  />
                  <span>
                    <strong className="block text-sm">{plan.name}</strong>
                    <small className="mt-1 block text-[11px] text-muted">
                      {range} · {money(plan.pricePerSeatNaira)} per seat
                    </small>
                    {isEligible && (
                      <small className="mt-1 block text-[11px] font-bold text-forest">
                        Selected for {props.seats} learners
                      </small>
                    )}
                  </span>
                  <b className="text-right text-sm">
                    {isEligible
                      ? money(plan.pricePerSeatNaira * props.seats)
                      : money(plan.pricePerSeatNaira)}
                  </b>
                </div>
              );
            })}
          </div>
          {active ? (
            <p className="text-sm text-forest">
              Total:{" "}
              <strong>{money(active.pricePerSeatNaira * props.seats)}</strong>{" "}
              for {props.seats} learners.
            </p>
          ) : (
            <p role="alert" className="text-sm text-[#b2321c]">
              No organization package currently supports this number of
              learners.
            </p>
          )}
          <label className="grid gap-2 text-[13px] font-bold text-forest">
            Organization name
            <input
              className="h-[57px] rounded-[14px] border border-line bg-white px-[15px] text-base"
              value={props.organisationName}
              onChange={(event) => props.onOrganisationName(event.target.value)}
              required
            />
          </label>
        </div>
      ) : (
        <div className="grid gap-3">
          {plans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              className={`relative grid min-h-[88px] grid-cols-[19px_1fr_auto] items-center gap-3 rounded-[18px] border p-4 text-left ${
                active?.id === plan.id
                  ? "border-2 border-forest bg-[#f0f5d7]"
                  : "border-line bg-white"
              }`}
              onClick={() => props.onPlan(plan.id)}
            >
              <span
                className={`h-[18px] w-[18px] rounded-full border-[1.5px] ${
                  active?.id === plan.id
                    ? "border-[5px] border-forest"
                    : "border-[#9aa49b]"
                }`}
              />
              <span>
                <strong className="block text-sm">{plan.name}</strong>
                <small className="mt-1 block text-[11px] text-muted">
                  Personal career roadmap
                </small>
              </span>
              <b className="text-right text-sm">
                {money(plan.pricePerSeatNaira)}
              </b>
            </button>
          ))}
        </div>
      )}
      {!plans.length && (
        <p className="mt-4 text-sm text-muted">
          No packages are currently available for this purchase type.
        </p>
      )}
      <label className="mb-[13px] mt-5 grid w-full gap-2 text-[13px] font-bold text-forest">
        Email for your subscription
        <input
          className="h-[57px] w-full rounded-[14px] border border-line bg-white px-[15px] text-base"
          type="email"
          value={props.email}
          onChange={(event) => props.onEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>
      {props.error && (
        <p role="alert" className="mb-3 mt-3 text-xs text-[#b2321c]">
          {props.error}
        </p>
      )}
      {props.onRetryVerification && (
        <button
          type="button"
          className="mb-3 text-sm font-bold text-forest underline"
          onClick={props.onRetryVerification}
        >
          Retry payment verification
        </button>
      )}
      <PrimaryButton
        type="button"
        onClick={props.onCheckout}
        disabled={props.isCheckingOut || !active}
      >
        {props.isCheckingOut ? "Please wait…" : "Continue to secure checkout"}
        <Arrow />
      </PrimaryButton>
    </section>
  );
}
