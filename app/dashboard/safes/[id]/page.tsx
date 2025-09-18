import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  File,
  Download,
  Share,
  Eye,
  Calendar,
  FileText,
  ImageIcon,
  Archive,
  Plus,
  Settings,
  LinkIcon,
} from "lucide-react"

const mockSafe = {
  id: "1",
  name: "Project Documents",
  description: "Important project files and documentation",
  createdAt: "2024-01-15",
  status: "active",
  fileCount: 12,
  size: "245 MB",
  views: 89,
  downloads: 23,
}

const mockFiles = [
  {
    id: "1",
    name: "Project Proposal.pdf",
    type: "pdf",
    size: "2.4 MB",
    uploadedAt: "2024-01-20",
    downloads: 12,
    views: 45,
  },
  {
    id: "2",
    name: "Design Mockups.zip",
    type: "archive",
    size: "15.8 MB",
    uploadedAt: "2024-01-18",
    downloads: 8,
    views: 23,
  },
  {
    id: "3",
    name: "Budget Spreadsheet.xlsx",
    type: "spreadsheet",
    size: "1.2 MB",
    uploadedAt: "2024-01-16",
    downloads: 15,
    views: 67,
  },
  {
    id: "4",
    name: "Team Photo.jpg",
    type: "image",
    size: "3.5 MB",
    uploadedAt: "2024-01-15",
    downloads: 5,
    views: 34,
  },
]

function getFileIcon(type: string) {
  switch (type) {
    case "pdf":
      return <FileText className="h-5 w-5 text-red-500" />
    case "image":
      return <ImageIcon className="h-5 w-5 text-green-500" />
    case "archive":
      return <Archive className="h-5 w-5 text-yellow-500" />
    default:
      return <File className="h-5 w-5 text-blue-500" />
  }
}

export default function SafeDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col">
      <DashboardHeader
        title={mockSafe.name}
        description={`${mockSafe.fileCount} files • ${mockSafe.size} • Created ${mockSafe.createdAt}`}
      />

      <div className="flex-1 space-y-6 p-6">
        {/* Safe Info */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold text-foreground">{mockSafe.name}</h2>
              <Badge variant={mockSafe.status === "active" ? "default" : "secondary"}>{mockSafe.status}</Badge>
            </div>
            <p className="text-muted-foreground mb-4">{mockSafe.description}</p>

            {/* Stats */}
            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <span>{mockSafe.views} views</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4 text-muted-foreground" />
                <span>{mockSafe.downloads} downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Created {mockSafe.createdAt}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Files
            </Button>
            <Button variant="outline">
              <LinkIcon className="h-4 w-4 mr-2" />
              Generate Link
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Files List */}
        <Card>
          <CardHeader>
            <CardTitle>Files</CardTitle>
            <CardDescription>{mockFiles.length} files in this safe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getFileIcon(file.type)}
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{file.size}</span>
                        <span>•</span>
                        <span>Uploaded {file.uploadedAt}</span>
                        <span>•</span>
                        <span>{file.views} views</span>
                        <span>•</span>
                        <span>{file.downloads} downloads</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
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

            {mockFiles.length === 0 && (
              <div className="text-center py-12">
                <File className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No files yet</h3>
                <p className="text-muted-foreground mb-4">Add files to this safe to get started</p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Files
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
