"use client"

import { useSearchParams } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FolderLock,
  Upload,
  Download,
  Share,
  Eye,
  File,
  ImageIcon,
  FileText,
  Calendar,
  Users,
  LinkIcon,
} from "lucide-react"

// Mock file data
const mockFiles = [
  {
    id: "1",
    name: "Project Proposal.pdf",
    type: "pdf",
    size: "2.4 MB",
    uploadedAt: "2024-01-20",
    downloads: 12,
  },
  {
    id: "2",
    name: "Design Mockups.fig",
    type: "design",
    size: "15.8 MB",
    uploadedAt: "2024-01-19",
    downloads: 8,
  },
  {
    id: "3",
    name: "Budget Spreadsheet.xlsx",
    type: "spreadsheet",
    size: "1.2 MB",
    uploadedAt: "2024-01-18",
    downloads: 5,
  },
]

export default function SafeDetailsPage() {
  const searchParams = useSearchParams()
  const safeName = searchParams.get("name") || "Project Documents"

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader title={safeName} description="Manage files and access controls for this safe" />

      <div className="flex-1 space-y-6 p-6">
        {/* Safe Overview */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Files</CardTitle>
              <File className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockFiles.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Size</CardTitle>
              <FolderLock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">19.4 MB</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">25</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Access Level</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Private</div>
            </CardContent>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Files</h2>
            <p className="text-muted-foreground">Manage and organize your secure files</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <LinkIcon className="h-4 w-4 mr-2" />
              Generate Link
            </Button>
            <Button variant="outline">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Button>
          </div>
        </div>

        {/* Files List */}
        <Card>
          <CardHeader>
            <CardTitle>File Contents</CardTitle>
            <CardDescription>All files in this safe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-secondary rounded-lg">
                      {file.type === "pdf" && <FileText className="h-5 w-5 text-red-500" />}
                      {file.type === "design" && <ImageIcon className="h-5 w-5 text-purple-500" />}
                      {file.type === "spreadsheet" && <File className="h-5 w-5 text-green-500" />}
                    </div>
                    <div>
                      <h3 className="font-medium">{file.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{file.size}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {file.uploadedAt}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {file.downloads} downloads
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card>
          <CardHeader>
            <CardTitle>Access Control</CardTitle>
            <CardDescription>Manage who can access this safe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Visibility</h3>
                  <p className="text-sm text-muted-foreground">Control who can see this safe</p>
                </div>
                <Badge variant="secondary">Private</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Download Permissions</h3>
                  <p className="text-sm text-muted-foreground">Allow file downloads</p>
                </div>
                <Badge variant="default">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Expiration</h3>
                  <p className="text-sm text-muted-foreground">Automatic safe expiration</p>
                </div>
                <Badge variant="outline">Never</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
