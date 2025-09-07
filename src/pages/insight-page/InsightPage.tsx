import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import { feedbackList } from "@/data/data";
import { IntentItem } from "./components/IntentItem";
import { IssueItem } from "./components/IssueItem";



export default function InsightsPage() {
  return (
    <div className="min-h-screen w-full  p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Insights & Feedback</h1>
          <p className="text-sm text-muted-foreground">Understand user experience, issues, and intents</p>
        </div>
        <Button className="gap-2">
          <PlusCircle className="h-4 w-4" /> Add Note
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="feedback">
        <TabsList>
          <TabsTrigger value="feedback">User Feedback</TabsTrigger>
          <TabsTrigger value="intents">Common Intents</TabsTrigger>
          <TabsTrigger value="issues">Drop-off Issues</TabsTrigger>
        </TabsList>

        {/* Feedback Section */}
        <TabsContent value="feedback" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {feedbackList.map((f) => (
              <Card key={f.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    {f.user}
                    <Badge variant="secondary">⭐ {f.rating}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">Call ID: {f.callId}</p>
                  <p className="text-sm">{f.feedback}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{f.timestamp}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Intents Section */}
        <TabsContent value="intents" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top Detected Intents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <IntentItem label="Request Help" count={42} />
              <IntentItem label="Billing Query" count={28} />
              <IntentItem label="Technical Issue" count={19} />
              <IntentItem label="Product Feedback" count={15} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Issues Section */}
        <TabsContent value="issues" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Common Drop-off Reasons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <IssueItem label="No agent response" count={14} />
              <IssueItem label="Poor network" count={9} />
              <IssueItem label="User confusion" count={6} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>


    </div>
  );
}


