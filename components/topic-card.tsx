"use client"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Trash2, Target, TrendingUp } from "lucide-react"
import { useLocalStorage } from "@/hooks/use-local-storage"

interface TopicData {
  class: boolean
  slide: boolean
  qb: boolean
  R1: boolean
  R2: boolean
  exam: string
  improvement: string
}

interface TopicCardProps {
  topicName: string
  paperKey: string
  subjectName: string
  onDelete: () => void
}

export function TopicCard({ topicName, paperKey, subjectName, onDelete }: TopicCardProps) {
  const storageKey = `topic-${paperKey}-${subjectName}-${topicName}`
  const [topicData, setTopicData] = useLocalStorage<TopicData>(storageKey, {
    class: false,
    slide: false,
    qb: false,
    R1: false,
    R2: false,
    exam: "",
    improvement: "",
  })

  const completedTasks = Object.values(topicData).slice(0, 5).filter(Boolean).length
  const progress = (completedTasks / 5) * 100

  const handleCheckboxChange = (field: keyof TopicData, checked: boolean) => {
    setTopicData((prev) => ({ ...prev, [field]: checked }))
  }

  const handleInputChange = (field: keyof TopicData, value: string) => {
    setTopicData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-gray-200 hover:border-emerald-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <h4 className="font-medium text-sm text-gray-800 leading-tight line-clamp-2">{topicName}</h4>
          <Button
            onClick={onDelete}
            size="sm"
            variant="ghost"
            className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="space-y-2">
          {[
            { key: "class" as const, label: "Class" },
            { key: "slide" as const, label: "Slide" },
            { key: "qb" as const, label: "Q.B" },
            { key: "R1" as const, label: "R1" },
            { key: "R2" as const, label: "R2" },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center space-x-2">
              <Checkbox
                id={`${storageKey}-${key}`}
                checked={topicData[key]}
                onCheckedChange={(checked) => handleCheckboxChange(key, checked as boolean)}
                className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
              />
              <Label htmlFor={`${storageKey}-${key}`} className="text-sm text-gray-600 cursor-pointer">
                {label}
              </Label>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <Target className="w-3 h-3 text-gray-400" />
            <Input
              type="number"
              placeholder="Exam Score"
              value={topicData.exam}
              onChange={(e) => handleInputChange("exam", e.target.value)}
              className="text-xs h-7"
            />
          </div>

          <div className="flex items-center space-x-2">
            <TrendingUp className="w-3 h-3 text-gray-400" />
            <Input
              type="number"
              placeholder="Target Score"
              value={topicData.improvement}
              onChange={(e) => handleInputChange("improvement", e.target.value)}
              className="text-xs h-7"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
