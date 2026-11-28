const STEPS = [
  { title: "Website form", note: "Enquiry submitted on bonn.in" },
  {
    title: "Backend",
    note: "Lead captured and stored",
    branches: ["Client confirmation email — sent asynchronously", "WhatsApp confirmation trigger"],
  },
  { title: "Lead filter", note: "Leads filtered before routing" },
  { title: "Department routing", note: "Delivered to the right department by email" },
  { title: "Excel generation", note: "Lead sheets generated automatically" },
  { title: "Scheduled email", note: "Templated internal lead reports" },
];

// 08:00 → 18:00 working day; report deliveries at 10:00 and 14:00.
const DAY_START = 8;
const DAY_END = 18;
const DELIVERIES = [10, 14];

export function LeadFlow() {
  return (
    <figure aria-labelledby="lead-flow-caption" className="corner-marks p-4 sm:p-6">
      <p id="lead-flow-caption" className="label-mono text-fg-2">
        Fig. 5 — Lead pipeline, form to inbox
      </p>

      <ol className="mt-6">
        {STEPS.map((step, index) => {
          const last = index === STEPS.length - 1;
          return (
            <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4">
              {!last ? <span aria-hidden className="absolute bottom-0 left-[1.0625rem] top-[2.125rem] w-px bg-line-strong" /> : null}
              <span className="relative z-10 grid size-[2.125rem] place-items-center border border-fg-3 bg-bg font-mono text-[11px] font-medium text-fg">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className={last ? "pb-0" : "pb-6"}>
                <p className="pt-1.5 font-display text-[1rem] font-semibold tracking-[-0.01em]">{step.title}</p>
                <p className="mt-0.5 text-small text-fg-2">{step.note}</p>
                {step.branches ? (
                  <ul className="mt-3 space-y-2" aria-label="Parallel confirmations">
                    {step.branches.map((branch) => (
                      <li key={branch} className="flex items-center gap-3">
                        <span aria-hidden className="h-px w-6 shrink-0 border-t border-dashed border-accent" />
                        <span className="meta-mono border border-accent/50 bg-accent-wash px-2.5 py-1.5 text-fg">{branch}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 border-t border-line pt-6">
        <p className="label-mono text-fg-3">Report delivery, every working day</p>
        <div className="relative mx-1 mt-8 h-px bg-line-strong">
          {DELIVERIES.map((hour) => (
            <span
              key={hour}
              aria-hidden
              className="absolute top-0 size-3 -translate-x-1/2 -translate-y-1/2 border border-accent bg-accent"
              style={{ left: `${((hour - DAY_START) / (DAY_END - DAY_START)) * 100}%` }}
            />
          ))}
        </div>
        <div className="relative mx-1 mt-3 h-10">
          <span className="meta-mono absolute left-0 top-0 text-fg-3">08:00</span>
          <span className="meta-mono absolute right-0 top-0 text-fg-3">18:00</span>
          {DELIVERIES.map((hour) => (
            <span
              key={hour}
              className="tabular absolute top-0 -translate-x-1/2 font-mono text-[12px] font-medium text-fg"
              style={{ left: `${((hour - DAY_START) / (DAY_END - DAY_START)) * 100}%` }}
            >
              {String(hour).padStart(2, "0")}:00
            </span>
          ))}
        </div>
        <p className="sr-only">Lead reports are emailed at 10:00 and 14:00.</p>
      </div>
    </figure>
  );
}
