"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = React.useState(false)

  // Wait until after mount so the correct theme is applied without a flash
  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Suppress rendering until the component is mounted client-side to prevent hydration mismatches
  if (!mounted) {
    return <>{children}</>
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
