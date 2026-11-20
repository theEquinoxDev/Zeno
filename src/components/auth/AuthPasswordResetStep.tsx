import { useState } from "react";
import { ArrowLeft, Loader2, Eye, EyeOff } from "lucide-react";
import { AuthInput } from "./AuthInput";
import { OtpInput } from "./OtpInput";

type AuthPasswordResetStepProps = {
  email: string;
  setEmail: (val: string) => void;
  forgotStep: "request" | "reset";
  setForgotStep: (step: "request" | "reset") => void;
  forgotCode: string;
  setForgotCode: (val: string) => void;
  newPassword: string;
  setNewPassword: (val: string) => void;
  confirmPassword: string;
  setConfirmPassword: (val: string) => void;
  loading: boolean;
  onRequest: (e: React.FormEvent) => void;
  onReset: (e: React.FormEvent) => void;
  onBackToSignIn: () => void;
};

export function AuthPasswordResetStep({
  email,
  setEmail,
  forgotStep,
  setForgotStep,
  forgotCode,
  setForgotCode,
  newPassword,
  setNewPassword,
  confirmPassword,
  setConfirmPassword,
  loading,
  onRequest,
  onReset,
  onBackToSignIn,
}: AuthPasswordResetStepProps) {
  const [showNewPassword, setShowNewPassword] = useState(false);

  if (forgotStep === "request") {
    return (
      <form onSubmit={onRequest} className="space-y-4">
        <AuthInput
          label="Account Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="engineer@domain.com"
          autoComplete="email"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-foreground text-background font-mono text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-foreground/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xs cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Dispatching code…</span>
            </>
          ) : (
            <span>Send Recovery Code</span>
          )}
        </button>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onBackToSignIn}
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3 text-foreground/60" />
            <span>Return to Sign In</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={onReset} className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-surface/30 border border-foreground/15 text-xs">
        <span className="font-mono text-[11px] text-foreground/80 truncate max-w-[200px]">
          {email}
        </span>
        <button
          type="button"
          onClick={() => setForgotStep("request")}
          className="font-mono text-[10px] text-foreground underline underline-offset-2 uppercase tracking-wider cursor-pointer"
        >
          Change
        </button>
      </div>

      <div>
        <label className="block font-mono text-[10px] uppercase tracking-wider text-foreground/60 mb-2">
          6-Digit Recovery Code
        </label>
        <OtpInput
          value={forgotCode}
          onChange={setForgotCode}
          disabled={loading}
        />
      </div>

      <AuthInput
        label="New Password (min 8 chars)"
        type={showNewPassword ? "text" : "password"}
        required
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        placeholder="••••••••"
        rightElement={
          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="text-foreground/40 hover:text-foreground transition-colors p-1 cursor-pointer"
          >
            {showNewPassword ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
          </button>
        }
      />

      <AuthInput
        label="Confirm New Password"
        type="password"
        required
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="••••••••"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 bg-foreground text-background font-mono text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-foreground/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xs cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Updating password…</span>
          </>
        ) : (
          <span>Update Password & Return</span>
        )}
      </button>

      <div className="text-center pt-1">
        <button
          type="button"
          onClick={onBackToSignIn}
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3 h-3 text-foreground/60" />
          <span>Cancel & Sign In</span>
        </button>
      </div>
    </form>
  );
}
