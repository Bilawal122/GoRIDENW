"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "ghost" | "ink" | "outline";
type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type AsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = AsButton | AsLink;

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 font-medium uppercase tracking-[0.08em] transition-[transform,background,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform select-none whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--brand-yellow)] text-ink hover:bg-[var(--brand-yellow-glow)] shadow-[0_6px_24px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_10px_36px_-12px_rgba(232,185,0,0.7)] active:translate-y-[1px]",
  ghost:
    "bg-transparent text-ink hover:text-ink/90 underline-offset-4 hover:underline",
  ink: "bg-ink text-paper hover:bg-ink-soft active:translate-y-[1px]",
  outline:
    "bg-transparent text-ink border border-ink/20 hover:border-ink hover:bg-ink hover:text-paper",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-xs rounded-full",
  md: "h-12 px-6 text-sm rounded-full",
  lg: "h-14 px-8 text-sm rounded-full",
};

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden
        />
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...anchorRest } = rest as AsLink;
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...externalProps}
        {...anchorRest}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {inner}
    </button>
  );
});
