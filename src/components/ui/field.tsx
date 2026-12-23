import type { ComponentProps, ReactNode } from "react";

const control =
  "w-full min-w-0 rounded-xl border border-[color-mix(in_oklab,var(--ink)_45%,transparent)] bg-white px-3.5 text-[1.0625rem] text-ink transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-offset-1";

const Labelled = ({ id, label, children }: { id: string; label: string; children: ReactNode }) => (
  <div className="grid content-start gap-1.5">
    <label htmlFor={id} className="text-base font-semibold">{label}</label>
    {children}
  </div>
);

export const Input = ({ label, id, ...props }: ComponentProps<"input"> & { label: string; id: string }) => (
  <Labelled id={id} label={label}><input id={id} name={id} className={`${control} h-12`} {...props} /></Labelled>
);
export const Textarea = ({ label, id, ...props }: ComponentProps<"textarea"> & { label: string; id: string }) => (
  <Labelled id={id} label={label}><textarea id={id} name={id} rows={4} className={`${control} resize-y py-3`} {...props} /></Labelled>
);
