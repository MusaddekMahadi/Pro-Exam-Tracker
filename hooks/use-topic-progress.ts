"use client"

import { useEffect, useState } from "react"

export function useTopicProgress() {
  const [, forceUpdate] = useState({})

  // Force re-render when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      forceUpdate({})
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const getTopicProgress = (paperKey: string, subjectName: string, topicName: string) => {
    try {
      const storageKey = `topic-${paperKey}-${subjectName}-${topicName}`
      const data = localStorage.getItem(storageKey)
      if (!data) return 0

      const topicData = JSON.parse(data)
      const completedTasks = [topicData.class, topicData.slide, topicData.qb, topicData.R1, topicData.R2].filter(
        Boolean,
      ).length

      return (completedTasks / 5) * 100
    } catch {
      return 0
    }
  }

  const getSubjectProgress = (paperKey: string, subjectName: string, topics: string[]) => {
    if (topics.length === 0) return 0

    const totalProgress = topics.reduce((sum, topic) => {
      return sum + getTopicProgress(paperKey, subjectName, topic)
    }, 0)

    return totalProgress / topics.length
  }

  return { getTopicProgress, getSubjectProgress }
}
