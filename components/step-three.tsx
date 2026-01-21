"use client"

interface StepThreeProps {
  fullName: string
  email: string
  companyName: string
  leadStatus: string
}

export function StepThree({ fullName, email, companyName, leadStatus }: StepThreeProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Review Your Information</h3>
      <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
        <div>
          <span className="font-medium">Full Name:</span> {fullName}
        </div>
        <div>
          <span className="font-medium">Email:</span> {email}
        </div>
        <div>
          <span className="font-medium">Company Name:</span> {companyName}
        </div>
        <div>
          <span className="font-medium">Lead Status:</span> {leadStatus}
        </div>
      </div>
    </div>
  )
}