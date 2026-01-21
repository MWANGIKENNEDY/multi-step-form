"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProgressIndicator } from "./progress-indicator"
import { StepOne } from "./step-one"
import { StepTwo } from "./step-two"
import { StepThree } from "./step-three"

export function MultiStepForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // Get current step from URL, default to 1
  const stepParam = Number(searchParams.get("step"))
  const step = stepParam >= 1 && stepParam <= 3 ? stepParam : 1

  // Form state
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [leadStatus, setLeadStatus] = useState("")
  
  // Track completed steps
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  // Validation functions
  const isStep1Valid = () => fullName.trim() !== "" && email.trim() !== ""
  const isStep2Valid = () => companyName.trim() !== "" && leadStatus !== ""

  // Update completed steps when form data changes
  useEffect(() => {
    const newCompletedSteps: number[] = []
    
    if (isStep1Valid()) {
      newCompletedSteps.push(1)
    }
    
    if (isStep2Valid()) {
      newCompletedSteps.push(2)
    }
    
    setCompletedSteps(newCompletedSteps)
  }, [fullName, email, companyName, leadStatus])

  const handleNext = () => {
    if (step < 3) {
      router.push(`?step=${step + 1}`)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      router.push(`?step=${step - 1}`)
    }
  }

  const handleSubmit = () => {
    console.log("Form submitted:", {
      fullName,
      email,
      companyName,
      leadStatus
    })
    alert("Form submitted! Check console for details.")
  }

  const getStepTitle = () => {
    switch (step) {
      case 1: return "Personal Information"
      case 2: return "Lead Information"
      case 3: return "Review & Submit"
      default: return "Step"
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1: return isStep1Valid()
      case 2: return isStep2Valid()
      case 3: return true
      default: return false
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <ProgressIndicator currentStep={step} completedSteps={completedSteps} />
      
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            {getStepTitle()} ({step}/3)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <StepOne
                  fullName={fullName}
                  email={email}
                  onFullNameChange={setFullName}
                  onEmailChange={setEmail}
                />
              )}
              {step === 2 && (
                <StepTwo
                  companyName={companyName}
                  leadStatus={leadStatus}
                  onCompanyNameChange={setCompanyName}
                  onLeadStatusChange={setLeadStatus}
                />
              )}
              {step === 3 && (
                <StepThree
                  fullName={fullName}
                  email={email}
                  companyName={companyName}
                  leadStatus={leadStatus}
                />
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </Button>
            
            {step < 3 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!canProceed()}
              >
                Submit
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}