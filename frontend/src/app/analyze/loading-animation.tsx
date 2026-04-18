"use client"

import { useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"

interface LoadingAnimationProps {
  onComplete: () => void
}

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)

  const loadingSteps = [
    { text: "Parsing document...", duration: 2000 },
    { text: "Extracting content...", duration: 1500 },
    { text: "Analyzing structure...", duration: 1500 },
    { text: "Evaluating skills and experience...", duration: 2000 },
    { text: "Generating comprehensive report...", duration: 3000 },
  ]

  // Increment progress by 1% every 100ms and advance the visible step label accordingly
  useEffect(() => {
    setProgress(0)

    const totalDuration = loadingSteps.reduce((acc, step) => acc + step.duration, 0)

    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        const newProgress = Math.min(100, prevProgress + 1)

        const elapsedTime = (newProgress / 100) * totalDuration

        let timeSum = 0
        for (let i = 0; i < loadingSteps.length; i++) {
          timeSum += loadingSteps[i].duration
          if (elapsedTime <= timeSum) {
            setCurrentStep(i)
            break
          }
        }

        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            onComplete()
          }, 500)
        }

        return newProgress
      })
    }, 100)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center">
      <div className="max-w-md w-full px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Analyzing Your Resume</h2>
          <p className="text-muted-foreground">Please wait while our AI analyzes your document</p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2">
            <span className="text-sm text-muted-foreground">Processing</span>
            <span className="text-sm font-medium">{progress}%</span>
          </div>
        </div>

        <div className="space-y-6">
          {loadingSteps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mr-3
                ${
                  index < currentStep
                    ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400"
                    : index === currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {index < currentStep ? "✓" : index === currentStep ? "●" : index + 1}
              </div>
              <div>
                <p className={`font-medium ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>{step.text}</p>
                {index === currentStep && (
                  <div className="flex mt-1 items-center">
                    <span className="text-xs text-primary animate-pulse">Processing...</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
