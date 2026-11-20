import { KeyRound, Loader2, RefreshCw } from "lucide-react";
import { OtpInput } from "./OtpInput";

type AuthOtpStepProps = {
  email: string;
  otpCode: string;
  setOtpCode: (val: string) => void;
  countdown: number;
  loading: boolean;
  onVerify: (code?: string) => void;
  onResend: () => void;
  onBack: () => void;
};

export function AuthOtpStep({
  email,
  otpCode,
  setOtpCode,
  countdown,
  loading,
  onVerify,
  onResend,
  onBack,
}: AuthOtpStepProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between p-3 bg-surface/30 border border-foreground/15 text-xs">
        <div className="flex items-center gap-2 overflow-hidden">
          <KeyRound className="w-3.5 h-3.5 text-foreground/60 shrink-0" />
          <span className="font-mono text-[11px] text-foreground/80 truncate">
            {email}
          </span>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="font-mono text-[10px] text-foreground underline underline-offset-2 uppercase tracking-wider shrink-0 pl-2 cursor-pointer"
        >
          Change
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label className="block font-mono text-[10px] uppercase tracking-wider text-foreground/60">
              6-Digit Verification Code
            </label>
            <span className="font-mono text-[10px] text-foreground/50">
              10m expiry
            </span>
          </div>

          <OtpInput
            value={otpCode}
            onChange={setOtpCode}
            onComplete={(code) => onVerify(code)}
            disabled={loading}
          />
        </div>

        <button
          type="button"
          onClick={() => onVerify()}
          disabled={loading || otpCode.trim().length !== 6}
          className="w-full py-3 px-4 bg-foreground text-background font-mono text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-foreground/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xs cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Authenticating…</span>
            </>
          ) : (
            <span>Verify & Sign In</span>
          )}
        </button>
      </div>

      <div className="flex items-center justify-between pt-1 text-xs">
        <button
          type="button"
          onClick={onResend}
          disabled={countdown > 0 || loading}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] text-foreground/60 hover:text-foreground disabled:opacity-40 transition-colors uppercase tracking-wider cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          <span>
            {countdown > 0 ? `Resend code in ${countdown}s` : "Resend code"}
          </span>
        </button>
      </div>
    </div>
  );
}
