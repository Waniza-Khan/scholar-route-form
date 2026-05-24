import { AlertCircle } from "lucide-react";

// ── Base classes ─────────────────────────────────────────────
const inputBase = `
  w-full bg-navy-800 border border-navy-600 rounded-xl px-4 py-3
  text-slate-200 text-sm placeholder:text-slate-600
  focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30
  transition-all duration-200
`;

// ── Text Input ───────────────────────────────────────────────
export const FormInput = ({ label, error, hint, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
    <input className={`${inputBase} ${error ? "border-red-500/60 focus:border-red-500" : ""}`} {...props} />
    {hint  && !error && <p className="text-[11px] text-slate-600">{hint}</p>}
    {error && <p className="flex items-center gap-1.5 text-[11px] text-red-400"><AlertCircle size={12}/>{error}</p>}
  </div>
);

// ── Textarea ─────────────────────────────────────────────────
export const FormTextarea = ({ label, error, hint, rows = 4, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
    <textarea
      rows={rows}
      className={`${inputBase} resize-none ${error ? "border-red-500/60 focus:border-red-500" : ""}`}
      {...props}
    />
    {hint  && !error && <p className="text-[11px] text-slate-600">{hint}</p>}
    {error && <p className="flex items-center gap-1.5 text-[11px] text-red-400"><AlertCircle size={12}/>{error}</p>}
  </div>
);

// ── Select ───────────────────────────────────────────────────
export const FormSelect = ({ label, error, options, placeholder, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
    <select
      className={`${inputBase} ${error ? "border-red-500/60" : ""}`}
      style={{ backgroundColor: "#0F1829" }}
      {...props}
    >
      <option value="">{placeholder || "Select an option..."}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
    {error && <p className="flex items-center gap-1.5 text-[11px] text-red-400"><AlertCircle size={12}/>{error}</p>}
  </div>
);

// ── Checkbox group ───────────────────────────────────────────
export const FormCheckboxGroup = ({ label, options, selected, onChange, error }) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
    <div className="grid grid-cols-2 gap-2">
      {options.map((o) => {
        const checked = selected.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => {
              const next = checked
                ? selected.filter((v) => v !== o.value)
                : [...selected, o.value];
              onChange(next);
            }}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition-all duration-200
              ${checked
                ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400"
                : "bg-navy-800 border-navy-600 text-slate-400 hover:border-slate-500"
              }`}
          >
            <span className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-all ${checked ? "bg-cyan-500 border-cyan-500" : "border-slate-600"}`}>
              {checked && <svg viewBox="0 0 12 12" width="10" height="10"><polyline points="1.5,6 4.5,9 10.5,3" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/></svg>}
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
    {error && <p className="flex items-center gap-1.5 text-[11px] text-red-400"><AlertCircle size={12}/>{error}</p>}
  </div>
);

// ── Error Banner ─────────────────────────────────────────────
export const ErrorBanner = ({ message }) => (
  <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
    <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
    <p className="text-sm text-red-300">{message}</p>
  </div>
);
