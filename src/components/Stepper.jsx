import { CheckCircle, Lock } from "lucide-react";

const steps = [
  { num: 1, label: "Domain & Methodology",          sub: "Research foundation"   },
  { num: 2, label: "Resources & Supervisor",         sub: "Planning & profiles"   },
  { num: 3, label: "Timeline & Blueprint Launch",    sub: "Review & generate"     },
];

const Stepper = ({ current, completed }) => (
  <div className="w-full mb-10">
    <div className="flex items-center justify-center gap-0">
      {steps.map((s, i) => {
        const isDone    = completed >= s.num;
        const isActive  = current === s.num;
        const isLocked  = !isDone && !isActive;

        return (
          <div key={s.num} className="flex items-center">
            {/* Step bubble + label */}
            <div className="flex flex-col items-center">
              <div className={`
                relative w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm
                border-2 transition-all duration-300
                ${isDone
                  ? "bg-cyan-500 border-cyan-500 text-white glow-cyan"
                  : isActive
                  ? "bg-transparent border-cyan-400 text-cyan-400 glow-cyan"
                  : "bg-navy-800 border-navy-600 text-slate-600"
                }
              `}>
                {isDone
                  ? <CheckCircle size={20} className="text-white" />
                  : isLocked
                  ? <Lock size={14} className="text-slate-600" />
                  : <span style={{ fontFamily: "'Sora', sans-serif" }}>0{s.num}</span>
                }
                {isActive && (
                  <span className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping opacity-30" />
                )}
              </div>
              <div className="mt-2 text-center hidden sm:block">
                <p className={`text-xs font-semibold leading-tight ${isActive ? "text-cyan-400" : isDone ? "text-teal-400" : "text-slate-600"}`}>
                  {s.label}
                </p>
                <p className="text-[10px] text-slate-600 mt-0.5">{s.sub}</p>
              </div>
            </div>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className={`h-px w-16 sm:w-24 mx-2 mb-6 sm:mb-8 transition-all duration-500 ${completed > s.num ? "bg-cyan-500" : "bg-navy-600"}`} />
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export default Stepper;
