import { useState } from "react";
import { Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { AuthInput } from "./AuthInput";
import { AuthSocialButtons, type SocialProvider } from "./AuthSocialButtons";

type AuthCredentialsStepProps = {
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  name: string;
  setName: (val: string) => void;
  mode: "signin" | "signup";
  setMode: (mode: "signin" | "signup") => void;
  onSubmit: (e: React.FormEvent) => void;
  onForgotPassword: () => void;
  onSocialSignIn: (provider: SocialProvider) => void;
  loading: boolean;
  socialLoading: SocialProvider | null;
};

export function AuthCredentialsStep({
  email,
  setEmail,
  password,
  setPassword,
  name,
  setName,
  mode,
  setMode,
  onSubmit,
  onForgotPassword,
  onSocialSignIn,
  loading,
  socialLoading,
}: AuthCredentialsStepProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-3">
        {mode === "signup" && (
          <AuthInput
            label="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            autoComplete="name"
          />
        )}

        <AuthInput
          label="Email Address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="engineer@domain.com"
          autoComplete="email"
        />

        <AuthInput
          label="Password"
          type={showPassword ? "text" : "password"}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
          topRightElement={
            mode === "signin" ? (
              <button
                type="button"
                onClick={onForgotPassword}
                className="font-mono text-[9.5px] text-foreground/50 hover:text-foreground transition-colors underline underline-offset-2 cursor-pointer"
              >
                Forgot?
              </button>
            ) : undefined
          }
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-foreground/40 hover:text-foreground transition-colors p-1 cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </button>
          }
        />

        <button
          type="submit"
          disabled={loading || socialLoading !== null}
          className="w-full mt-1.5 py-2.5 px-4 bg-primary text-background font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-xs"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Verifying credentials…</span>
            </>
          ) : (
            <>
              <span>
                {mode === "signin" ? "Sign In" : "Create Account"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      <AuthSocialButtons
        onSocialSignIn={onSocialSignIn}
        socialLoading={socialLoading}
        disabled={loading}
      />

      <div className="pt-1 text-center text-xs text-foreground/60 font-sans">
        {mode === "signin" ? (
          <p>
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="text-foreground font-semibold underline underline-offset-2 hover:text-foreground/80 transition-colors cursor-pointer"
            >
              Sign up
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("signin")}
              className="text-foreground font-semibold underline underline-offset-2 hover:text-foreground/80 transition-colors cursor-pointer"
            >
              Sign in
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
