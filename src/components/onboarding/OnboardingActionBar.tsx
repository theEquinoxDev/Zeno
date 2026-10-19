import type { ReactNode } from "react";

type Props = {
  back?: ReactNode;
  forward: ReactNode;
};

export function OnboardingActionBar({ back, forward }: Props) {
  return (
    <div className="sticky bottom-0 z-20 bg-background/85 backdrop-blur-md border-t border-foreground/10 py-4 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div>{back ?? <div />}</div>
        <div>{forward}</div>
      </div>
    </div>
  );
}
