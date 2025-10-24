import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(2,2,2)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-white text-black hover:bg-gray-100 shadow-sm hover:shadow-md active:scale-[0.98]",
        primary:
          "bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.98]",
        secondary:
          "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700 hover:border-gray-600 active:scale-[0.98]",
        ghost:
          "hover:bg-gray-900 hover:text-white",
        link:
          "text-white underline-offset-4 hover:underline",
        outline:
          "border border-gray-800 bg-transparent hover:bg-gray-900 hover:border-gray-700 active:scale-[0.98]",
      },
      size: {
        default: "h-10 px-5 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base font-medium",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

