"use client";

import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverted";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type BracketActionProps = LinkProps | ButtonProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--on-accent)] px-[22px] py-[14px] rounded-none font-mono font-medium text-[15px] uppercase tracking-[0.04em]",
  secondary:
    "bg-transparent text-[var(--ink)] hover:text-[var(--accent)] py-[6px] px-[6px] rounded-none font-mono font-medium text-[15px] uppercase tracking-[0.04em]",
  inverted:
    "bg-[var(--on-accent)] text-[var(--accent)] px-[22px] py-[14px] rounded-none font-mono font-medium text-[15px] uppercase tracking-[0.04em]",
};

export function BracketAction(props: BracketActionProps) {
  const { variant = "primary", children, className, ...rest } = props;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[6px] group-focus-visible:-translate-x-[6px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      >
        [
      </span>
      <span className="mx-[8px]">{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6px] group-focus-visible:translate-x-[6px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      >
        ]
      </span>
    </>
  );

  const sharedClasses = clsx(
    "group inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer transition-colors duration-150",
    VARIANT_CLASSES[variant],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={sharedClasses} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={sharedClasses}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
