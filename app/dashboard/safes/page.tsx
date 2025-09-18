import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FolderLock, Plus, Eye, Share, Trash2, Calendar } from "lucide-react"
import Link from "next/link"

const mockSafes = [
  {
    id: "1",
    name: "Project Documents",
    description: "Important project files and documentation",
    createdAt: "2024-01-15",
    status: "active",
    fileCount: 12,
    size: "245 MB",
    views: 89,
    downloads: 23,
  },
  {
    id: "2",
    name: "Marketing Materials",
    description: "Brand assets, presentations, and marketing content",
    createdAt: "2024-01-10",
    status: "active",
    fileCount: 8,
    size: "156 MB",
    views: 156,
    downloads: 45,
  },
  {
    id: "3",
    name: "Client Contracts",
    description: "Legal documents and signed contracts",
    createdAt: "2024-01-05",
    status: "archived",
    fileCount: 5,
    size: "89 MB",
    views: 34,
    downloads: 12,
  },
  {
    id: "4",
    name: "Design Assets",
    description: "UI/UX designs, mockups, and creative files",
    createdAt: "2024-01-20",
    status: "active",
    fileCount: 24,
    size: "512 MB",
    views: 203,
    downloads: 67,
  },
]

export default function SafesPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="My Safes" description="Manage your secure file collections" />

      <div className="flex-1 space-y-6 p-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Your Digital Safes</h2>
            <p className="text-muted-foreground">Organize and secure your files in collections</p>
          </div>
          <Link href="/dashboard/safes/create">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Safe
            </Button>
          </Link>
        </div>

        {/* Safes Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockSafes.map((safe) => (
            <Card key={safe.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FolderLock className="h-5 w-5 text-secondary" />
                    <div>
                      <CardTitle className="text-lg">{safe.name}</CardTitle>
                      <CardDescription className="mt-1">{safe.description}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={safe.status === "active" ? "default" : "secondary"}>{safe.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Files</p>
                      <p className="font-medium">{safe.fileCount}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Size</p>
                      <p className="font-medium">{safe.size}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Views</p>
                      <p className="font-medium">{safe.views}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Downloads</p>
                      <p className="font-medium">{safe.downloads}</p>
                    </div>
                  </div>

                  {/* Created Date */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Created {safe.createdAt}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href={`/dashboard/safes/${safe.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State (if no safes) */}
        {mockSafes.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <FolderLock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No safes yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first digital safe to start organizing your files
              </p>
              <Link href="/dashboard/safes/create">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Safe
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
