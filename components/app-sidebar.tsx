'use client';
import {
    ChevronDown,
    ChevronUp,
    Home,
    LayoutDashboard,
    Search,
    Settings,
    BarChart,
    BookOpen,
    Briefcase,
    Link,
    FileText,
    Lock,
    Plus,
    Zap,
    Rocket,
    CheckSquare,
    ChevronLeft,
} from 'lucide-react';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from '@/components/ui/sidebar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function AppSidebar() {
    const navMain = [
        {
            title: 'Technical SEO',
            icon: Settings,
            url: '#',
        },
        {
            title: 'Tasks SEO',
            icon: CheckSquare,
            url: '#',
            active: true,
        },
        {
            title: 'Content SEO',
            icon: FileText,
            url: '#',
            badge: 'BETA',
        },
        {
            title: 'BI',
            icon: BarChart,
            url: '#',
            badge: 'NEW',
        },
    ];

    return (
        <Sidebar className="bg-white border-r border-gray-200">
            <SidebarHeader className="bg-white border-b border-gray-200">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-orange-500 rounded-full">
                            <span className="text-white font-bold text-sm">
                                A
                            </span>
                        </div>
                        <span className="text-lg font-semibold text-gray-900">
                            JourneySEO
                        </span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-gray-500 hover:text-gray-700"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                </div>
                <SidebarGroup className="py-0">
                    <SidebarGroupContent className="relative">
                        <SidebarInput
                            id="workspace-search"
                            placeholder="workspace"
                            className="pl-3 pr-8 bg-orange-50 border-orange-200 text-gray-700 placeholder:text-gray-500"
                            value="workspace"
                            readOnly
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-500 hover:text-gray-700"
                        >
                            <Settings className="h-4 w-4" />
                        </Button>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarHeader>

            <SidebarContent className="bg-white">
                <SidebarGroup>
                    <SidebarGroupLabel className="text-gray-700 px-4 py-2">
                        <div className="flex items-center justify-between w-full">
                            <span className="text-sm font-medium">
                                Projects
                            </span>
                            <div className="flex items-center space-x-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-gray-500 hover:text-gray-700"
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-gray-500 hover:text-gray-700"
                                >
                                    <Search className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <Collapsible
                                defaultOpen
                                className="group/collapsible"
                            >
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton className="text-gray-700 hover:bg-gray-100 data-[state=open]:bg-gray-100">
                                            <Home className="h-4 w-4" />
                                            <span>liveseo</span>
                                            <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <ul className="mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-gray-300 px-2.5 py-0.5">
                                            <li>
                                                <a
                                                    href="#"
                                                    className="flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-gray-600 outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-gray-300 text-sm"
                                                >
                                                    Dashboard
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href="#"
                                                    className="flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-gray-600 outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-gray-300 text-sm"
                                                >
                                                    Settings
                                                </a>
                                            </li>
                                        </ul>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarSeparator className="bg-gray-200" />

                <SidebarGroup>
                    <SidebarGroupLabel className="text-gray-700 px-4 py-2">
                        <span className="text-sm font-medium">Modules</span>
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navMain.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        className={`text-gray-700 hover:bg-gray-100 ${
                                            item.active ? 'bg-gray-100' : ''
                                        }`}
                                    >
                                        <a href={item.url}>
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.title}</span>
                                            {item.badge && (
                                                <Badge
                                                    variant="secondary"
                                                    className={`ml-auto text-[0.6rem] px-1 py-0.5 ${
                                                        item.badge === 'BETA'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : 'bg-green-100 text-green-800'
                                                    }`}
                                                >
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="bg-white border-t border-gray-200">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton className="bg-orange-500 text-white hover:bg-orange-600 font-medium">
                            <Zap className="h-4 w-4" />
                            <span>Upgrade your plan</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton className="text-gray-700 hover:bg-gray-100">
                                    <Avatar className="h-6 w-6 bg-gray-500">
                                        <AvatarFallback className="bg-gray-500 text-white text-xs">
                                            IP
                                        </AvatarFallback>
                                    </Avatar>
                                    <span>Username</span>
                                    <ChevronUp className="ml-auto h-4 w-4" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side="top"
                                className="w-(--radix-popper-anchor-width)"
                            >
                                <DropdownMenuItem>
                                    <span>Account</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <span>Billing</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <span>Sign out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
