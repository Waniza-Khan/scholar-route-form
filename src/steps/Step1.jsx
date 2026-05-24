// ── STEP 1: Domain & Methodology Selection ──────────────────
import { useState } from "react";
import { FormInput, FormSelect, FormTextarea, FormCheckboxGroup, ErrorBanner } from "../components/FormField";

const deptOptions = [
  { value: "cs",      label: "Computer Science & AI" },
  { value: "bio",     label: "Biological Sciences"   },
  { value: "eng",     label: "Engineering"           },
  { value: "biz",     label: "Business & Finance"    },
  { value: "med",     label: "Medical Sciences"      },
  { value: "social",  label: "Social Sciences"       },
  { value: "law",     label: "Law & Governance"      },
  { value: "arts",    label: "Arts & Humanities"     },
];

const typeOptions = [
  { value: "empirical",   label: "Empirical Research"    },
  { value: "literature",  label: "Literature Review"     },
  { value: "case_study",  label: "Case Study"            },
  { value: "mixed",       label: "Mixed Methods"         },
  { value: "experimental",label: "Experimental"          },
  { value: "survey",      label: "Survey Based"          },
];

const methodOptions = [
  { value: "quantitative", label: "📊 Quantitative" },
  { value: "qualitative",  label: "🗣️ Qualitative"  },
  { value: "mixed_m",      label: "🔀 Mixed Methods" },
  { value: "computational",label: "💻 Computational" },
  { value: "ethnographic", label: "🌍 Ethnographic"  },
  { value: "action",       label: "⚡ Action Research"},
];

const Step1 = ({ formData, updateField, onNext }) => {
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");

  const validate = () => {
    const e = {};
    if (!formData.department)   e.department   = "Please select your department.";
    if (!formData.researchType) e.researchType = "Please select a research type.";
    if (formData.abstract.trim().length < 50)
      e.abstract = "Research Abstract must contain a minimum of 50 descriptive characters to analyze properly.";
    if (!formData.keywords.trim())
      e.keywords  = "Please add at least one keyword.";
    if (formData.methodology.length === 0)
      e.methodology = "Select at least one methodology approach.";
    return e;
  };

  const handleNext = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setBanner("Please fix the highlighted fields before proceeding to Step 2.");
      return;
    }
    setBanner("");
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Step 01 of 03</span>
        <h2 className="font-extrabold text-white text-2xl mt-1" style={{ fontFamily: "'Sora', sans-serif" }}>
          Domain & Methodology
        </h2>
        <p className="text-slate-500 text-sm mt-1">Define the academic foundation of your research project.</p>
      </div>

      {banner && <ErrorBanner message={banner} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormSelect
          label="Department / Faculty"
          options={deptOptions}
          placeholder="Choose your department..."
          value={formData.department}
          onChange={(e) => updateField("department", e.target.value)}
          error={errors.department}
        />
        <FormSelect
          label="Research Type"
          options={typeOptions}
          placeholder="Select research type..."
          value={formData.researchType}
          onChange={(e) => updateField("researchType", e.target.value)}
          error={errors.researchType}
        />
      </div>

      <FormTextarea
        label={`Research Abstract ${formData.abstract.length > 0 ? `(${formData.abstract.trim().length} chars)` : ""}`}
        placeholder="Write a brief description of your research topic, objectives, and expected outcomes. Minimum 50 characters required..."
        rows={5}
        value={formData.abstract}
        onChange={(e) => updateField("abstract", e.target.value)}
        error={errors.abstract}
        hint="Describe your research scope clearly. This will be used to generate your blueprint."
      />

      <FormInput
        label="Research Keywords"
        placeholder="e.g. Machine Learning, Neural Networks, NLP (comma separated)"
        value={formData.keywords}
        onChange={(e) => updateField("keywords", e.target.value)}
        error={errors.keywords}
        hint="Add 3–6 keywords that define your research domain."
      />

      <FormCheckboxGroup
        label="Methodology Approach"
        options={methodOptions}
        selected={formData.methodology ? formData.methodology.split(",").filter(Boolean) : []}
        onChange={(vals) => updateField("methodology", vals.join(","))}
        error={errors.methodology}
      />

      {/* Abstract char counter bar */}
      <div>
        <div className="flex justify-between text-[10px] text-slate-600 mb-1">
          <span>Abstract length</span>
          <span className={formData.abstract.trim().length >= 50 ? "text-teal-400" : "text-red-400"}>
            {formData.abstract.trim().length} / 50 min
          </span>
        </div>
        <div className="h-1.5 bg-navy-600 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${formData.abstract.trim().length >= 50 ? "bg-teal-400" : "bg-red-500"}`}
            style={{ width: `${Math.min(100, (formData.abstract.trim().length / 50) * 100)}%` }}
          />
        </div>
      </div>

      {/* Next button */}
      <button
        onClick={handleNext}
        className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500 transition-all duration-200 hover:-translate-y-0.5 glow-cyan mt-2"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        Proceed to Resource Planning →
      </button>
    </div>
  );
};

export default Step1;
