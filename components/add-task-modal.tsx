"use client"

import type React from "react"
import { Textarea } from "@/components/ui/textarea"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

interface AddTaskModalProps {
  onTaskAdded: () => void
}

export function AddTaskModal({ onTaskAdded }: AddTaskModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    retailer: "",
    day: "",
    link: "",
    username: "",
    password: "",
    loadType: "Direct load" as "Direct load" | "Indirect load",
    fileCount: 9,
    formats: {
      xlsx: 3,
      csv: 4,
      txt: 1,
      mail: 1,
    },
    ktRecordingLink: "",
    documentationLink: "",
    instructions: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          files: [],
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create task")
      }

      toast({
        title: "Task created",
        description: "New task has been added successfully",
      })

      // Reset form
      setFormData({
        retailer: "",
        day: "",
        link: "",
        username: "",
        password: "",
        loadType: "Direct load",
        fileCount: 9,
        formats: { xlsx: 3, csv: 4, txt: 1, mail: 1 },
        ktRecordingLink: "",
        documentationLink: "",
        instructions: "",
      })

      setIsOpen(false)
      onTaskAdded()
    } catch (error) {
      toast({
        title: "Creation failed",
        description: "Unable to create task",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] w-[60vw] max-h-[90vh] overflow-y-auto p-6 rounded-lg bg-blue-200">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>Add New Task</DialogTitle>
        
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="retailer" className="mb-1.5">Retailer Name</Label>
                  <Input
                    id="retailer"
                    value={formData.retailer}
                    onChange={(e) => setFormData({ ...formData, retailer: e.target.value })}
                    placeholder="e.g., Retailer-A"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="day" className="mb-1.5">Schedule</Label>
                  <Select value={formData.day} onValueChange={(value) => setFormData({ ...formData, day: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select schedule" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mon - Fri">Mon - Fri</SelectItem>
                      <SelectItem value="Mon - Sun">Mon - Sun</SelectItem>
                      <SelectItem value="Monday">Monday</SelectItem>
                      <SelectItem value="Tuesday">Tuesday</SelectItem>
                      <SelectItem value="Wednesday">Wednesday</SelectItem>
                      <SelectItem value="Thursday">Thursday</SelectItem>
                      <SelectItem value="Friday">Friday</SelectItem>
                      <SelectItem value="Saturday">Saturday</SelectItem>
                      <SelectItem value="Sunday">Sunday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="loadType" className="mb-1.5">Load Type</Label>
                <Select
                  value={formData.loadType}
                  onValueChange={(value: "Direct load" | "Indirect load") =>
                    setFormData({ ...formData, loadType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Direct load">Direct load</SelectItem>
                    <SelectItem value="Indirect load">Indirect load</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Login Credentials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="link" className="mb-1.5">Website Link</Label>
                <Input
                  id="link"
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="https://example.com"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="username" className="mb-1.5">Username</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="mb-1.5">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Additional Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="ktRecordingLink" className="mb-1.5">KT Recording Link</Label>
                <Input
                  id="ktRecordingLink"
                  type="url"
                  value={formData.ktRecordingLink}
                  onChange={(e) => setFormData({ ...formData, ktRecordingLink: e.target.value })}
                  placeholder="https://example.com/recording"
                />
              </div>
              <div>
                <Label htmlFor="documentationLink" className="mb-1.5">Documentation Link</Label>
                <Input
                  id="documentationLink"
                  type="url"
                  value={formData.documentationLink}
                  onChange={(e) => setFormData({ ...formData, documentationLink: e.target.value })}
                  placeholder="https://example.com/docs"
                />
              </div>
              <div>
                <Label htmlFor="instructions" className="mb-1.5">Task Instructions</Label>
                <Textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  placeholder="Add specific instructions for this task..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
