import { ecommerceClients } from "@/content/projects";
import { TextLink } from "@/components/ui/links";
import { EngineeredList } from "./case-study";

const STEPS = [
  { title: "Customer event", body: "A WhatsApp message, an abandoned cart or a started checkout." },
  {
    title: "Intent classification / Segmentation",
    body: "Messages are classified by intent; shoppers are segmented by purchase history and SKU interactions.",
  },
  { title: "Personalised message", body: "A reply or reminder shaped by intent, history and the products viewed." },
  { title: "Follow-up", body: "Timed follow-ups at 30 minutes, 1 hour and 3 hours." },
  { title: "Checkout recovery", body: "The shopper is brought back to complete the purchase." },
];

const CONVERSATION = [
  { text: "Is this available in a smaller size?", intent: "Product query" },
  { text: "My order arrived damaged.", intent: "Complaint" },
  { text: "Can you suggest a gift under Rs 1,000?", intent: "Shopping" },
  { text: "Loved it — will order again!", intent: "Feedback" },
];

// Minutes after the cart is abandoned; positions are proportional to time.
const FOLLOW_UPS = [
  { at: 0, label: "Cart abandoned", short: "0" },
  { at: 30, label: "Follow-up 1", short: "30 min" },
  { at: 60, label: "Follow-up 2", short: "1 h" },
  { at: 180, label: "Follow-up 3", short: "3 h" },
];

export function EcommerceFlow() {
  return (
    <figure aria-labelledby="ecommerce-flow-caption" className="corner-marks p-4 sm:p-6 lg:p-8">
      <p id="ecommerce-flow-caption" className="label-mono text-fg-2">
        Fig. 4 — Customer event to checkout recovery
      </p>

      {/* Pipeline: a true sequence, so the steps are numbered */}
      <ol className="mt-6 grid gap-0 lg:grid-cols-5">
        {STEPS.map((step, index) => (
          <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-3 pb-6 last:pb-0 lg:block lg:pb-0 lg:pr-6">
            {/* connector */}
            <span
              aria-hidden
              className="absolute left-[1.0625rem] top-9 h-[calc(100%-2.25rem)] w-px bg-line-strong lg:left-10 lg:top-[1.0625rem] lg:h-px lg:w-[calc(100%-2.5rem)]"
              style={index === STEPS.length - 1 ? { display: "none" } : undefined}
            />
            <span className="relative z-10 grid size-[2.125rem] place-items-center border border-fg bg-bg font-mono text-[11px] font-medium text-fg">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="lg:mt-4">
              <p className="font-display text-[1rem] font-semibold leading-snug tracking-[-0.01em]">{step.title}</p>
              <p className="mt-1.5 text-small text-fg-2">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-2 lg:gap-12">
        {/* Intent classification vignette */}
        <div>
          <p className="label-mono text-fg-3">House of Veda — intent classification</p>
          <ul className="mt-4 space-y-2.5">
            {CONVERSATION.map((message) => (
              <li key={message.text} className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-0">
                <span className="max-w-[26ch] rounded-[10px] rounded-bl-[2px] bg-sunken px-3.5 py-2 text-small text-fg">
                  {message.text}
                </span>
                <span aria-hidden className="hidden h-px w-6 shrink-0 bg-accent/60 sm:block" />
                <span className="label-mono ml-3 border border-accent/50 px-2 py-1 text-accent sm:ml-0">
                  <span className="sr-only">Classified as </span>
                  {message.intent}
                </span>
              </li>
            ))}
          </ul>
          <p className="meta-mono mt-3 text-fg-3">Sample messages, illustrative.</p>
        </div>

        {/* Recovery timeline, drawn to scale */}
        <div>
          <p className="label-mono text-fg-3">La Romaire — recovery timeline, to scale</p>
          <div className="relative mx-2 mt-10 h-px bg-line-strong sm:mx-3">
            {FOLLOW_UPS.map((point) => (
              <div
                key={point.at}
                className="absolute top-0 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(point.at / 180) * 100}%` }}
              >
                <span
                  aria-hidden
                  className={
                    point.at === 0
                      ? "block size-3 border border-fg bg-bg"
                      : "block size-3 border border-accent bg-accent"
                  }
                />
              </div>
            ))}
          </div>
          {/* Only short time labels sit on the scale — longer names live in the legend, so nothing collides at 320px */}
          <ol className="relative mx-2 mt-3 h-5 sm:mx-3" aria-label="Follow-up schedule">
            {FOLLOW_UPS.map((point, index) => (
              <li
                key={point.at}
                className="tabular absolute top-0 w-max font-mono text-[11px] font-medium text-fg"
                style={{
                  left: `${(point.at / 180) * 100}%`,
                  transform: index === 0 ? "none" : index === FOLLOW_UPS.length - 1 ? "translateX(-100%)" : "translateX(-50%)",
                }}
              >
                <span className="sr-only">{point.label} at </span>
                {point.at === 0 ? "0" : point.short}
              </li>
            ))}
          </ol>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5" aria-hidden>
            <li className="meta-mono flex items-center gap-2 text-fg-2">
              <span className="size-2.5 border border-fg bg-bg" />
              Cart abandoned
            </li>
            <li className="meta-mono flex items-center gap-2 text-fg-2">
              <span className="size-2.5 border border-accent bg-accent" />
              Personalised follow-up
            </li>
          </ul>
          <p className="mt-4 text-small text-fg-2">
            Each follow-up is personalised using purchase history, SKU interactions and Google Analytics
            session data.
          </p>
        </div>
      </div>
    </figure>
  );
}

/** "What I engineered" for this project is split by client. */
export function EcommerceClients() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {ecommerceClients.map((client) => (
        <div key={client.name}>
          <p className="font-display text-[1.0625rem] font-semibold text-fg">{client.name}</p>
          <p className="meta-mono mt-0.5 text-fg-3">{client.focus}</p>
          <div className="mt-3">
            <EngineeredList items={[...client.points]} />
          </div>
          <div className="mt-3">
            <TextLink href={client.href} external className="text-small">
              {client.href.replace("https://www.", "").replace(/\/$/, "")}
            </TextLink>
          </div>
        </div>
      ))}
    </div>
  );
}
