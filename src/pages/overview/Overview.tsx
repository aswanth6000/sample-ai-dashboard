import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, PhoneCall, Clock, CheckCircle2, Activity, Phone, Globe, MessageCircle, Search } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { kpis, callsByDay, channels, sentiments, recentCalls } from "@/data/data";
import { secondsToMMSS } from "@/utils/helpers";
import { KpiCard } from "./components/KpiCard";
import { StatusPill } from "@/components/StatusPill";
import { SentimentPill } from "./components/SentimentPill";



// Colors for charts (kept neutral; Tailwind handles theme). Recharts requires explicit cell fill; we keep them simple.
const chartPalette = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]; // blue, green, amber, red, violet


export default function Overview() {
  return (
    <div className="min-h-screen w-full  p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Call Analytics</h1>
          <p className="text-sm text-muted-foreground">Voice AI usage across Web · WhatsApp · Phone</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {/* Filters */}
          <Select defaultValue="7d">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="custom">Custom…</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All channels</SelectItem>
              <SelectItem value="web">Web</SelectItem>
              <SelectItem value="wa">WhatsApp</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
            </SelectContent>
          </Select>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input className="pl-8 w-[200px]" placeholder="Search user / call id" />
          </div>
          <Button variant="secondary" className="gap-2">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Calls"
          value={kpis.totalCalls.toLocaleString()}
          icon={<PhoneCall className="h-5 w-5 text-blue-600" />}
          foot="vs last week +12%"
        />
        <KpiCard
          title="Avg Duration"
          value={secondsToMMSS(kpis.avgDurationSec)}
          icon={<Clock className="h-5 w-5 text-emerald-600" />}
          foot="target ≤ 03:30"
        />
        <KpiCard
          title="Completion Rate"
          value={`${Math.round(kpis.completionRate * 100)}%`}
          icon={<CheckCircle2 className="h-5 w-5 text-violet-600" />}
          foot="drop-offs −3%"
        />
        <KpiCard
          title="Active Channels"
          value={kpis.activeChannels}
          icon={<Activity className="h-5 w-5 text-amber-600" />}
          foot={
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="gap-1"><Globe className="h-3 w-3" />Web</Badge>
              <Badge variant="secondary" className="gap-1"><MessageCircle className="h-3 w-3" />WA</Badge>
              <Badge variant="secondary" className="gap-1"><Phone className="h-3 w-3" />Phone</Badge>
            </div>
          }
        />
      </div>

      {/* Charts */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Calls by Day</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callsByDay} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="calls" stroke={chartPalette[0]} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Channel Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={channels} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80} paddingAngle={4}>
                  {channels.map((_, i) => (
                    <Cell key={i} fill={chartPalette[i % chartPalette.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Insights + Table */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Sentiment</CardTitle>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentiments} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value">
                  {sentiments.map((_, i) => (
                    <Cell key={i} fill={chartPalette[i % chartPalette.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Calls</CardTitle>
              <Tabs defaultValue="all">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="issues">Issues</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Call ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sentiment</TableHead>
                    <TableHead>Lang</TableHead>
                    <TableHead className="text-right">Transcript</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCalls.map((c) => (
                    <TableRow key={c.id} className="hover:bg-muted/40">
                      <TableCell className="font-medium">{c.id}</TableCell>
                      <TableCell>{c.user}</TableCell>
                      <TableCell>{c.timestamp}</TableCell>
                      <TableCell>{c.duration}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{c.channel}</Badge>
                      </TableCell>
                      <TableCell>
                        <StatusPill status={c.status} />
                      </TableCell>
                      <TableCell>
                        <SentimentPill sentiment={c.sentiment} />
                      </TableCell>
                      <TableCell>{c.language}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}


