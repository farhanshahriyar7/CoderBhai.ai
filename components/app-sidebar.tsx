"use client"

import { Bot, Code2, History, MessageSquare, Plus, Settings, Sparkles, Trash2, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "./theme-toggle"

// Sample data for chat history
const chatHistory = [
  {
    id: "1",
    title: "Binary Search Algorithm",
    timestamp: "2 hours ago",
    preview: "How do I implement a binary search...",
  },
  {
    id: "2",
    title: "React Todo Component",
    timestamp: "1 day ago",
    preview: "Create a React component for...",
  },
  {
    id: "3",
    title: "SQL Duplicate Records",
    timestamp: "2 days ago",
    preview: "Write a SQL query to find...",
  },
  {
    id: "4",
    title: "JavaScript Async/Await",
    timestamp: "3 days ago",
    preview: "Explain async/await in JavaScript...",
  },
]

const examplePrompts = [
  {
    icon: Code2,
    title: "Algorithm Help",
    description: "Binary search, sorting, data structures",
  },
  {
    icon: Bot,
    title: "Code Review",
    description: "Get feedback on your code",
  },
  {
    icon: Sparkles,
    title: "Debug Issues",
    description: "Find and fix bugs in your code",
  },
  {
    icon: MessageSquare,
    title: "Best Practices",
    description: "Learn coding best practices",
  },
]

interface AppSidebarProps {
  onNewChat: () => void
  onSelectChat: (chatId: string) => void
  currentChatId?: string
}

export function AppSidebar({ onNewChat, onSelectChat, currentChatId, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" className="border-r" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Code2 className="h-4 w-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">CodeAgent</span>
            <span className="truncate text-xs text-muted-foreground">AI Coding Assistant</span>
          </div>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>
        <Button onClick={onNewChat} className="w-full justify-start gap-2 mt-2">
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Recent Chats</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {chatHistory.map((chat) => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton asChild isActive={currentChatId === chat.id} className="h-auto p-2">
                    <button onClick={() => onSelectChat(chat.id)} className="flex flex-col items-start gap-1 w-full">
                      <div className="flex items-center gap-2 w-full">
                        <History className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate text-sm font-medium">{chat.title}</span>
                      </div>
                      <div className="flex flex-col items-start gap-1 w-full pl-5">
                        <span className="truncate text-xs text-muted-foreground w-full text-left">{chat.preview}</span>
                        <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                      </div>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Quick Start</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {examplePrompts.map((prompt, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild className="h-auto p-3">
                    <button className="flex flex-col items-start gap-1 w-full">
                      <div className="flex items-center gap-2 w-full">
                        <prompt.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm font-medium">{prompt.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground text-left pl-6">{prompt.description}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback className="rounded-lg">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">John Doe</span>
                    <span className="truncate text-xs text-muted-foreground">john@example.com</span>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <History className="h-4 w-4 mr-2" />
                  Chat History
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All Chats
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
