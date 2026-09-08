"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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

  // Simple mock unread count logic
  React.useEffect(() => {
    if (user && user.role === "student") {
      const myAlerts = NOTIFICATIONS.filter(n => n.userId === user.uid && !n.read);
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
    <nav className="sticky top-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={user ? (user.role === "student" ? "/student/dashboard" : "/industry/dashboard") : "/"} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
              A
            </div>
            <span className="font-bold text-lg hidden sm:block">
              <span className="gradient-text">Academia</span>
              <span className="text-muted-foreground font-normal ml-1">Portal</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {/* Notifications Bell (Students Only) */}
                {user.role === "student" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger className="relative p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer mr-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                      </svg>
                      {unreadNotifications > 0 && (
                        <span className="absolute top-1 right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                          {unreadNotifications}
                        </span>
                      )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80 glass border-white/10 p-4">
                      <h3 className="font-semibold mb-3">Notifications</h3>
                      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                        {NOTIFICATIONS.filter(n => n.userId === user.uid).length > 0 ? (
                          NOTIFICATIONS.filter(n => n.userId === user.uid).slice().reverse().map(n => (
                            <div key={n.id} className="text-sm p-3 rounded-lg bg-white/5 border border-white/5">
                              <p className="font-medium">{n.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{n.message}</p>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-4">No new notifications</p>
                        )}
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger className="relative h-9 w-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <Avatar className="h-9 w-9 border border-primary/20">
                      <AvatarFallback className="gradient-bg text-white text-sm font-semibold">
                        {user.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 glass border-white/10">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium">{user.displayName}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full gradient-bg text-white">
                        {user.role === "student" ? "Student" : "Industry"}
                      </span>
                    </div>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem
                      onClick={() => router.push("/settings")}
                      className="cursor-pointer"
                    >
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-400">
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Mobile Menu */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12h18M3 6h18M3 18h18" />
                    </svg>
                  </SheetTrigger>
                  <SheetContent side="right" className="glass border-white/10 w-72">
                    <div className="mt-8 flex flex-col gap-2">
                      {links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                            pathname === link.href
                              ? "text-primary bg-primary/10"
                              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                          }`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            ) : (
              /* Landing page buttons */
              !isLanding ? null : (
                <div className="flex items-center gap-2">
                  <Link href="/login">
                    <Button variant="ghost" className="text-sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="gradient-bg text-white text-sm hover:opacity-90 transition-opacity">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
