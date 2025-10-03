import { cn } from "@/lib/utils"
import { type HTMLAttributes, forwardRef, ElementType } from "react"

type TypographyElement = HTMLHeadingElement | HTMLParagraphElement | HTMLElement
type FontWeight = "regular" | "medium" | "semibold" | "bold"

type TypographyTag =
    | "h1"
    | "h2"
    | "h3"
    | "button"
    | "label16"
    | "label14"
    | "label12"
    | "label10"
    | "plg"
    | "p"
    | "sm"
    | "xs"

interface TypographyProps extends HTMLAttributes<TypographyElement> {
    as?: TypographyTag
    weight?: FontWeight
}

const Typography = forwardRef<TypographyElement, TypographyProps>(
    ({ className, as = "p", weight = "medium", children, ...props }, ref) => {
        const Component = (["h1", "h2", "h3"].includes(as) ? as : "p") as ElementType

        const weights: Record<FontWeight, string> = {
            regular: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
        }

        /**  
         * sizes converted to rem (16px = 1rem)
         * line-height = same as text-size if not specified
         */
        const variants: Record<TypographyTag, string> = {
            h1: "text-[3rem] leading-[3rem] font-urbanist text-foreground",          // 48px
            h2: "text-[2rem] leading-[2rem] font-urbanist text-foreground",          // 32px
            h3: "text-[1.5rem] leading-[1.5rem] font-urbanist text-foreground",      // 24px

            button: "text-[0.875rem] leading-[1rem] font-urbanist text-foreground",  // 14/16px

            label16: "text-[1rem]  leading-[1rem] font-urbanist text-foreground",     // 16px
            label14: "text-[0.875rem] leading-[0.875rem] font-urbanist text-foreground", // 14px
            label12: "text-[0.75rem] leading-[0.75rem] font-urbanist text-foreground",   // 12px
            label10: "text-[0.625rem] leading-[0.625rem] font-urbanist text-foreground", // 10px

            plg: "text-[1.125rem] leading-[1.75rem] font-urbanist text-foreground",  // 18/28px
            p: "text-[1rem] leading-[1.5rem] font-urbanist text-foreground",         // 16/24px
            sm: "text-[0.875rem] leading-[1.125rem] font-urbanist text-foreground",  // 14/18px
            xs: "text-[0.75rem] leading-[1rem] font-urbanist text-foreground",       // 12/16px
        }

        return (
            <Component
                className={cn(variants[as], weights[weight], className)}
                ref={ref}
                {...props}
            >
                {children}
            </Component>
        )
    },
)

Typography.displayName = "Typography"

export { Typography }

// Prebuilt components:
export const H1 = (props: TypographyProps) => <Typography as="h1" {...props} />
export const H2 = (props: TypographyProps) => <Typography as="h2" {...props} />
export const H3 = (props: TypographyProps) => <Typography as="h3" {...props} />
export const ButtonText = (props: TypographyProps) => <Typography as="button" {...props} />

export const Label16 = (props: TypographyProps) => <Typography as="label16" {...props} />
export const Label14 = (props: TypographyProps) => <Typography as="label14" {...props} />
export const Label12 = (props: TypographyProps) => <Typography as="label12" {...props} />
export const Label10 = (props: TypographyProps) => <Typography as="label10" {...props} />

export const PLg = (props: TypographyProps) => <Typography as="plg" {...props} />
export const P = (props: TypographyProps) => <Typography as="p" {...props} />
export const Sm = (props: TypographyProps) => <Typography as="sm" {...props} />
export const Xs = (props: TypographyProps) => <Typography as="xs" {...props} />
