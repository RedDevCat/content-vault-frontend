import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, FileText, BarChart3, Users, Sparkles, Lock, Zap, Globe } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Header */}
      <header className="relative z-50 border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Shield className="h-8 w-8 text-primary animate-pulse-glow rounded-lg" />
                <div className="absolute inset-0 h-8 w-8 text-primary/20 animate-ping"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ContentVault
              </span>
            </div>
            <Link href="/login">
              <Button
                variant="outline"
                className="glass-effect hover:bg-primary/10 transition-all duration-300 bg-transparent"
              >
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Modern Effects */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 hero-gradient opacity-10 animate-gradient"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-float"></div>
        <div
          className="absolute top-40 right-20 w-32 h-32 bg-secondary/20 rounded-full blur-xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-16 h-16 bg-accent/20 rounded-full blur-xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 glass-effect">
            <Sparkles className="h-4 w-4" />
            Secure • Modern • Intelligent
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Create Your Smart
            </span>
            <br />
            <span className="text-foreground">Digital Vault</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Securely store, share, and manage your files with advanced encryption and intelligent organization. Your
            digital assets, protected and accessible anywhere.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <Button
                size="lg"
                className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
              >
                <Zap className="h-5 w-5 mr-2" />
                Get Started Free
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 glass-effect hover:bg-primary/5 transition-all duration-300 bg-transparent"
            >
              <Globe className="h-5 w-5 mr-2" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section with Glass Cards */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Why Choose ContentVault?
            </span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Experience the future of secure file sharing with cutting-edge features designed for modern teams.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:scale-105 transition-all duration-300 glass-effect border-primary/20 hover:border-primary/40">
              <CardContent className="pt-6 text-center">
                <div className="relative mb-4">
                  <FileText className="h-12 w-12 text-primary mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 h-12 w-12 text-primary/20 mx-auto animate-ping group-hover:animate-pulse"></div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">Secure File Sharing</h3>
                <p className="text-muted-foreground">
                  Share files with confidence using end-to-end encryption and customizable access controls.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 transition-all duration-300 glass-effect border-secondary/20 hover:border-secondary/40">
              <CardContent className="pt-6 text-center">
                <div className="relative mb-4">
                  <Users className="h-12 w-12 text-secondary mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 h-12 w-12 text-secondary/20 mx-auto animate-ping group-hover:animate-pulse"></div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">Lead Generation</h3>
                <p className="text-muted-foreground">
                  Capture leads through secure file access requests and build your customer base.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 transition-all duration-300 glass-effect border-accent/20 hover:border-accent/40">
              <CardContent className="pt-6 text-center">
                <div className="relative mb-4">
                  <BarChart3 className="h-12 w-12 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 h-12 w-12 text-accent/20 mx-auto animate-ping group-hover:animate-pulse"></div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">Analytics & Insights</h3>
                <p className="text-muted-foreground">
                  Track file access, downloads, and engagement with detailed analytics and reporting.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary font-medium mb-6 glass-effect">
            <Lock className="h-5 w-5" />
            Enterprise-Grade Security
          </div>
          <h2 className="text-3xl font-bold mb-6 text-foreground">Trusted by thousands of businesses worldwide</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join the growing community of professionals who trust ContentVault with their most important files.
          </p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold">10K+</div>
            <div className="text-2xl font-bold">99.9%</div>
            <div className="text-2xl font-bold">256-bit</div>
          </div>
          <div className="flex justify-center items-center gap-8 text-sm text-muted-foreground mt-2">
            <div>Active Users</div>
            <div>Uptime</div>
            <div>Encryption</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ContentVault
              </span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Features
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2024 ContentVault. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
