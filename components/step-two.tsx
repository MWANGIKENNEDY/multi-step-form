"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"

interface StepTwoProps {
  companyName: string
  leadStatus: string
  onCompanyNameChange: (value: string) => void
  onLeadStatusChange: (value: string) => void
}

export function StepTwo({ 
  companyName, 
  leadStatus, 
  onCompanyNameChange, 
  onLeadStatusChange 
}: StepTwoProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="companyName">Company Name *</Label>
        <Input
          id="companyName"
          type="text"
          placeholder="Enter company name"
          value={companyName}
          onChange={(e) => onCompanyNameChange(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="leadStatus">Lead Status *</Label>
        <Select
          id="leadStatus"
          value={leadStatus}
          onChange={(e) => onLeadStatusChange(e.target.value)}
        >
          <option value="">Select status</option>
          <option value="Contacted">Contacted</option>
          <option value="Onboarded">Onboarded</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Failed">Failed</option>
        </Select>
      </div>
    </div>
  )
}