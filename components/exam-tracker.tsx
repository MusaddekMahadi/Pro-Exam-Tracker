"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "./header"
import { PaperSection } from "./paper-section"
import { SaveStatus } from "./save-status"
import { useLocalStorage } from "@/hooks/use-local-storage"
import type { ExamData } from "@/types/exam-types"

const initialData: ExamData = {
  "1st Paper": {
    Mathematics: ["ম্যাট্রিক্স ও নির্ণায়ক", "সরলরেখ", "বৃত্ত", "সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত", "অন্তরীকরণ", "যোগজীকরণ"],
    Physics: [
      "ভেক্টর",
      "নিউটনিয়ান বলবিদ্যা",
      "কাজ, ক্ষমতা ও শক্তি",
      "মহাকর্ষ ও অভিকর্ষ",
      "পদার্থের গাঠনিক ধর্ম",
      "পর্যাবৃত্ত গতি",
      "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব",
    ],
    Chemistry: ["গুণগত রসায়ন", "মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন", "রাসায়নিক পরিবর্তন", "কর্মমূখী রসায়ন"],
    Biology: [
      "কোষ ও এর গঠন",
      "কোষ বিভাজন",
      "অণুজীব",
      "নগ্নবীজী ও আবৃতবীজী উদ্ভিদ",
      "টিস্যু ও টিস্যুতন্ত্র",
      "উদ্ভিদ শারীরতত্ত্ব",
      "জীব প্রযুক্তি",
    ],
  },
  "2nd Paper": {
    Mathematics: [
      "জটিল সংখ্যা",
      "বহুপদী ও বহুপদী সমীকরণ",
      "কণিক",
      "বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিসমীকরণ",
      "স্থিতিবিদ্যা",
      "সমতলে বস্তু কণার গতি",
    ],
    Physics: [
      "তাপগতিবিদ্যা",
      "স্থির তড়িৎ",
      "চল তড়িৎ",
      "ভৌত আলোকবিজ্ঞান",
      "আধুনিক পদার্থবিজ্ঞানের সূচনা",
      "পরমাণুর মডেল এবং নিউ. পদার্থবিজ্ঞান",
      "সেমিকন্ডাক্টর ও ইলেক্ট্রনিক্স",
    ],
    Chemistry: ["পরিবেশ রসায়ন", "জৈব রসায়ন", "পরিমাণগত রসায়ন", "তড়িৎ রসায়ন"],
    Biology: [
      "প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস",
      "প্রাণীর পরিচিতি",
      "পরিপাক ও শোষণ",
      "রক্ত ও সঞ্চালন",
      "শ্বসন ও শ্বাসক্রিয়া",
      "চলন ও অঙ্গচালনা",
      "জিনতত্ত্ব ও বিবর্তন",
    ],
  },
}

export function ExamTracker() {
  const [examData, setExamData] = useLocalStorage<ExamData>("examPreparationData", initialData)
  const [showSaveStatus, setShowSaveStatus] = useState(false)

  const handleDataChange = (newData: ExamData) => {
    setExamData(newData)
    setShowSaveStatus(true)
    setTimeout(() => setShowSaveStatus(false), 3000)
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(examData, null, 2)
    const blob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "exam-tracker-data.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        setExamData(importedData)
        setShowSaveStatus(true)
        setTimeout(() => setShowSaveStatus(false), 3000)
      } catch (error) {
        alert("Invalid JSON file. Please select a valid tracker data file.")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="min-h-screen">
      <Header onExport={handleExport} onImport={handleImport} />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <main className="space-y-8">
          <PaperSection
            title="1st Paper"
            paperKey="1st Paper"
            data={examData["1st Paper"]}
            onDataChange={(newPaperData) => handleDataChange({ ...examData, "1st Paper": newPaperData })}
          />

          <PaperSection
            title="2nd Paper"
            paperKey="2nd Paper"
            data={examData["2nd Paper"]}
            onDataChange={(newPaperData) => handleDataChange({ ...examData, "2nd Paper": newPaperData })}
          />
        </main>
      </div>

      <SaveStatus show={showSaveStatus} />
    </div>
  )
}
