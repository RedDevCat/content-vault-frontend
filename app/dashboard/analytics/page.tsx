import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { TrendingUp, TrendingDown, Eye, Download, Share, Users } from "lucide-react"

const downloadData = [
  { month: "Jan", downloads: 45 },
  { month: "Feb", downloads: 52 },
  { month: "Mar", downloads: 48 },
  { month: "Apr", downloads: 61 },
  { month: "May", downloads: 55 },
  { month: "Jun", downloads: 67 },
]

const viewsData = [
  { month: "Jan", views: 234 },
  { month: "Feb", views: 267 },
  { month: "Mar", views: 298 },
  { month: "Apr", views: 321 },
  { month: "May", views: 289 },
  { month: "Jun", views: 356 },
]

const fileTypeData = [
  { name: "PDF", value: 35, color: "#ef4444" },
  { name: "Images", value: 25, color: "#22c55e" },
  { name: "Documents", value: 20, color: "#3b82f6" },
  { name: "Archives", value: 15, color: "#f59e0b" },
  { name: "Other", value: 5, color: "#8b5cf6" },
]

const chartConfig = {
  downloads: {
    label: "Downloads",
    color: "hsl(var(--chart-1))",
  },
  views: {
    label: "Views",
    color: "hsl(var(--chart-2))",
  },
  value: {
    label: "Value",
    color: "hsl(var(--chart-3))",
  },
}

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Analytics" description="Track your file sharing performance and engagement" />

      <div className="flex-1 space-y-6 p-6">
        {/* Overview Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,765</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.5% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloads</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">328</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-3 w-3 mr-1" />
                +8.2% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shares</CardTitle>
              <Share className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <div className="flex items-center text-xs text-red-600">
                <TrendingDown className="h-3 w-3 mr-1" />
                -2.1% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-3 w-3 mr-1" />
                +18.7% from last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Downloads Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Downloads Over Time</CardTitle>
              <CardDescription>Monthly download statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={downloadData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    {/* Using native Recharts Tooltip instead of ChartTooltipContent for bar chart */}
                    <Tooltip />
                    <Bar dataKey="downloads" fill="var(--color-downloads)" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Views Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Views Trend</CardTitle>
              <CardDescription>File view activity over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={viewsData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    {/* Using native Recharts Tooltip instead of ChartTooltipContent for line chart */}
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="views"
                      stroke="var(--color-views)"
                      strokeWidth={2}
                      dot={{ fill: "var(--color-views)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* File Types and Top Files */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* File Types Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>File Types</CardTitle>
              <CardDescription>Distribution of file types in your safes</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <div className="flex items-center justify-center mb-4">
                  <ResponsiveContainer width="100%" height={100}>
                    <PieChart>
                      <Pie
                        data={fileTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={50}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {fileTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, name) => [`${value}%`, name]}
                        labelFormatter={(label) => `${label}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </ChartContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {fileTypeData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>
                      {item.name}: {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Files */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Files</CardTitle>
              <CardDescription>Most viewed and downloaded files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Project Proposal.pdf", views: 156, downloads: 45 },
                  { name: "Marketing Deck.pptx", views: 134, downloads: 38 },
                  { name: "Product Demo.mp4", views: 98, downloads: 29 },
                  { name: "User Guide.pdf", views: 87, downloads: 24 },
                  { name: "Brand Assets.zip", views: 76, downloads: 19 },
                ].map((file, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.views} views • {file.downloads} downloads
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">#{index + 1}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
