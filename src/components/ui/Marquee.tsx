"use client";

import { type ReactNode, Children } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
};

export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
  pauseOnHover = false,
}: Props) {
  const arr = Children.toArray(children);
  return (
    <div
      className={cn(
        "group/marquee relative flex w-full overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-12 pr-12 will-change-transform",
          "animate-[marquee_var(--marquee-duration)_linear_infinite]",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]"
        )}
        style={
          {
            "--marquee-duration": `${speed}s`,
          } as React.CSSProperties
        }
      >
        {arr.map((c, i) => (
          <div key={`a-${i}`} className="shrink-0">
            {c}
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className={cn(
          "flex shrink-0 items-center gap-12 pr-12 will-change-transform",
          "animate-[marquee_var(--marquee-duration)_linear_infinite]",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]"
        )}
        style={
          {
            "--marquee-duration": `${speed}s`,
          } as React.CSSProperties
        }
      >
        {arr.map((c, i) => (
          <div key={`b-${i}`} className="shrink-0">
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}
