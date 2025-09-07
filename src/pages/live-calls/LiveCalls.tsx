import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Radio, PhoneCall, MessageCircle,  } from "lucide-react";
import { liveCalls } from "@/data/data";
import { StatusPill } from "@/components/StatusPill";



export default function LiveMonitorPage() {
  return (
    <div className="min-h-screen w-full p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Live Call Monitor</h1>
          <p className="text-sm text-muted-foreground">Watch AI agents handling calls in real time</p>
        </div>
        <Button variant="secondary" className="gap-2">
          <Radio className="h-4 w-4 animate-pulse text-red-500" /> Live Mode
        </Button>
      </div>

      {/* Live Calls Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {liveCalls.map((c) => (
          <Card key={c.id} className="relative overflow-hidden">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                {c.id}
                <StatusPill status={c.status} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><span className="font-medium">Agent:</span> {c.agent}</p>
              <p><span className="font-medium">User:</span> {c.user}</p>
              <p><span className="font-medium">Channel:</span> {c.channel}</p>
              <p><span className="font-medium">Duration:</span> {c.duration}</p>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="gap-1">
                  <PhoneCall className="h-3 w-3" /> Listen
                </Button>
                <Button size="sm" variant="outline" className="gap-1">
                  <MessageCircle className="h-3 w-3" /> Transcript
                </Button>
              </div>
            </CardContent>
            {/* Live Indicator */}
            {c.status === "Ongoing" && (
              <span className="absolute right-2 top-2 flex h-2 w-2 animate-ping rounded-full bg-red-500"></span>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

