// ── STEP 3: Timeline Review & Blueprint Launch ───────────────
import { useState } from "react";
import { FormInput, FormTextarea, ErrorBanner } from "../components/FormField";
import { CheckCircle, Calendar, Clock, Rocket } from "lucide-react";

const Step3 = ({ formData, updateField, onBack, onSubmit }) => {
  const [errors, setErrors]     = useState({});
  const [banner, setBanner]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.startDate)   e.startDate   = "Project start date is required.";
    if (!formData.defenseDate) e.defenseDate = "Target defense date is required.";
    if (formData.startDate && formData.defenseDate && formData.defenseDate <= formData.startDate)
      e.defenseDate = "Defense date must be after start date.";
    if (!formData.milestones.trim())
      e.milestones = "List at least one milestone.";
    return e;
  };

  const handleGenerate = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setBanner("Review all timeline fields before generating your blueprint.");
      return;
    }
    setBanner("");
    setSubmitted(true);
    onSubmit(); // clears localStorage
  };

  // ── Review summary chips ────────────────────────────────────
  const deptMap = {
    cs:"Computer Science & AI", bio:"Biological Sciences", eng:"Engineering",
    biz:"Business & Finance", med:"Medical Sciences", social:"Social Sciences",
    law:"Law & Governance", arts:"Arts & Humanities",
  };

  if (submitted) return <SuccessScreen formData={formData} deptMap={deptMap} />;

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Step 03 of 03</span>
        <h2 className="font-extrabold text-white text-2xl mt-1" style={{ fontFamily: "'Sora', sans-serif" }}>
          Timeline & Blueprint Launch
        </h2>
        <p className="text-slate-500 text-sm mt-1">Review your data and set your research timeline to generate the blueprint.</p>
      </div>

      {banner && <ErrorBanner message={banner} />}

      {/* Summary Review Card */}
      <div className="bg-navy-800 border border-cyan-500/20 rounded-2xl p-5 space-y-3">
        <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">📋 Summary Review</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Department",  deptMap[formData.department] || "—"],
            ["Research Type", formData.researchType    || "—"],
            ["Methodology", formData.methodology?.replace(/,/g, " · ") || "—"],
            ["Supervisor",  formData.supervisorName    || "—"],
            ["Institution", formData.institution       || "—"],
            ["Funding",     formData.fundingSource     || "—"],
            ["Team Size",   formData.teamSize          || "—"],
            ["Resources",   formData.resources?.join(", ") || "—"],
          ].map(([k, v]) => (
            <div key={k} className="bg-navy-700 rounded-xl px-3 py-2">
              <p className="text-[10px] text-slate-600 uppercase tracking-wider">{k}</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5 line-clamp-2">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Project Start Date"
          type="date"
          value={formData.startDate}
          onChange={(e) => updateField("startDate", e.target.value)}
          error={errors.startDate}
        />
        <FormInput
          label="Target Defense Date"
          type="date"
          value={formData.defenseDate}
          onChange={(e) => updateField("defenseDate", e.target.value)}
          error={errors.defenseDate}
        />
      </div>

      <FormTextarea
        label="Key Milestones"
        placeholder={`e.g.\n- Week 1-4: Literature review\n- Week 5-8: Data collection\n- Week 9-12: Analysis\n- Week 13-16: Final writeup`}
        rows={5}
        value={formData.milestones}
        onChange={(e) => updateField("milestones", e.target.value)}
        error={errors.milestones}
        hint="List your major project checkpoints and deadlines."
      />

      <FormTextarea
        label="Commitments & Constraints (Optional)"
        placeholder="e.g. Part-time job 3 days/week, limited lab access on weekends..."
        rows={3}
        value={formData.commitments}
        onChange={(e) => updateField("commitments", e.target.value)}
      />

      {/* Nav buttons */}
      <div className="flex gap-3 pt-1">
        <button
          onClick={onBack}
          className="flex-1 py-3.5 rounded-xl font-bold text-sm border border-navy-600 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          ← Back
        </button>
        <button
          onClick={handleGenerate}
          className="flex-[2] py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500 transition-all duration-200 hover:-translate-y-0.5 glow-cyan flex items-center justify-center gap-2"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          <Rocket size={16} /> Generate Blueprint
        </button>
      </div>
    </div>
  );
};

// ── Success Screen ───────────────────────────────────────────
const SuccessScreen = ({ formData, deptMap }) => (
  <div className="text-center py-8 space-y-6">
    <div className="w-20 h-20 rounded-full bg-cyan-500/10 border-2 border-cyan-500 flex items-center justify-center mx-auto glow-cyan">
      <CheckCircle size={40} className="text-cyan-400" />
    </div>
    <div>
      <h2 className="font-extrabold text-white text-2xl mb-2" style={{ fontFamily: "'Sora', sans-serif" }}>
        Blueprint Generated! 🎉
      </h2>
      <p className="text-slate-500 text-sm max-w-sm mx-auto">
        Your ScholarCraft research blueprint has been successfully created. Here's your project summary:
      </p>
    </div>

    {/* Blueprint card */}
    <div className="bg-navy-800 border border-cyan-500/20 rounded-2xl p-6 text-left space-y-4 glow-cyan">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-600 to-teal-600 flex items-center justify-center">
          <span className="text-white text-lg">🎓</span>
        </div>
        <div>
          <p className="font-bold text-white text-base" style={{ fontFamily: "'Sora', sans-serif" }}>
            {deptMap[formData.department] || "Research"} Thesis
          </p>
          <p className="text-xs text-slate-500">ScholarCraft Blueprint • {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {[
        [<Calendar size={13}/>, "Timeline",   `${formData.startDate} → ${formData.defenseDate}`],
        [<Clock    size={13}/>, "Supervisor", formData.supervisorName + " · " + formData.institution],
      ].map(([icon, label, val]) => (
        <div key={label} className="flex items-start gap-3">
          <span className="text-cyan-400 mt-0.5">{icon}</span>
          <div>
            <p className="text-[10px] text-slate-600 uppercase tracking-wider">{label}</p>
            <p className="text-sm text-slate-300 font-medium">{val}</p>
          </div>
        </div>
      ))}

      <div className="bg-navy-900 rounded-xl p-3 mt-2">
        <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">Abstract Preview</p>
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{formData.abstract}</p>
      </div>
    </div>

    <button
      onClick={() => window.location.reload()}
      className="w-full py-3 rounded-xl font-bold text-sm border border-navy-600 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200"
    >
      Start New Blueprint
    </button>
  </div>
);

export default Step3;
