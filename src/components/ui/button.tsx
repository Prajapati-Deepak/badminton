import { cn } from "@/lib/cn";

const variants = {
  solid: "bg-action text-on-action hover:bg-action-hover",
  outline: "border border-current/35 text-ink hover:border-current hover:bg-current/5",
};
const sizes = { sm: "h-11 px-5 text-base", lg: "h-13 px-7 text-[1.0625rem]" };

/** The button's look, for real buttons and for links that act like one. */
export const buttonStyles = ({
  variant = "solid",
  size = "lg",
  className,
}: { variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string } = {}) =>
  cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,scale] duration-200 active:scale-[0.97]",
    variants[variant],
    sizes[size],
    className,
  );

export const textLink = "font-semibold underline decoration-current/35 underline-offset-4 transition-colors hover:decoration-current";
