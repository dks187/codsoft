import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Music,
  Dumbbell,
  BookOpen,
  Camera,
  Gamepad2,
  Utensils,
  Plane,
  Palette,
  Heart,
} from "lucide-react";

const INTERESTS = [
  { id: "music", label: "Music", icon: Music },
  { id: "fitness", label: "Fitness", icon: Dumbbell },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "photography", label: "Photography", icon: Camera },
  { id: "gaming", label: "Gaming", icon: Gamepad2 },
  { id: "food", label: "Food", icon: Utensils },
  { id: "travel", label: "Travel", icon: Plane },
  { id: "art", label: "Art", icon: Palette },
  { id: "wellness", label: "Wellness", icon: Heart },
];

const TOTAL_STEPS = 4;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
  }),
};

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex gap-1.5 mb-8">
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full overflow-hidden bg-secondary"
        >
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: i < step ? "100%" : "0%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      ))}
    </div>
  );
}

function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
        style={{ background: "linear-gradient(135deg, #6c47ff, #a78bfa)" }}
      >
        <Sparkles className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-foreground mb-3">Welcome to Spark</h1>
      <p className="text-muted-foreground mb-10 leading-relaxed">
        Create your account in just a few steps. It only takes about 60 seconds.
      </p>
      <button
        onClick={onNext}
        className="w-full py-3.5 px-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
      >
        Get started <ArrowRight className="w-4 h-4" />
      </button>
      <p className="mt-6 text-muted-foreground" style={{ fontSize: "0.8rem" }}>
        Already have an account?{" "}
        <span className="text-primary cursor-pointer">Sign in</span>
      </p>
    </div>
  );
}

function StepName({
  value,
  onChange,
  onNext,
  onBack,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
  error: string;
}) {
  return (
    <div className="flex flex-col">
      <button onClick={onBack} className="self-start text-muted-foreground mb-6 flex items-center gap-1 transition-opacity hover:opacity-70">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-foreground mb-1">What's your name?</h2>
      <p className="text-muted-foreground mb-8">We'll use this to personalise your experience.</p>
      <label className="text-muted-foreground mb-2" style={{ fontSize: "0.8rem" }}>
        Full name
      </label>
      <div className="relative mb-1.5">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onNext()}
          placeholder="e.g. Alex Johnson"
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-input-background border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 transition-all"
        />
      </div>
      {error && <p className="text-destructive mb-4" style={{ fontSize: "0.8rem" }}>{error}</p>}
      <button
        onClick={onNext}
        className="mt-8 w-full py-3.5 px-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
      >
        Continue <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function StepCredentials({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onNext,
  onBack,
  errors,
}: {
  email: string;
  password: string;
  onEmailChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
  errors: { email?: string; password?: string };
}) {
  const [showPassword, setShowPassword] = useState(false);

  const strength = (() => {
    if (password.length === 0) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#3b82f6", "#22c55e"][strength];

  return (
    <div className="flex flex-col">
      <button onClick={onBack} className="self-start text-muted-foreground mb-6 flex items-center gap-1 transition-opacity hover:opacity-70">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-foreground mb-1">Create your account</h2>
      <p className="text-muted-foreground mb-8">Your data is encrypted and secure.</p>

      <label className="text-muted-foreground mb-2" style={{ fontSize: "0.8rem" }}>Email address</label>
      <div className="relative mb-1.5">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="you@example.com"
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-input-background border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 transition-all"
        />
      </div>
      {errors.email && <p className="text-destructive mb-4" style={{ fontSize: "0.8rem" }}>{errors.email}</p>}

      <label className="text-muted-foreground mt-4 mb-2" style={{ fontSize: "0.8rem" }}>Password</label>
      <div className="relative mb-1.5">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          placeholder="At least 8 characters"
          className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-input-background border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/20 transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-opacity hover:opacity-70"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {password.length > 0 && (
        <div className="flex items-center gap-2 mb-1">
          <div className="flex gap-1 flex-1">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-1 flex-1 rounded-full transition-all duration-300"
                style={{ background: i <= strength ? strengthColor : "#ececf4" }}
              />
            ))}
          </div>
          <span style={{ fontSize: "0.75rem", color: strengthColor }}>{strengthLabel}</span>
        </div>
      )}
      {errors.password && <p className="text-destructive" style={{ fontSize: "0.8rem" }}>{errors.password}</p>}

      <button
        onClick={onNext}
        className="mt-8 w-full py-3.5 px-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
      >
        Continue <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function StepInterests({
  selected,
  onToggle,
  name,
  onNext,
  onBack,
  error,
}: {
  selected: string[];
  onToggle: (id: string) => void;
  name: string;
  onNext: () => void;
  onBack: () => void;
  error: string;
}) {
  return (
    <div className="flex flex-col">
      <button onClick={onBack} className="self-start text-muted-foreground mb-6 flex items-center gap-1 transition-opacity hover:opacity-70">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-foreground mb-1">
        What do you love, {name.split(" ")[0]}?
      </h2>
      <p className="text-muted-foreground mb-8">Pick at least 3 interests to personalise your feed.</p>

      <div className="grid grid-cols-3 gap-3 mb-2">
        {INTERESTS.map(({ id, label, icon: Icon }) => {
          const active = selected.includes(id);
          return (
            <button
              key={id}
              onClick={() => onToggle(id)}
              className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border transition-all duration-200 active:scale-95"
              style={{
                borderColor: active ? "var(--primary)" : "var(--border)",
                background: active ? "var(--secondary)" : "var(--card)",
                color: active ? "var(--primary)" : "var(--muted-foreground)",
              }}
            >
              <Icon className="w-5 h-5" />
              <span style={{ fontSize: "0.75rem" }}>{label}</span>
              {active && (
                <div
                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: "var(--primary)" }}
                >
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {error && <p className="text-destructive mb-2" style={{ fontSize: "0.8rem" }}>{error}</p>}
      <p className="text-muted-foreground mb-6" style={{ fontSize: "0.8rem" }}>
        {selected.length} selected
      </p>

      <button
        onClick={onNext}
        className="w-full py-3.5 px-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
      >
        Create my account <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function StepSuccess({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
        style={{ background: "linear-gradient(135deg, #6c47ff, #a78bfa)" }}
      >
        <Check className="w-12 h-12 text-white" strokeWidth={2.5} />
      </motion.div>
      <h1 className="text-foreground mb-3">You're all set,{"\n"}{name.split(" ")[0]}! 🎉</h1>
      <p className="text-muted-foreground mb-10 leading-relaxed">
        Your account has been created. Start exploring everything Spark has to offer.
      </p>
      <button
        className="w-full py-3.5 px-6 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
      >
        Start exploring <Sparkles className="w-4 h-4" />
      </button>
    </div>
  );
}

export function SignupFlow() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const validateName = () => {
    if (!name.trim()) { setErrors({ name: "Please enter your name." }); return false; }
    setErrors({});
    return true;
  };

  const validateCredentials = () => {
    const e: Record<string, string> = {};
    if (!email.includes("@")) e.email = "Enter a valid email address.";
    if (password.length < 8) e.password = "Password must be at least 8 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateInterests = () => {
    if (interests.length < 3) { setErrors({ interests: "Please select at least 3 interests." }); return false; }
    setErrors({});
    return true;
  };

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const isSuccess = step === TOTAL_STEPS;

  return (
    <div className="w-full max-w-sm mx-auto px-6 py-10 flex flex-col min-h-screen">
      {!isSuccess && step > 0 && <ProgressBar step={step} />}

      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="w-full"
          >
            {step === 0 && <StepWelcome onNext={() => go(1)} />}
            {step === 1 && (
              <StepName
                value={name}
                onChange={setName}
                onNext={() => validateName() && go(2)}
                onBack={() => go(0)}
                error={errors.name || ""}
              />
            )}
            {step === 2 && (
              <StepCredentials
                email={email}
                password={password}
                onEmailChange={setEmail}
                onPasswordChange={setPassword}
                onNext={() => validateCredentials() && go(3)}
                onBack={() => go(1)}
                errors={{ email: errors.email, password: errors.password }}
              />
            )}
            {step === 3 && (
              <StepInterests
                selected={interests}
                onToggle={toggleInterest}
                name={name || "there"}
                onNext={() => validateInterests() && go(4)}
                onBack={() => go(2)}
                error={errors.interests || ""}
              />
            )}
            {step === 4 && <StepSuccess name={name || "Friend"} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
