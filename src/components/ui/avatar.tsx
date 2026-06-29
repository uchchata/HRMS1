import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn, initials } from "@/lib/utils"

interface AvatarProps extends AvatarPrimitive.AvatarProps {
  name: string
  src?: string
}

export function Avatar({ className, name, src, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)} {...props}>
      {src ? <AvatarPrimitive.Image className="aspect-square h-full w-full object-cover" src={src} alt={name} /> : null}
      <AvatarPrimitive.Fallback className="flex h-full w-full items-center justify-center bg-[var(--brand-navy)] text-sm font-semibold text-white">
        {initials(name)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}
