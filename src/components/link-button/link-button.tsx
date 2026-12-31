import "./link-button.css";
import { PropsWithChildren } from "react";

export interface LinkButtonProps {
  href: string;
  target?: string;
  ariaLabel?: string;
}

export function LinkButton({
  href,
  target,
  ariaLabel,
  children,
}: PropsWithChildren<LinkButtonProps>) {
  return (
    <a
      className="link-button"
      href={href}
      target={target}
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
