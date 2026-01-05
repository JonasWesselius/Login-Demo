"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Moon, Sun, Monitor, LogOut, User, Shield, Settings } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTheme } from "next-themes";

export default function Dashboard() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [userEmail, setUserEmail] = useState("");
  const [isPageVisible, setIsPageVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in (has email in storage)
    console.log("Dashboard: Checking authentication...");
    const savedEmail = localStorage.getItem("rememberedEmail") || sessionStorage.getItem("sessionEmail");
    console.log("Dashboard: Saved email:", savedEmail);
    
    if (!savedEmail) {
      console.log("Dashboard: No email found, redirecting to login");
      toast.error("Please log in first");
      router.push("/");
      return;
    }
    
    console.log("Dashboard: User authenticated, setting email");
    setUserEmail(savedEmail);
    
    const fadeInTimer = setTimeout(() => {
      setIsPageVisible(true);
    }, 50); 
    
    return () => clearTimeout(fadeInTimer);
  }, [router]);

  // Sync HTML classes with theme state
  useEffect(() => {
    // Force sync HTML classes with theme state
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
    } else if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      if (systemTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [theme, resolvedTheme]);

  // Avoid hydration mismatch by rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("rememberedEmail");
    sessionStorage.removeItem("sessionEmail");
    toast.success("Logged out successfully");
    router.push("/");
  };

  if (!mounted) return null;

  return (
    <div className={`relative min-h-screen overflow-hidden transition-all duration-1000 ease-in-out ${
      isPageVisible ? 'opacity-100' : 'opacity-0'
    }`}
         style={{
           backgroundColor: theme === 'dark' ? 'transparent' : '#e0e7ff'
         }}>
      {/* LIGHT LAYER*/}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out z-0 ${
        isPageVisible ? 'opacity-100' : 'opacity-0'
      }`} 
           style={{ opacity: theme === 'dark' ? 0 : 1 }}>
        {/* background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200 via-blue-200 to-indigo-200"></div>
        
        {/* radial glow in center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-300/30 via-transparent to-transparent"></div>
        
        {/* Large, floating orbs */}
        <div className="absolute top-20 left-20 w-56 h-56 bg-gradient-to-br from-purple-400/40 to-blue-400/40 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-24 w-48 h-48 bg-gradient-to-br from-blue-400/40 to-indigo-400/40 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute bottom-24 left-1/3 w-52 h-52 bg-gradient-to-br from-indigo-400/40 to-purple-400/40 rounded-full blur-3xl animate-float animation-delay-4000"></div>
        
        {/* bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-purple-300/20 to-transparent"></div>
      </div>

      {/* DARK LAYER */}
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out z-0"
           style={{ opacity: theme === 'dark' ? 1 : 0 }}>
        {/* Dark gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black"></div>
        {/* radial glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent"></div>
        {/* Dark grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.08)_1px,transparent_1px)] bg-[size:120px_120px]"></div>
        {/* Dark orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-teal-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
        {/* Dark particles */}
        <div className="absolute inset-0">
          {[
            { left: "10%", top: "20%", delay: "0s", duration: "4s" },
            { left: "85%", top: "15%", delay: "0.5s", duration: "5s" },
            { left: "25%", top: "80%", delay: "1s", duration: "6s" },
            { left: "70%", top: "70%", delay: "1.5s", duration: "4.5s" },
            { left: "15%", top: "45%", delay: "2s", duration: "5.5s" },
            { left: "90%", top: "40%", delay: "2.5s", duration: "6.5s" },
            { left: "45%", top: "10%", delay: "3s", duration: "4s" },
            { left: "60%", top: "85%", delay: "3.5s", duration: "5s" },
            { left: "80%", top: "25%", delay: "4s", duration: "6s" },
            { left: "30%", top: "60%", delay: "4.5s", duration: "4.5s" },
            { left: "25%", top: "30%", delay: "5.5s", duration: "6.5s" },
            { left: "65%", top: "20%", delay: "6s", duration: "4s" },
            { left: "40%", top: "75%", delay: "6.5s", duration: "5s" },
            { left: "95%", top: "65%", delay: "7s", duration: "6s" },
          ].map((p, i) => (
            <div key={`d-${i}`} className="absolute w-1 h-1 bg-green-400/40 rounded-full animate-float" style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }} />
          ))}
        </div>
      </div>
      
      {/* Logout Button */}
      <div className="absolute top-6 right-20 z-50 transition-all duration-500 ease-in-out">
        <Button 
          onClick={handleLogout}
          variant="ghost" 
          size="sm" 
          className="transition-all duration-300"
          style={{
            color: theme === 'dark' ? '#f87171' : '#dc2626'
          }}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
      
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50 transition-all duration-500 ease-in-out">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="backdrop-blur-sm border transition-all duration-500 ease-in-out"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.8)',
                      borderColor: theme === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)',
                      color: theme === 'dark' ? 'white' : '#334155',
                      boxShadow: theme === 'dark' ? '0 0 20px rgba(34,197,94,0.2)' : '0 0 10px rgba(0,0,0,0.1)'
                    }}>
              <Sun className="h-5 w-5 transition-all duration-500 ease-in-out" 
                   style={{ 
                     transform: theme === 'dark' ? 'rotate(-90deg) scale(0)' : 'rotate(0deg) scale(1)',
                     opacity: theme === 'dark' ? 0 : 1
                   }} />
              <Moon className="absolute h-5 w-5 transition-all duration-500 ease-in-out"
                    style={{ 
                      transform: theme === 'dark' ? 'rotate(0deg) scale(1)' : 'rotate(90deg) scale(0)',
                      opacity: theme === 'dark' ? 1 : 0
                    }} />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="backdrop-blur-sm transition-all duration-500 ease-in-out"
                              style={{
                                backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.95)' : 'rgba(255,255,255,0.95)',
                                borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.2)'
                              }}>
            <DropdownMenuItem onClick={() => {
              setTheme("light");
              document.documentElement.classList.remove("dark");
            }} className="cursor-pointer transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Sun className="mr-2 h-4 w-4" />
              <span>Light</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
              setTheme("dark");
              document.documentElement.classList.add("dark");
            }} className="cursor-pointer transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Moon className="mr-2 h-4 w-4" />
              <span>Dark</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")} className="cursor-pointer transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Monitor className="mr-2 h-4 w-4" />
              <span>System</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      {/* Header */}
      <header className={`relative z-20 flex items-center justify-between p-6 backdrop-blur-xl transition-all duration-500 ease-in-out ${
        isPageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
        style={{
          borderBottomColor: theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(0,0,0,0.1)',
          backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.3)'
        }}>
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 transition-all "
                   style={{ color: theme === 'dark' ? '#22c55e' : '#7c3aed' }} />
          <h1 className="text-2xl font-bold transition-all "
               style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>Dashboard</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* User Info */}
          <div className="flex items-center space-x-2 transition-all mr-40"
               style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
            <User className="h-4 w-4" />
            <span className="text-sm">{userEmail}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`relative z-10 p-4 transition-all duration-500 ease-in-out ${
        isPageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="w-4/5 mx-auto">
          {/* Welcome Section */}
          <div className="text-center py-4 mb-6">
            <h2 className="text-3xl font-bold mb-2 transition-all "
                style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>
              Welcome to Your Dashboard
            </h2>
            <p className="text-base transition-all "
               style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>
              You&apos;ve successfully logged in! This is a protected area.
            </p>
          </div>

          {/* Main Dashboard Grid - 2 columns for better space usage */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-200px)]">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Stats Cards - Horizontal layout */}
              <div className="grid grid-cols-3 gap-3">
                <Card className="backdrop-blur-xl transition-all duration-500 p-3"
                      style={{
                        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                        borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                      }}>
                  <div className="text-center">
                    <div className="text-2xl font-bold transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#a855f7' : '#7c3aed' }}>1,234</div>
                    <div className="text-xs transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>Total Users</div>
                  </div>
                </Card>

                <Card className="backdrop-blur-xl transition-all duration-500 p-3"
                      style={{
                        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                        borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                      }}>
                  <div className="text-center">
                    <div className="text-2xl font-bold transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#22c55e' : '#16a34a' }}>$45K</div>
                    <div className="text-xs transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>Revenue</div>
                  </div>
                </Card>

                <Card className="backdrop-blur-xl transition-all duration-500 p-3"
                      style={{
                        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                        borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                      }}>
                  <div className="text-center">
                    <div className="text-2xl font-bold transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#3b82f6' : '#2563eb' }}>23</div>
                    <div className="text-xs transition-all duration-500 ease-in-out"
                         style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>Projects</div>
                  </div>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="backdrop-blur-xl transition-all duration-500 flex-1"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                      borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                    }}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { action: "User login", time: "2 min ago", type: "info" },
                    { action: "New project created", time: "1 hr ago", type: "success" },
                    { action: "Database backup completed", time: "3 hr ago", type: "success" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg border transition-all duration-500 ease-in-out"
                         style={{
                           backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.5)',
                           borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
                         }}>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          item.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                        }`} />
                        <span className="text-sm transition-all duration-500 ease-in-out"
                              style={{ color: theme === 'dark' ? 'white' : '#334155' }}>{item.action}</span>
                      </div>
                      <span className="text-xs transition-all duration-500 ease-in-out"
                            style={{ color: theme === 'dark' ? '#a855f7' : '#64748b' }}>{item.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Quick Actions - Vertical Cards */}
              <Card className="backdrop-blur-xl transition-all duration-500 hover:shadow-lg cursor-pointer h-32"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                      borderColor: theme === 'dark' ? 'rgba(139,92,246,0.2)' : 'rgba(0,0,0,0.1)'
                    }}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>
                    <Settings className="h-5 w-5 mr-2 transition-all duration-500 ease-in-out"
                              style={{ color: theme === 'dark' ? '#22c55e' : '#7c3aed' }} />
                    Account Settings
                  </CardTitle>
                  <CardDescription className="transition-all duration-500 ease-in-out"
                                  style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>
                    Manage your profile and preferences
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="backdrop-blur-xl transition-all duration-500 hover:shadow-lg cursor-pointer h-32"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                      borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                    }}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>
                    <Shield className="h-5 w-5 mr-2 transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? '#22c55e' : '#7c3aed' }} />
                    Security
                  </CardTitle>
                  <CardDescription className="transition-all duration-500 ease-in-out"
                                  style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>
                    Update password and security settings
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Additional Cards */}
              <Card className="backdrop-blur-xl transition-all duration-500 hover:shadow-lg cursor-pointer h-32"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.6)',
                      borderColor: theme === 'dark' ? 'rgba(34,197,94,0.2)' : 'rgba(0,0,0,0.1)'
                    }}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg transition-all duration-500 ease-in-out"
                             style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>
                    <User className="h-5 w-5 mr-2 transition-all duration-500 ease-in-out"
                          style={{ color: theme === 'dark' ? '#22c55e' : '#7c3aed' }} />
                    User Management
                  </CardTitle>
                  <CardDescription className="transition-all duration-500 ease-in-out"
                                  style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>
                    Manage users and permissions
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
