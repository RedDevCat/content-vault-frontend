"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CreateSafeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateSafeModal({ open, onOpenChange }: CreateSafeModalProps) {
  const [safeName, setSafeName] = useState("")
  const router = useRouter()

  const handleCreate = () => {
    if (safeName.trim()) {
      // Close modal
      onOpenChange(false)
      // Navigate to safe details with the name as a URL parameter
      const encodedName = encodeURIComponent(safeName.trim())
      router.push(`/mysafes/123?name=${encodedName}`)
      // Reset form
      setSafeName("")
    }
  }

  const handleCancel = () => {
    onOpenChange(false)
    setSafeName("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Safe</DialogTitle>
          <DialogDescription>Enter a name for your new secure file collection.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="safe-name">Safe Name</Label>
            <Input
              id="safe-name"
              placeholder="Enter safe name…"
              value={safeName}
              onChange={(e) => setSafeName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && safeName.trim()) {
                  handleCreate()
                }
              }}
              autoFocus
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!safeName.trim()}>
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
