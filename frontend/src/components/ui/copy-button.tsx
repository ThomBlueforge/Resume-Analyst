"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy } from 'lucide-react'

interface CopyButtonProps {
  textToCopy: string
  onSuccess?: () => void
  className?: string
}

export function CopyButton({ textToCopy, onSuccess, className }: CopyButtonProps) {
  const [hasCopied, setHasCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy)
      setHasCopied(true)

      if (onSuccess) {
        onSuccess()
      }

      setTimeout(() => {
        setHasCopied(false)
      }, 2000)
    } catch (error) {
      console.error("Failed to copy text:", error)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={className}
    >
      {hasCopied ? (
        <>
          <Check className="h-4 w-4 mr-2" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </>
      )}
    </Button>
  )
}
