"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { QrCode, Wifi, Camera, CheckCircle, Clock, Users, AlertTriangle, RefreshCw } from "lucide-react"

const mockStudents = [
  { id: 1, name: "Arjun Patel", rollNo: "CE001", status: "present", time: "09:02 AM", method: "QR Code" },
  { id: 2, name: "Priya Sharma", rollNo: "CE002", status: "present", time: "09:01 AM", method: "Wi-Fi" },
  { id: 3, name: "Rahul Kumar", rollNo: "CE003", status: "present", time: "09:03 AM", method: "QR Code" },
  { id: 4, name: "Sneha Gupta", rollNo: "CE004", status: "absent", time: "-", method: "-" },
  { id: 5, name: "Vikram Singh", rollNo: "CE005", status: "present", time: "09:05 AM", method: "Face Recognition" },
  { id: 6, name: "Anita Desai", rollNo: "CE006", status: "present", time: "09:04 AM", method: "Wi-Fi" },
  { id: 7, name: "Karan Mehta", rollNo: "CE007", status: "late", time: "09:15 AM", method: "QR Code" },
  { id: 8, name: "Pooja Jain", rollNo: "CE008", status: "present", time: "09:01 AM", method: "Wi-Fi" },
]

export function RealTimeAttendance() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [students, setStudents] = useState(mockStudents)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const presentCount = students.filter((s) => s.status === "present").length
  const lateCount = students.filter((s) => s.status === "late").length
  const absentCount = students.filter((s) => s.status === "absent").length
  const attendancePercentage = Math.round(((presentCount + lateCount) / students.length) * 100)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-500"
      case "late":
        return "bg-yellow-500"
      case "absent":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "QR Code":
        return <QrCode className="h-3 w-3" />
      case "Wi-Fi":
        return <Wifi className="h-3 w-3" />
      case "Face Recognition":
        return <Camera className="h-3 w-3" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Real-time Attendance</h2>
        <p className="text-muted-foreground">Data Structures & Algorithms - CS301 - Lab 101</p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{presentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{lateCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{absentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendancePercentage}%</div>
            <Progress value={attendancePercentage} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Live Attendance Display */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live Attendance Monitor</CardTitle>
              <CardDescription>
                Class started at 09:00 AM • Current time: {currentTime.toLocaleTimeString()}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-green-500 border-green-500">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live
              </Badge>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {students.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(student.status)}`}></div>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`/abstract-geometric-shapes.png?height=32&width=32&query=${student.name}`} />
                    <AvatarFallback>
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-sm">{student.name}</div>
                    <div className="text-xs text-muted-foreground">{student.rollNo}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge
                    variant={
                      student.status === "present" ? "default" : student.status === "late" ? "secondary" : "destructive"
                    }
                    className="capitalize"
                  >
                    {student.status}
                  </Badge>
                  {student.time !== "-" && (
                    <div className="text-right">
                      <div className="text-xs font-medium">{student.time}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        {getMethodIcon(student.method)}
                        {student.method}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
