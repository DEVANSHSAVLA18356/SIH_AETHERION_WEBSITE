"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Target, Clock, Brain, CheckCircle, TrendingUp } from "lucide-react"

const studentTasks = [
  {
    student: "Arjun Patel",
    rollNo: "CE001",
    currentTask: "Complete Binary Tree Implementation",
    subject: "Data Structures",
    progress: 75,
    timeSpent: "45 min",
    difficulty: "Medium",
    dueTime: "11:00 AM",
  },
  {
    student: "Priya Sharma",
    rollNo: "CE002",
    currentTask: "Network Protocol Analysis",
    subject: "Computer Networks",
    progress: 60,
    timeSpent: "30 min",
    difficulty: "Hard",
    dueTime: "10:30 AM",
  },
  {
    student: "Rahul Kumar",
    rollNo: "CE003",
    currentTask: "Database Normalization Exercise",
    subject: "Database Management",
    progress: 90,
    timeSpent: "25 min",
    difficulty: "Easy",
    dueTime: "10:45 AM",
  },
  {
    student: "Sneha Gupta",
    rollNo: "CE004",
    currentTask: "Machine Learning Model Training",
    subject: "Machine Learning",
    progress: 40,
    timeSpent: "60 min",
    difficulty: "Hard",
    dueTime: "11:15 AM",
  },
]

const suggestedTasks = [
  {
    title: "Algorithm Complexity Analysis",
    subject: "Data Structures",
    difficulty: "Medium",
    estimatedTime: "30 min",
    skills: ["Problem Solving", "Mathematical Analysis"],
  },
  {
    title: "REST API Design Patterns",
    subject: "Software Engineering",
    difficulty: "Easy",
    estimatedTime: "20 min",
    skills: ["API Design", "System Architecture"],
  },
  {
    title: "Neural Network Fundamentals",
    subject: "Machine Learning",
    difficulty: "Hard",
    estimatedTime: "45 min",
    skills: ["Deep Learning", "Mathematics"],
  },
]

export function StudentTaskPanel() {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-500 bg-green-500/10"
      case "Medium":
        return "text-yellow-500 bg-yellow-500/10"
      case "Hard":
        return "text-red-500 bg-red-500/10"
      default:
        return "text-gray-500 bg-gray-500/10"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Student Task Management</h2>
        <p className="text-muted-foreground">Personalized learning activities during free periods</p>
      </div>

      {/* Task Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">Across all students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">73%</div>
            <p className="text-xs text-muted-foreground">+5% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Time Spent</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38 min</div>
            <p className="text-xs text-muted-foreground">Per free period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skill Growth</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12%</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Current Student Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Current Free Period Activities</CardTitle>
          <CardDescription>Students working on personalized tasks during break time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {studentTasks.map((task, index) => (
              <div key={index} className="p-4 rounded-lg border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`/abstract-geometric-shapes.png?height=40&width=40&query=${task.student}`} />
                      <AvatarFallback>
                        {task.student
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{task.student}</div>
                      <div className="text-sm text-muted-foreground">{task.rollNo}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      Due {task.dueTime}
                    </Badge>
                    <Badge className={`text-xs ${getDifficultyColor(task.difficulty)}`}>{task.difficulty}</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{task.currentTask}</div>
                      <div className="text-xs text-muted-foreground">
                        {task.subject} • Time spent: {task.timeSpent}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{task.progress}%</div>
                    </div>
                  </div>
                  <Progress value={task.progress} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Suggested Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Suggested Tasks</CardTitle>
          <CardDescription>Personalized recommendations based on student interests and career goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestedTasks.map((task, index) => (
              <div key={index} className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    <Badge className={`text-xs ${getDifficultyColor(task.difficulty)}`}>{task.difficulty}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{task.estimatedTime}</div>
                </div>

                <div className="space-y-2">
                  <div className="font-medium text-sm">{task.title}</div>
                  <div className="text-xs text-muted-foreground">{task.subject}</div>
                  <div className="flex flex-wrap gap-1">
                    {task.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button size="sm" className="w-full mt-3">
                  Assign Task
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
