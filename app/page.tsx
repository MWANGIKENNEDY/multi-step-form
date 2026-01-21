import { Suspense } from "react"
import { MultiStepForm } from "@/components/multi-step-form"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            URL-Driven Multi-Step Form
          </h1>
          <p className="text-gray-600">
            A form where the current step is controlled by URL search parameters
          </p>
        </div>
        
        <Suspense fallback={<div>Loading...</div>}>
          <MultiStepForm />
        </Suspense>
      </div>
    </div>
  )
}