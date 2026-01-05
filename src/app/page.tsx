"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

// Predefined particle positions to avoid hydration issues
const PARTICLE_POSITIONS = [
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
];

function isValidEmail(value: string) {
  return /\S+@\S+\.\S+/.test(value);
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState(0);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isThemeToggling, setIsThemeToggling] = useState(false);
  const previousThemeRef = useRef<string | null>(null);
  
  const router = useRouter();

  useEffect(() => {
    // Load remembered email (from localStorage only)
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRemember(true);
    }
  }, []);

  // Avoid hydration mismatch by rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Smooth cross-slide on theme change
  useEffect(() => {
    if (!mounted) return;
    if (previousThemeRef.current === null) {
      previousThemeRef.current = theme || null;
    }
    const prev = previousThemeRef.current;
    if (prev && prev !== theme) {
      setIsThemeToggling(true);
      const stop = setTimeout(() => {
        setIsThemeToggling(false);
      }, 800);
      previousThemeRef.current = theme || null;
      return () => { clearTimeout(stop); };
    }
    previousThemeRef.current = theme || null;
  }, [theme, mounted]);

  // Sync HTML classes with theme state
  useEffect(() => {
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
  }, [theme]);


  const handleSubmit = async (e: React.FormEvent) => {
    console.log("=== HANDLE SUBMIT CALLED ===");
    e.preventDefault();
    console.log("Login: Form submitted with email:", email);

    // Basic client validation
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    console.log("Login: Validation passed, setting loading state");
    setIsLoading(true);

    try {
      if (remember) {
        localStorage.setItem("rememberedEmail", email);
        sessionStorage.removeItem("sessionEmail");
        console.log("Login: Saved email to localStorage:", email);
      } else {
        sessionStorage.setItem("sessionEmail", email);
        localStorage.removeItem("rememberedEmail");
        console.log("Login: Saved email to sessionStorage and cleared localStorage");
      }

      // Optional backend call to PHP (if env URL present)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data?.message || `Login failed with ${res.status}`);
        }
              // Success - redirect to dashboard
      toast.success("Logged in successfully!");
      console.log("Backend login successful, redirecting to dashboard...");
      setIsLoading(false); 
      startTransitionAnimation();
      return;
      } else {
        // No backend configured: simulate success and redirect
        await new Promise(r => setTimeout(r, 500));
        toast.success("Logged in (demo mode)");
        console.log("Demo login successful, redirecting to dashboard...");
        setIsLoading(false); 
        console.log("Login: About to redirect to dashboard");
        startTransitionAnimation();
        console.log("Login: Transition animation started");
        return;
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      toast.error(errorMessage);
      setIsLoading(false); // Reset loading on error
    }
  };

  const startTransitionAnimation = () => {
    setIsTransitioning(true);
    
    // Phase 1: Fade out login content, sun slides to center
    setTransitionPhase(1);
    setTimeout(() => {
      // Phase 2: Sun fills up, check appears
      setTransitionPhase(2);
      setTimeout(() => {
        // Phase 3: Checkmark fades out, dashboard fades in
        setTransitionPhase(3);
        setTimeout(() => {
          // Phase 4: Navigate to dashboard after crossfade
          setTransitionPhase(4);
          router.push("/dashboard");
        }, 2000); // Full crossfade duration
      }, 1500);
    }, 1000);
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent"
         style={{
           backgroundColor: theme === 'dark' ? 'transparent' : '#bfdbfe'
         }}>
      {/* LIGHT LAYER (fades out on dark) */}
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out" 
           style={{ opacity: theme === 'dark' ? 0 : 1 }}>
        {/* Left half - clean white background for login */}
        <div className={`absolute left-0 top-0 w-full md:w-1/2 lg:w-1/2 h-full bg-white transition-all duration-1000 ease-in-out ${
          isTransitioning && transitionPhase >= 1 ? 'opacity-0' : 'opacity-100'
        }`}></div>
        
        {/* Right half - minimalistic darker background */}
        <div className={`hidden md:block absolute right-0 top-0 w-1/2 h-full bg-gray-100 transition-all duration-1000 ease-in-out ${
          isTransitioning && transitionPhase >= 1 ? 'right-0 w-full' : 'right-0 w-1/2'
        }`}></div>
       
        {/* Checkmark that appears inside the sun */}
        <div className={`hidden md:block absolute left-1/2 top-1/2 w-48 h-48 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000 ease-in-out ${
          isTransitioning && transitionPhase >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
        } ${
          isTransitioning && transitionPhase >= 3 ? 'opacity-0 scale-100' : ''
        }`}>
          {/* Checkmark icon */}
          <svg className="w-full h-full text-white p-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        {/* Dashboard overlay*/}
        <div className={`hidden md:block absolute inset-0 transition-all duration-2000 ease-in-out ${
          isTransitioning && transitionPhase >= 3 ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Dashboard background - matches dashboard page */}
          <div className="absolute inset-0" style={{ backgroundColor: theme === 'dark' ? '#000000' : '#e0e7ff' }}></div>
          
          {/* Dashboard content preview */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">Welcome to Dashboard</h1>
              <p className="text-xl opacity-80">Loading...</p>
            </div>
          </div>
        </div>
        
        {/* Debug info - shows current phase */}
        <div className={`hidden md:block absolute top-4 left-4 text-white text-sm font-bold z-50 ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}>
          Phase: {transitionPhase}
        </div>
        

      </div>

      {/* SHARED SUN */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* Shared sun container */}
        <div
          className={`hidden md:block absolute top-1/2 w-80 lg:w-96 h-80 lg:h-96 ${
            (isTransitioning || isThemeToggling) ? 'transition-all duration-700 ease-in-out' : 'transition-none'
          } transform -translate-x-1/2 -translate-y-1/2 ${
            isTransitioning && transitionPhase >= 2 ? 'rounded-full' : 'rounded-none'
          } ${
            isTransitioning && transitionPhase >= 3 ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            left: isTransitioning && transitionPhase >= 1
              ? '50%'
              : (theme === 'dark' ? '25%' : '75%'),
            transitionProperty: 'left, opacity'
          }}
        >
          {/* Top half */}
          <div
            className="absolute top-0 left-0 right-0 h-1/2 rounded-t-full transition-all duration-500 ease-in-out"
            style={{
              backgroundColor: theme === 'dark' ? '#059669' : '#7c3aed',
              opacity: isTransitioning && transitionPhase >= 2 ? 0 : 1
            }}
          ></div>
          {/* Bottom half */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1/2 rounded-b-full blur-lg transition-all duration-500 ease-in-out"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(16,185,129,0.8)' : 'rgba(168,85,247,0.8)',
              opacity: isTransitioning && transitionPhase >= 2 ? 0 : 1
            }}
          ></div>
          {/* Full circle in phase 2 */}
          <div
            className="absolute inset-0 rounded-full transition-all duration-500 ease-in-out"
            style={{
              backgroundColor: theme === 'dark' ? '#059669' : '#7c3aed',
              opacity: isTransitioning && transitionPhase >= 2 ? 1 : 0
            }}
          ></div>
        </div>
        {/* Checkmark that appears after fill */}
        <div
          className={`hidden md:block absolute left-1/2 top-1/2 w-48 h-48 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out z-10 ${
            isTransitioning && transitionPhase === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        >
          <svg className="w-full h-full text-white p-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        {/* Dashboard overlay that fades in during crossfade*/}
        <div className={`hidden md:block absolute inset-0 transition-all duration-2000 ease-in-out z-20 ${
          isTransitioning && transitionPhase >= 3 ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute inset-0" style={{ backgroundColor: theme === 'dark' ? 'transparent' : '#e0e7ff' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center" style={{ color: theme === 'dark' ? '#ffffff' : '#1f2937' }}>
              <h1 className="text-4xl font-bold mb-4">Welcome to Dashboard</h1>
              <p className="text-xl opacity-80">Loading...</p>
            </div>
          </div>
        </div>
        {/* horizon */}
        <div
          className={`hidden md:block absolute top-1/2 w-96 lg:w-[28rem] h-px bg-gray-300 transform -translate-x-1/2 -translate-y-1/2 ${
            (isTransitioning || isThemeToggling) ? 'transition-all duration-700 ease-in-out' : 'transition-none'
          }`}
          style={{
            left: isTransitioning && transitionPhase >= 1 ? '50%' : (theme === 'dark' ? '25%' : '75%'),
            opacity: isTransitioning && transitionPhase >= 2 ? 0 : 1
          }}
        ></div>
      </div>

      {/* DARK LAYER (background only) */}
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out"
           style={{ opacity: theme === 'dark' ? 1 : 0 }}>
        {/* Dark gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black"></div>
        {/* Deep space radial glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent"></div>
        {/* Dark grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.08)_1px,transparent_1px)] bg-[size:120px_120px]"></div>
        {/* Dark orbs (biased to left to mirror light layout) */}
        <div className="absolute top-1/2 left-[25%] w-80 h-80 -translate-x-1/2 -translate-y-1/2 bg-emerald-500/30 rounded-full blur-2xl"></div>
        <div className="absolute top-[65%] left-[15%] w-72 h-72 -translate-x-1/2 -translate-y-1/2 bg-green-500/20 rounded-full blur-3xl"></div>
        {/* Dark particles */}
        <div className="absolute inset-0">
          {PARTICLE_POSITIONS.map((p, i) => (
            <div key={`d-${i}`} className="absolute w-1 h-1 bg-green-400/40 rounded-full animate-float" style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }} />
          ))}
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20 transition-all duration-500 ease-in-out">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="backdrop-blur-sm border transition-all duration-500 ease-in-out"
                    style={{
                      backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.3)',
                      borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.4)',
                      color: theme === 'dark' ? 'white' : '#334155',
                      boxShadow: theme === 'dark' ? '0 0 20px rgba(34,197,94,0.2)' : 'none'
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
              console.log("Theme: Light selected");
              setTheme("light");
              // Remove dark class immediately for consistent timing
              document.documentElement.classList.remove("dark");
              console.log("Theme set to light, current theme:", theme);
            }} className="cursor-pointer transition-all duration-500 ease-in-out"
                style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Sun className="mr-2 h-4 w-4" />
              <span>Light</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
              console.log("Theme: Dark selected");
              setTheme("dark");
              // Force immediate class update
              document.documentElement.classList.add("dark");
              console.log("Theme set to dark, current theme:", theme);
            }} className="cursor-pointer transition-all duration-500 ease-in-out"
                style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Moon className="mr-2 h-4 w-4" />
              <span>Dark</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
              console.log("Theme: System selected");
              setTheme("system");
            }} className="cursor-pointer transition-all duration-500 ease-in-out"
                style={{ color: theme === 'dark' ? '#e2e8f0' : '#334155' }}>
              <Monitor className="mr-2 h-4 w-4" />
              <span>System</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Content */}
      <div className={`relative z-10 min-h-screen flex items-center p-4 ${
        isTransitioning && transitionPhase >= 1 ? 'transition-all duration-1000 opacity-0 transform -translate-y-8' : 'opacity-100 transform translate-y-0'
      }`}>
        <div className={`absolute w-full max-w-md space-y-8 ${
          isTransitioning ? 'transition-all duration-700' : isThemeToggling ? 'transition-all duration-700 ease-in-out' : 'transition-none'
        } transform -translate-x-1/2 ${
          theme === 'dark' ? 'left-[75%]' : 'left-[25%]'
        }`}>
          {/* Header */}
          <div className="text-center transition-all ">
            <h1 className="text-5xl font-bold mb-2 drop-shadow-2xl transition-all "
                style={{ color: theme === 'dark' ? 'white' : '#1e293b' }}>
              Welcome Back
            </h1>
            <p className="text-lg transition-all"
               style={{ color: theme === 'dark' ? '#e2e8f0' : '#64748b' }}>
              Sign in to your account to continue
            </p>
          </div>

          {/* Login Form */}
          <Card className={`shadow-2xl border-0 backdrop-blur-xl backdrop-saturate-150 theme-transition ${
            theme === 'dark' ? 'form-card-dark' : 'form-card-light'
          }`}>
            <CardHeader className="space-y-1 theme-transition">
              <CardTitle className={`text-2xl text-center theme-transition ${
                theme === 'dark' ? 'form-text-dark' : 'form-text-light'
              }`}>Sign In</CardTitle>
            </CardHeader>
            <CardContent className="transition-all ">
              <form onSubmit={handleSubmit} className="space-y-4 transition-all ">
                <div className="space-y-2 transition-all ">
                  <Label htmlFor="email" className={`theme-transition ${
                    theme === 'dark' ? 'form-text-dark' : 'form-text-light'
                  }`}>Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`theme-transition focus:ring-2 ${theme === 'dark' ? 'focus:ring-emerald-400' : 'focus:ring-purple-400'} backdrop-blur-sm ${
                      theme === 'dark' ? 'form-input-dark' : 'form-input-light'
                    }`}
                  />
                </div>
                
                <div className="space-y-2 transition-all duration-500 ease-in-out">
                  <Label htmlFor="password" className={`theme-transition ${
                    theme === 'dark' ? 'form-text-dark' : 'form-text-light'
                  }`}>Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={`theme-transition focus:ring-2 ${theme === 'dark' ? 'focus:ring-emerald-400' : 'focus:ring-purple-400'} backdrop-blur-sm ${
                      theme === 'dark' ? 'form-input-dark' : 'form-input-light'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-sm theme-transition">
                  <label className="flex items-center space-x-3 cursor-pointer theme-transition group">
                    {/* Custom checkbox container */}
                    <div className={`relative w-5 h-5 rounded-md border-2 transition-all duration-300 ease-out flex-shrink-0 ${
                      theme === 'dark' 
                        ? remember ? 'border-emerald-300 bg-emerald-400' : 'border-emerald-400 bg-emerald-500/20'
                        : remember ? 'border-purple-400 bg-purple-500' : 'border-purple-500 bg-purple-50'
                    } ${remember ? 'scale-110' : 'scale-100'}`}>
                      
                      {/* Hidden native checkbox */}
                      <input 
                        type="checkbox" 
                        checked={remember} 
                        onChange={(e) => setRemember(e.target.checked)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      
                      {/* Custom checkmark */}
                      {remember && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg 
                            className="w-3 h-3 text-white transition-all duration-300 ease-out transform scale-100" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={3} 
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      )}
                      
                      {/* Hover effect */}
                      <div className={`absolute inset-0 rounded-md transition-all duration-300 ease-out ${
                        theme === 'dark' 
                          ? 'bg-emerald-400/30 group-hover:bg-emerald-400/40' 
                          : 'bg-purple-100 group-hover:bg-purple-200'
                      } opacity-0 group-hover:opacity-100`} />
                    </div>
                    
                    <span className={`theme-transition select-none leading-none ${
                      theme === 'dark' ? 'form-text-secondary-dark' : 'form-text-secondary-light'
                    }`}>Remember me</span>
                  </label>
                  <a href="#" className={`hover:underline theme-transition leading-none ${
                    theme === 'dark' ? 'form-link-dark' : 'form-link-light'
                  }`}>
                    Forgot password?
                  </a>
                </div>

                <Button 
                  type="submit" 
                  className="w-full relative overflow-hidden py-3 text-lg font-semibold transition-all duration-300 ease-out transform hover:scale-[1.02] shadow-lg hover:shadow-xl border-0 group"
                  style={{
                    backgroundColor: theme === 'dark' ? '#16a34a' : '#8b5cf6',
                    color: 'white'
                  }}
                  disabled={isLoading}
                >
                  {/* Background gradient that slides in on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r transform -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 hover:translate-x-0 ${
                    theme === 'dark' ? 'from-emerald-600 via-emerald-700 to-green-700' : 'from-purple-600 via-purple-700 to-indigo-700'
                  }`} />
                  
                  {/* Button content with relative positioning */}
                  <div className="relative z-10 flex items-center justify-center">
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      "Sign In"
                    )}
                  </div>
                </Button>
                
              </form>

              <div className="mt-6 text-center theme-transition">
                <p className={`theme-transition ${
                  theme === 'dark' ? 'form-text-secondary-dark' : 'form-text-secondary-light'
                }`}>
                  Don&apos;t have an account?{" "}
                  <a href="#" className={`hover:underline font-semibold theme-transition ${
                    theme === 'dark' ? 'form-link-dark' : 'form-link-light'
                  }`}>
                    Sign up
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
