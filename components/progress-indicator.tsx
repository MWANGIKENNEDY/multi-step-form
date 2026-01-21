"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProgressIndicatorProps {
  currentStep: number
  completedSteps: number[]
}

export function ProgressIndicator({ currentStep, completedSteps }: ProgressIndicatorProps) {
  const steps = [
    { number: 1, title: "Personal Info" },
    { number: 2, title: "Lead Info" },
    { number: 3, title: "Review & Submit" }
  ]

  const isStepCompleted = (stepNumber: number) => completedSteps.includes(stepNumber)
  const isStepCurrent = (stepNumber: number) => stepNumber === currentStep

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300",
                  {
                    "bg-green-500 border-green-500 text-white shadow-lg": isStepCompleted(step.number),
                    "bg-blue-500 border-blue-500 text-white shadow-md": isStepCurrent(step.number) && !isStepCompleted(step.number),
                    "bg-white border-gray-300 text-gray-500": !isStepCurrent(step.number) && !isStepCompleted(step.number)
                  }
                )}
              >
                {isStepCompleted(step.number) ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{step.number}</span>
                )}
              </div>
              <span
                className={cn(
                  "mt-2 text-xs font-medium text-center max-w-24 leading-tight",
                  {
                    "text-green-600": isStepCompleted(step.number),
                    "text-blue-600": isStepCurrent(step.number) && !isStepCompleted(step.number),
                    "text-gray-500": !isStepCurrent(step.number) && !isStepCompleted(step.number)
                  }
                )}
              >
                {step.title}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "h-0.5 w-12 sm:w-16 mx-2 sm:mx-4 transition-all duration-300",
                  {
                    "bg-green-500": isStepCompleted(step.number),
                    "bg-gray-300": !isStepCompleted(step.number)
                  }
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}