import type { ReactNode } from "react";

import { cn } from "@/utils";

type ContainerElement =
  | "div"
  | "section"
  | "main"
  | "article"
  | "header"
  | "footer";

interface ContainerProps {
  children?: ReactNode;
  className?: string;
  as?: ContainerElement;
}

/**
 * Constrains content to the design system's max content width and applies
 * the responsive gutters described in docs/04_DESIGN_SYSTEM.md (12/8/4
 * column grid with generous margins).
 */
export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-(--container-max) px-6 md:px-10 lg:px-16",
        className,
      )}
    >
      {children}
    </Component>
  );
}
