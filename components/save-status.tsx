"use client"

import { CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface SaveStatusProps {
  show: boolean
}

export function SaveStatus({ show }: SaveStatusProps) {
  return (
    <div
      className={cn(
        "fixed bottom-4 left-1/2 -translate-x-1/2 bg-emerald-100 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg shadow-lg z-50 transition-all duration-300",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none",
      )}
    >
      <div className="flex items-center space-x-2">
        <CheckCircle className="w-5 h-5" />
        <span className="font-medium">All changes saved successfully!</span>
      </div>
    </div>
  )
}
