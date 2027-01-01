"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Menu, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NOTIFICATIONS } from "@/lib/data";

const studentLinks = [
  { href: "/student/dashboard", label: "Dashboard" },
  { href: "/student/assessment", label: "Skill Assessment" },
  { href: "/student/profile", label: "Skill Profile" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/student/programs", label: "Skill Programs" },
  { href: "/student/applications", label: "My Applications" },
  { href: "/student/portfolio", label: "Portfolio" },
];

const industryLinks = [
  { href: "/industry/dashboard", label: "Dashboard" },
  { href: "/industry/post", label: "Post Opportunity" },
  { href: "/industry/applicants", label: "Applicants" },
  { href: "/industry/profile", label: "Company Profile" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  React.useEffect(() => {
    if (user && user.role === "student") {
      const myAlerts = NOTIFICATIONS.filter((n) => n.userId === user.uid && !n.read);
      setUnreadNotifications(myAlerts.length);
    }
  }, [user, mobileOpen]);

  const links = user?.role === "industry" ? industryLinks : studentLinks;
  const isLanding = pathname === "/";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-sidebar/95 backdrop-blur-sm border-b border-border print-hide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href={
              user
                ? user.role === "student"
                  ? "/student/dashboard"
                  : "/industry/dashboard"
                : "/"
            }
            className="flex items-center gap-2.5 text-foreground"
          >
            <div className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-mono font-semibold text-xs">
              AP
            </div>
            <span className="font-medium text-base tracking-tight hidden sm:inline">
              Academia Portal
            </span>
          </Link>

          {/* Desktop Nav Links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const active =
                  pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`h-8 px-3 rounded-md inline-flex items-center text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                {user.role === "student" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label="Notifications"
                      className="relative h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <Bell className="size-4" strokeWidth={1.5} />
                      {unreadNotifications > 0 && (
                        <span className="absolute top-1 right-1 flex h-3.5 min-w-3.5 px-1 items-center justify-center rounded-full bg-primary text-[10px] font-mono font-medium text-primary-foreground tabular">
                          {unreadNotifications}
                        </span>
                      )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80 bg-card border-border p-4">
                      <h3 className="text-sm font-medium mb-3">Notifications</h3>
                      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {NOTIFICATIONS.filter((n) => n.userId === user.uid).length > 0 ? (
                          NOTIFICATIONS.filter((n) => n.userId === user.uid)
                            .slice()
                            .reverse()
                            .map((n) => (
                              <div
                                key={n.id}
                                className="text-sm p-3 rounded-lg bg-secondary/60 border border-border"
                              >
                                <p className="font-medium text-foreground">{n.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">{n.message}</p>
                              </div>
                            ))
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-4">
                            No new notifications
                          </p>
                        )}
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Account menu"
                    className="relative h-8 w-8 flex items-center justify-center rounded-md hover:bg-secondary transition-colors"
                  >
                    <Avatar className="h-7 w-7 border border-border">
                      <AvatarFallback className="bg-secondary text-foreground text-xs font-medium">
                        {user.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium text-foreground">{user.displayName}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      <span className="inline-block mt-1.5 text-xs font-mono text-primary">
                        {user.role === "student" ? "Student" : "Industry"}
                      </span>
                    </div>
                    <DropdownMenuSeparator className="bg-border" />
                    <DropdownMenuItem
                      onClick={() => router.push("/settings")}
                      className="cursor-pointer gap-2"
                    >
                      <Settings className="size-4 text-muted-foreground" strokeWidth={1.5} />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-border" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer gap-2 text-destructive focus:text-destructive"
                    >
                      <LogOut className="size-4" strokeWidth={1.5} />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Mobile Menu */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger
                    aria-label="Open navigation menu"
                    className="md:hidden h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <Menu className="size-4" strokeWidth={1.5} />
                  </SheetTrigger>
                  <SheetContent side="right" className="bg-sidebar border-border w-72">
                    <div className="mt-8 flex flex-col gap-1">
                      {links.map((link) => {
                        const active =
                          pathname === link.href || pathname.startsWith(link.href + "/");
                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className={`h-9 px-3 rounded-md flex items-center text-sm font-medium transition-colors ${
                              active
                                ? "bg-secondary text-foreground"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                            }`}
                          >
                            {link.label}
                          </Link>
                        );
                      })}
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            ) : !isLanding ? null : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Sign in
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Create account</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
