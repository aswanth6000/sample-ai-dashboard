"use client"

import * as React from "react"
import {
  Bot,
  ChartPie,
  ChartSpline,
  Headset,
  Radio,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import {
  Sidebar,
  SidebarContent,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "samora ai",
    email: "admin@samora.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      category: "Analytics",
      navs: [
        {
          title: "Overview",
          url: "/",
          icon: ChartSpline ,
          isActive: true,
          description: "High-level metrics & quick insights",
          category: "AnalyticsOverview",
        },
        {
          title: "Call Details",
          url: "/call-details",
          icon: Headset ,
          isActive: true,
          description: "High-level metrics & quick insights",
          category: "Analytics Call Details",
        },
        {
          title: "Analytics & Insights",
          url: "/insights",
          icon: ChartPie ,
          isActive: true,
          description: "High-level metrics & quick insights",
          category: "Analytics Analytics & Insights",
        },
        {
          title: "Agents Summary",
          url: "/agents",
          icon: Bot ,
          isActive: true,
          description: "Agents Summary, insights",
          category: "Analytics Agents Summary",
        },
        {
          title: "Live Calls Summary",
          url: "/live-calls",
          icon: Radio  ,
          isActive: true,
          description: "Agents Summary, insights",
          category: "Analytics Live Calls Summary",
        },

      ],
    }
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
