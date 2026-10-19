import { X } from "lucide-react";

type ResetConfirmDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isResetting: boolean;
};

export function ResetConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  isResetting,
}: ResetConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#0c0c0c] border border-[#1a1a1a] w-full max-w-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-mono text-sm text-neutral-200">Reset all changes?</h3>
          <button onClick={onClose} className="text-neutral-500 hover:text-neutral-300 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
          This will restore all files to their original state. Your changes
          will be lost and cannot be recovered.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 font-mono text-[10px] uppercase tracking-widest border border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200 transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isResetting}
            className="px-4 py-2 font-mono text-[10px] uppercase tracking-widest bg-secondary text-background hover:bg-secondary/90 disabled:opacity-50 transition-all active:scale-[0.98] shadow-xs"
          >
            {isResetting ? "Resetting..." : "Reset files"}
          </button>
        </div>
      </div>
    </div>
  );
}
