import React from "react";

type AuthInputProps = {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  topRightElement?: React.ReactNode;
  maxLength?: number;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
  inputClassName?: string;
};

export function AuthInput({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  autoComplete,
  icon,
  rightElement,
  topRightElement,
  maxLength,
  disabled = false,
  autoFocus = false,
  className = "",
  inputClassName = "",
}: AuthInputProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block font-mono text-[10px] uppercase tracking-wider text-foreground/60">
          {label}
        </label>
        {topRightElement}
      </div>

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/35 pointer-events-none">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
          disabled={disabled}
          autoFocus={autoFocus}
          className={`w-full py-2.5 text-xs bg-background border border-foreground/20 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-foreground/80 focus:bg-background focus:ring-1 focus:ring-foreground/15 transition-all ${
            icon ? "pl-9" : "pl-3"
          } ${rightElement ? "pr-9" : "pr-3"} ${inputClassName}`}
        />

        {rightElement && (
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}
