// ── STEP 2: Resource Planning & Supervisor Profiles ──────────
import { useState } from "react";
import { FormInput, FormSelect, FormCheckboxGroup, ErrorBanner } from "../components/FormField";

const fundingOptions = [
  { value: "self",        label: "Self Funded"          },
  { value: "university",  label: "University Grant"     },
  { value: "govt",        label: "Government Scholarship"},
  { value: "industry",    label: "Industry Sponsor"     },
  { value: "research",    label: "Research Fellowship"  },
];

const teamOptions = [
  { value: "1",  label: "Solo (Just me)"  },
  { value: "2",  label: "2 Members"       },
  { value: "3",  label: "3 Members"       },
  { value: "4+", label: "4+ Members"      },
];

const resourceOptions = [
  { value: "journals",   label: "📚 Academic Journals" },
  { value: "datasets",   label: "🗄️ Research Datasets" },
  { value: "lab",        label: "🔬 Lab Equipment"     },
  { value: "software",   label: "💻 Software Tools"    },
  { value: "interviews", label: "🎤 Interviews / Surveys"},
  { value: "archives",   label: "🗂️ Library Archives"  },
  { value: "cloud",      label: "☁️ Cloud Computing"   },
  { value: "budget",     label: "💰 Research Budget"   },
];

const Step2 = ({ formData, updateField, onNext, onBack }) => {
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");

  const validate = () => {
    const e = {};
    if (!formData.supervisorName.trim())
      e.supervisorName = "Supervisor name is required.";
    if (!formData.supervisorEmail.trim() || !formData.supervisorEmail.includes("@"))
      e.supervisorEmail = "Valid supervisor email is required.";
    if (!formData.institution.trim())
      e.institution = "Institution / University name is required.";
    if (formData.resources.length === 0)
      e.resources = "Select at least one resource type.";
    if (!formData.fundingSource)
      e.fundingSource = "Please select a funding source.";
    return e;
  };

  const handleNext = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setBanner("Complete all required fields before proceeding to the final step.");
      return;
    }
    setBanner("");
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Step 02 of 03</span>
        <h2 className="font-extrabold text-white text-2xl mt-1" style={{ fontFamily: "'Sora', sans-serif" }}>
          Resources & Supervisor
        </h2>
        <p className="text-slate-500 text-sm mt-1">Set up your academic support network and resource allocations.</p>
      </div>

      {banner && <ErrorBanner message={banner} />}

      {/* Supervisor section */}
      <div className="bg-navy-800 border border-navy-600 rounded-2xl p-5 space-y-4">
        <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">👤 Supervisor Profile</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="Supervisor Full Name"
            placeholder="Dr. John Smith"
            value={formData.supervisorName}
            onChange={(e) => updateField("supervisorName", e.target.value)}
            error={errors.supervisorName}
          />
          <FormInput
            label="Supervisor Email"
            type="email"
            placeholder="supervisor@university.edu"
            value={formData.supervisorEmail}
            onChange={(e) => updateField("supervisorEmail", e.target.value)}
            error={errors.supervisorEmail}
          />
        </div>
        <FormInput
          label="Institution / University"
          placeholder="University of Engineering & Technology"
          value={formData.institution}
          onChange={(e) => updateField("institution", e.target.value)}
          error={errors.institution}
        />
      </div>

      {/* Resources */}
      <FormCheckboxGroup
        label="Required Resources"
        options={resourceOptions}
        selected={formData.resources}
        onChange={(vals) => updateField("resources", vals)}
        error={errors.resources}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Funding Source"
          options={fundingOptions}
          placeholder="Select funding..."
          value={formData.fundingSource}
          onChange={(e) => updateField("fundingSource", e.target.value)}
          error={errors.fundingSource}
        />
        <FormSelect
          label="Team Size"
          options={teamOptions}
          placeholder="Select team size..."
          value={formData.teamSize}
          onChange={(e) => updateField("teamSize", e.target.value)}
        />
      </div>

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
          onClick={handleNext}
          className="flex-[2] py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500 transition-all duration-200 hover:-translate-y-0.5 glow-cyan"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          Proceed to Timeline Review →
        </button>
      </div>
    </div>
  );
};

export default Step2;
