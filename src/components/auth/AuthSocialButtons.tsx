import { FaGithub, FaGoogle } from "react-icons/fa";
import { Loader2 } from "lucide-react";

export type SocialProvider = "github" | "google";

type AuthSocialButtonsProps = {
  onSocialSignIn: (provider: SocialProvider) => void;
  socialLoading: SocialProvider | null;
  disabled?: boolean;
};

export function AuthSocialButtons({
  onSocialSignIn,
  socialLoading,
  disabled = false,
}: AuthSocialButtonsProps) {
  return (
    <div className="space-y-3 pt-1">
      <div className="relative my-3">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-foreground/15" />
        </div>
        <div className="relative flex justify-center text-[9px] uppercase tracking-[0.2em] font-mono">
          <span className="bg-background px-3 text-foreground/45">
            or continue with
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSocialSignIn("github")}
          disabled={disabled || socialLoading !== null}
          className="flex items-center justify-center gap-2.5 px-3 py-2.5 border border-foreground/15 bg-background hover:bg-foreground/[0.04] hover:border-foreground/30 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
        >
          {socialLoading === "github" ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-foreground" />
          ) : (
            <FaGithub className="w-4 h-4 text-foreground shrink-0 transition-transform duration-150 group-hover:scale-105" />
          )}
          <span className="text-xs font-medium text-foreground tracking-tight">GitHub</span>
        </button>

        <button
          type="button"
          onClick={() => onSocialSignIn("google")}
          disabled={disabled || socialLoading !== null}
          className="flex items-center justify-center gap-2.5 px-3 py-2.5 border border-foreground/15 bg-background hover:bg-foreground/[0.04] hover:border-foreground/30 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
        >
          {socialLoading === "google" ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-foreground" />
          ) : (
            <FaGoogle className="w-3.5 h-3.5 text-foreground shrink-0 transition-transform duration-150 group-hover:scale-105" />
          )}
          <span className="text-xs font-medium text-foreground tracking-tight">Google</span>
        </button>
      </div>
    </div>
  );
}
