import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "./lib/utils";

// Server-compatible: no hooks or context.

export interface KbdRootProps extends React.HTMLAttributes<HTMLElement> {
    /** Render the single child element instead of a <kbd>, merging Kbd's props onto it. */
    asChild?: boolean;
}

const kbdRootClasses =
    "inline-flex h-5 select-none items-center gap-1 rounded-sm border border-border bg-neutral-50 px-1.5 font-mono size-p-xs text-muted-foreground ck-dark:bg-neutral-800";

// <kbd> has no dedicated DOM interface; it is an HTMLElement.
const KbdRoot = React.forwardRef<HTMLElement, KbdRootProps>(({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "kbd";

    return <Comp ref={ref} className={cn(kbdRootClasses, className)} {...props} />;
});
KbdRoot.displayName = "Kbd.Root";

const Kbd = { Root: KbdRoot };

export { Kbd, KbdRoot as Root, kbdRootClasses };
export default Kbd;
