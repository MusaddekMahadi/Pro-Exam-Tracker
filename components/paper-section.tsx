"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { SubjectCard } from "./subject-card"
import { AddSubjectDialog } from "./add-subject-dialog"
import type { PaperData } from "@/types/exam-types"
import { FileText, Plus } from "lucide-react"

interface PaperSectionProps {
  title: string
  paperKey: string
  data: PaperData
  onDataChange: (newData: PaperData) => void
}

export function PaperSection({ title, paperKey, data, onDataChange }: PaperSectionProps) {
  const [showAddSubject, setShowAddSubject] = useState(false)

  const handleAddSubject = (subjectName: string) => {
    const newData = { ...data, [subjectName]: [] }
    onDataChange(newData)
    setShowAddSubject(false)
  }

  const handleSubjectChange = (subjectName: string, topics: string[]) => {
    const newData = { ...data, [subjectName]: topics }
    onDataChange(newData)
  }

  const handleDeleteSubject = (subjectName: string) => {
    const newData = { ...data }
    delete newData[subjectName]
    onDataChange(newData)
  }

  return (
    <section className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileText className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">{title}</h2>
          </div>
          <Button
            onClick={() => setShowAddSubject(true)}
            size="sm"
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Subject
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {Object.entries(data).map(([subjectName, topics]) => (
          <SubjectCard
            key={subjectName}
            subjectName={subjectName}
            topics={topics}
            paperKey={paperKey}
            onTopicsChange={(newTopics) => handleSubjectChange(subjectName, newTopics)}
            onDelete={() => handleDeleteSubject(subjectName)}
          />
        ))}
      </div>

      <AddSubjectDialog open={showAddSubject} onOpenChange={setShowAddSubject} onAdd={handleAddSubject} />
    </section>
  )
}
