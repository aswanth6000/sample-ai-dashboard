import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, BarChart, Bar } from "recharts";
import { aiAgents, callTrends } from "@/data/data";



export default function AIAgentsPage() {
  return (
    <div className="min-h-screen w-full to-white p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">AI Agent Performance</h1>
          <p className="text-sm text-muted-foreground">Monitor productivity and efficiency of AI-powered agents</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select defaultValue="7d">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary" className="gap-2">
            <Download className="h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Calls Handled Per Day</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={callTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="calls" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Agent Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={aiAgents}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="agent" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completion" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* AI Agent Cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {aiAgents.map((a) => (
          <Card key={a.agent}>
            <CardHeader>
              <CardTitle className="text-base">{a.agent}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>Calls Handled: <span className="font-medium">{a.calls}</span></p>
              <p>Avg Response: <span className="font-medium">{a.avgResponse}s</span></p>
              <p>Completion Rate: <span className="font-medium">{a.completion}%</span></p>
              <p>Satisfaction: <span className="font-medium">{a.satisfaction} ⭐</span></p>
              <p>Error Rate: <span className="font-medium">{a.errors}%</span></p>
            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}
