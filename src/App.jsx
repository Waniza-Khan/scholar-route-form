import { useFormStorage } from "./hooks/useFormStorage";
import Stepper from "./components/Stepper";
import Step1   from "./steps/Step1";
import Step2   from "./steps/Step2";
import Step3   from "./steps/Step3";

function App() {
  const {
    isClientReady,
    formData,
    currentStep,
    setCurrentStep,
    updateField,
    clearStorage,
  } = useFormStorage();

  // SSR hydration guard
  if (!isClientReady) return null;

  // Step jump guardrail — can only go forward if prev completed
  const goToStep = (step) => {
    if (step < currentStep) setCurrentStep(step); // back allowed always
    // forward only via Next buttons (validated)
  };

  const handleNext = () => setCurrentStep((s) => Math.min(3, s + 1));
  const handleBack = () => setCurrentStep((s) => Math.max(1, s - 1));
  const handleSubmit = () => { clearStorage(); };

  return (
    <div className="min-h-screen bg-navy-950 bg-hero-glow">
      {/* Top navbar */}
      <nav className="border-b border-navy-700 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-teal-600 flex items-center justify-center glow-cyan">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-extrabold text-white text-lg" style={{ fontFamily: "'Sora', sans-serif" }}>
            Scholar<span className="text-cyan-400">Craft</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-600 hidden sm:block">Academic Research Blueprint Wizard</span>
          <div className="flex items-center gap-1.5 bg-navy-800 border border-navy-600 rounded-full px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">Auto-saving</span>
          </div>
        </div>
      </nav>

      {/* Hero text */}
      <div className="text-center pt-12 pb-8 px-6">
        <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3">
          🎓 Thesis & Research Project Planner
        </p>
        <h1 className="font-extrabold text-white leading-tight mb-4"
          style={{ fontFamily: "'Sora', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
          Build Your Research{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 text-glow">
            Blueprint
          </span>
        </h1>
        <p className="text-slate-500 text-sm max-w-lg mx-auto">
          A 3-step intelligent wizard that structures your thesis project, matches you with the right supervisor, and generates a complete research roadmap.
        </p>
      </div>

      {/* Stats row */}
      <div className="flex justify-center gap-8 sm:gap-16 pb-8 px-6">
        {[["3,800+","Students Served"], ["230+","Universities"], ["$230M+","Research Funded"]].map(([val, label]) => (
          <div key={label} className="text-center">
            <p className="font-extrabold text-white text-xl sm:text-2xl" style={{ fontFamily: "'Sora', sans-serif" }}>{val}</p>
            <p className="text-slate-600 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Wizard card */}
      <div className="max-w-2xl mx-auto px-4 pb-16">
        <div className="bg-navy-800 border border-navy-600 rounded-3xl p-6 sm:p-8 shadow-2xl bg-card-glow">

          {/* Stepper */}
          <Stepper current={currentStep} completed={currentStep - 1} />

          {/* Step content */}
          {currentStep === 1 && (
            <Step1 formData={formData} updateField={updateField} onNext={handleNext} />
          )}
          {currentStep === 2 && (
            <Step2 formData={formData} updateField={updateField} onNext={handleNext} onBack={handleBack} />
          )}
          {currentStep === 3 && (
            <Step3 formData={formData} updateField={updateField} onBack={handleBack} onSubmit={handleSubmit} />
          )}
        </div>

        {/* localStorage notice */}
        <p className="text-center text-[11px] text-slate-700 mt-4">
          🔒 Your progress is automatically saved locally. Safe from crashes & tab closures.
        </p>
      </div>
    </div>
  );
}

export default App;
