import { SignupFlow } from "./components/SignupFlow";

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <div className="size-full bg-background flex items-start justify-center overflow-y-auto">
      {/* Mobile frame simulation on desktop */}
      <div
        className="w-full max-w-sm min-h-screen bg-card shadow-xl relative"
        style={{ boxShadow: "0 0 60px rgba(108,71,255,0.08), 0 4px 24px rgba(0,0,0,0.08)" }}
      >
        <SignupFlow />
      </div>
    </div>
  );
}
