import { AlertCircle, CheckCircle2 } from "lucide-react";

type AuthAlertProps = {
  error?: string | null;
  success?: string | null;
};

export function AuthAlert({ error, success }: AuthAlertProps) {
  if (error) {
    return (
      <div className="flex items-start gap-2.5 p-3 mb-4 bg-secondary/10 border border-secondary/25 text-secondary text-xs rounded-none animate-in fade-in duration-200">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <span className="leading-snug">{error}</span>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex items-start gap-2.5 p-3 mb-4 bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 text-xs rounded-none animate-in fade-in duration-200">
        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
        <span className="leading-snug">{success}</span>
      </div>
    );
  }

  return null;
}
