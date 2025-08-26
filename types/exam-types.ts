export interface TopicData {
  class: boolean
  slide: boolean
  qb: boolean
  R1: boolean
  R2: boolean
  exam: string
  improvement: string
}

export interface PaperData {
  [subjectName: string]: string[]
}

export interface ExamData {
  "1st Paper": PaperData
  "2nd Paper": PaperData
}

export interface StoredTopicData {
  name: string
  data: TopicData
}

export interface StoredSubjectData {
  [topicName: string]: StoredTopicData
}

export interface StoredExamData {
  [paperName: string]: {
    [subjectName: string]: StoredTopicData[]
  }
}
