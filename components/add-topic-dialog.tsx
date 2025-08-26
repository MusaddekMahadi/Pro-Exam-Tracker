"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AddTopicDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (topicName: string) => void
  subjectName: string
}

export function AddTopicDialog({ open, onOpenChange, onAdd, subjectName }: AddTopicDialogProps) {
  const [topicName, setTopicName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (topicName.trim()) {
      onAdd(topicName.trim())
      setTopicName("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Topic to {subjectName}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic-name">Topic Name</Label>
            <Input
              id="topic-name"
              value={topicName}
              onChange={(e) => setTopicName(e.target.value)}
              placeholder="Enter topic name..."
              autoFocus
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!topicName.trim()}>
              Add Topic
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
