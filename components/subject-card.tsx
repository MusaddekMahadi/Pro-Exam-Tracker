"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TopicCard } from "./topic-card"
import { AddTopicDialog } from "./add-topic-dialog"
import { Plus, Trash2, BookOpen } from "lucide-react"
import { useTopicProgress } from "@/hooks/use-topic-progress"

interface SubjectCardProps {
  subjectName: string
  topics: string[]
  paperKey: string
  onTopicsChange: (topics: string[]) => void
  onDelete: () => void
}

export function SubjectCard({ subjectName, topics, paperKey, onTopicsChange, onDelete }: SubjectCardProps) {
  const [showAddTopic, setShowAddTopic] = useState(false)
  const { getSubjectProgress } = useTopicProgress()

  const progress = getSubjectProgress(paperKey, subjectName, topics)

  const handleAddTopic = (topicName: string) => {
    const newTopics = [...topics, topicName]
    onTopicsChange(newTopics)
    setShowAddTopic(false)
  }

  const handleDeleteTopic = (topicIndex: number) => {
    const newTopics = topics.filter((_, index) => index !== topicIndex)
    onTopicsChange(newTopics)
  }

  return (
    <div className="border-b border-gray-100 pb-8 last:border-b-0">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">{subjectName}</h3>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-700">{Math.round(progress)}% Complete</div>
              <div className="text-xs text-gray-500">{topics.length} topics</div>
            </div>
            <div className="w-24">
              <Progress value={progress} className="h-2" />
            </div>
          </div>

          <Button
            onClick={() => setShowAddTopic(true)}
            size="sm"
            variant="outline"
            className="border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50"
          >
            <Plus className="w-4 h-4" />
          </Button>

          <Button
            onClick={onDelete}
            size="sm"
            variant="outline"
            className="border-red-200 hover:border-red-400 hover:bg-red-50 text-red-600 bg-transparent"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {topics.map((topic, index) => (
          <TopicCard
            key={`${paperKey}-${subjectName}-${topic}-${index}`}
            topicName={topic}
            paperKey={paperKey}
            subjectName={subjectName}
            onDelete={() => handleDeleteTopic(index)}
          />
        ))}
      </div>

      <AddTopicDialog
        open={showAddTopic}
        onOpenChange={setShowAddTopic}
        onAdd={handleAddTopic}
        subjectName={subjectName}
      />
    </div>
  )
}
