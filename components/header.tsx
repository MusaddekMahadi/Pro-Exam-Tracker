"use client"

import type React from "react"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { FileUp, Download, FileText } from "lucide-react"

interface HeaderProps {
  onExport: () => void
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export function Header({ onExport, onImport }: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handlePrintPDF = () => {
    window.print()
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg border-b border-emerald-100">
      <div className="container mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
                Pro Exam Tracker
              </h1>
              <p className="text-sm text-gray-600">Professional Study Progress Monitor</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <input ref={fileInputRef} type="file" accept=".json" onChange={onImport} className="hidden" />

            <Button
              variant="outline"
              size="sm"
              onClick={handleImportClick}
              className="border-gray-300 hover:border-emerald-400 hover:bg-emerald-50 bg-transparent"
            >
              <FileUp className="w-4 h-4 mr-2" />
              Import
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              className="border-gray-300 hover:border-emerald-400 hover:bg-emerald-50 bg-transparent"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>

            <Button
              size="sm"
              onClick={handlePrintPDF}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
            >
              <FileText className="w-4 h-4 mr-2" />
              Print PDF
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
