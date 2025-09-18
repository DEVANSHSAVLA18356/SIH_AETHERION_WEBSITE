"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  Clock,
  BookOpen,
  TrendingUp,
  QrCode,
  Wifi,
  Camera,
  CheckCircle,
  XCircle,
  Calendar,
  Target,
  Brain,
  Code,
  Cpu,
  Database,
  Globe,
  Smartphone,
} from "lucide-react"
import { AttendanceChart } from "@/components/attendance-chart"
import { StudentTaskPanel } from "@/components/student-task-panel"
import { RealTimeAttendance } from "@/components/real-time-attendance"

export default function EduDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const subjects = [
    { name: "Data Structures & Algorithms", code: "CS301", icon: Code },
    { name: "Computer Networks", code: "CS302", icon: Globe },
    { name: "Database Management", code: "CS303", icon: Database },
    { name: "Mobile App Development", code: "CS304", icon: Smartphone },
    { name: "Computer Architecture", code: "CS305", icon: Cpu },
    { name: "Machine Learning", code: "CS306", icon: Brain },
  ]

  const todayClasses = [
    { subject: "Data Structures & Algorithms", time: "09:00 AM", room: "Lab 101", attendance: 85, total: 92 },
    { subject: "Computer Networks", time: "11:00 AM", room: "Room 205", attendance: 78, total: 85 },
    { subject: "Database Management", time: "02:00 PM", room: "Lab 102", attendance: 0, total: 88 },
    { subject: "Machine Learning", time: "04:00 PM", room: "Room 301", attendance: 0, total: 90 },
  ]

  const attendanceMethods = [
    { name: "QR Code", icon: QrCode, status: "active", description: "Students scan QR code displayed in classroom" },
    { name: "Wi-Fi Proximity", icon: Wifi, status: "active", description: "Automatic detection via classroom Wi-Fi" },
    { name: "Face Recognition", icon: Camera, status: "inactive", description: "AI-powered facial recognition system" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">EduTrack Pro</h1>
            </div>
            <Badge variant="secondary" className="text-xs">
              Computer Engineering Department
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-xs">
              <Clock className="h-3 w-3 mr-1" />
              Live Session Active
            </Badge>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/diverse-classroom-teacher.png" />
              <AvatarFallback>DR</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("overview")}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button
              variant={activeTab === "attendance" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("attendance")}
            >
              <Users className="h-4 w-4 mr-2" />
              Real-time Attendance
            </Button>
            <Button
              variant={activeTab === "tasks" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("tasks")}
            >
              <Target className="h-4 w-4 mr-2" />
              Student Tasks
            </Button>
            <Button
              variant={activeTab === "schedule" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("schedule")}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Class Schedule
            </Button>
          </nav>

          <div className="p-4 mt-8">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Attendance Methods</h3>
            <div className="space-y-2">
              {attendanceMethods.map((method) => (
                <div key={method.name} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                  <method.icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-xs font-medium">{method.name}</div>
                    <div className="flex items-center gap-1">
                      {method.status === "active" ? (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      ) : (
                        <XCircle className="h-3 w-3 text-red-500" />
                      )}
                      <span className="text-xs text-muted-foreground capitalize">{method.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard Overview</h2>
                <p className="text-muted-foreground">Computer Engineering Department - Today's Summary</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">355</div>
                    <p className="text-xs text-muted-foreground">Across all subjects</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">87.2%</div>
                    <p className="text-xs text-muted-foreground">+2.1% from yesterday</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Classes</CardTitle>
                    <Clock className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2</div>
                    <p className="text-xs text-muted-foreground">2 more scheduled</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Task Completion</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">73%</div>
                    <p className="text-xs text-muted-foreground">Free period tasks</p>
                  </CardContent>
                </Card>
              </div>

              {/* Today's Classes */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Class Schedule</CardTitle>
                  <CardDescription>Computer Engineering Department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayClasses.map((cls, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-sm font-medium text-muted-foreground">{cls.time}</div>
                          <div>
                            <div className="font-medium">{cls.subject}</div>
                            <div className="text-sm text-muted-foreground">{cls.room}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {cls.attendance > 0 ? (
                            <>
                              <div className="text-right">
                                <div className="text-sm font-medium">
                                  {cls.attendance}/{cls.total}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {Math.round((cls.attendance / cls.total) * 100)}% present
                                </div>
                              </div>
                              <Progress value={(cls.attendance / cls.total) * 100} className="w-20" />
                            </>
                          ) : (
                            <Badge variant="outline">Upcoming</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Subjects Grid */}
              <Card>
                <CardHeader>
                  <CardTitle>Computer Engineering Subjects</CardTitle>
                  <CardDescription>Current semester courses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {subjects.map((subject, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <subject.icon className="h-5 w-5 text-primary" />
                          <div>
                            <div className="font-medium text-sm">{subject.name}</div>
                            <div className="text-xs text-muted-foreground">{subject.code}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Attendance Chart */}
              <AttendanceChart />
            </div>
          )}

          {activeTab === "attendance" && <RealTimeAttendance />}
          {activeTab === "tasks" && <StudentTaskPanel />}
          {activeTab === "schedule" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Class Schedule Management</h2>
                <p className="text-muted-foreground">Manage daily schedules and automated attendance tracking</p>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Schedule</CardTitle>
                  <CardDescription>Computer Engineering Department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Schedule management interface would be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
