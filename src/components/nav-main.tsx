"use client";

import { type LucideIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

type NavItem = {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
};

type NavCategory = {
  category: string;
  navs: NavItem[];
};

// The prop type is updated: `items` (for sub-menu) is replaced with `description`.
export function NavMain({ items }: { items: NavCategory[] }) {
  return (
    <SidebarGroup>
      {items.map((item) => (
        <div key={item.category}>
          <SidebarGroupLabel key={item.category}>
            {item.category}
          </SidebarGroupLabel>
          <SidebarMenu>
            {item.navs.map((nav) => (
              <SidebarMenuItem key={nav.title}>
                <SidebarMenuButton asChild tooltip={nav.title}>
                  <Link to={nav.url}>
                    {nav.icon && <nav.icon className="h-5 w-5 flex-shrink-0" />}
                    <div className="flex flex-col items-start">
                      <span>{nav.title}</span>
                      {/* {item.description && (
                    <span className="text-xs text-muted-foreground font-normal">
                      {item.description}
                    </span>
                  )} */}
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>
      ))}
    </SidebarGroup>
  );
}
