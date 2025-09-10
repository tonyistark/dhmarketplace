import Link from "next/link";
import { ArrowRight, Zap, Users, BarChart3, Shield, Sparkles, TrendingUp, Store, Plug, Database } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gradient-bg opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Trusted by 500+ Dealerships
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            The Future of 
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent block">
              Automotive Commerce
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
            Connect, integrate, and scale your dealership with our comprehensive B2B marketplace. 
            Access thousands of apps, connectors, and data products designed specifically for automotive dealers.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button size="lg" className="btn-gradient text-lg px-8 py-4 h-auto" asChild>
              <Link href="/marketplace">
                Explore Apps <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 h-auto hover:bg-primary/5 hover:border-primary/30" asChild>
              <Link href="/dms">Try DMS Demo</Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Active Dealers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
              <div className="text-sm text-muted-foreground">Apps Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50M+</div>
              <div className="text-sm text-muted-foreground">API Calls/Month</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Three Powerful Marketplaces</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to modernize your dealership operations in one platform
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="relative overflow-hidden">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>App Marketplace</CardTitle>
              <CardDescription>
                Discover and install apps that integrate seamlessly with your existing systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• DMS & CRM integrations</li>
                <li>• Finance & service tools</li>
                <li>• Marketing automation</li>
                <li>• One-click installation</li>
              </ul>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/marketplace">Browse Apps</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Plug className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Connector System</CardTitle>
              <CardDescription>
                Build and share custom integrations with our low-code connector platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Visual workflow builder</li>
                <li>• REST API templates</li>
                <li>• Database connectors</li>
                <li>• Open-source community</li>
              </ul>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/connectors">View Connectors</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Data Marketplace</CardTitle>
              <CardDescription>
                Access industry insights and share anonymized data for mutual benefit
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Market trend analysis</li>
                <li>• Pricing benchmarks</li>
                <li>• Performance metrics</li>
                <li>• Revenue sharing</li>
              </ul>
              <Button variant="outline" className="mt-4" asChild>
                <Link href="/data">Explore Data</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 py-16">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Apps Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1,000+</div>
              <div className="text-sm text-muted-foreground">Dealers Connected</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">25+</div>
              <div className="text-sm text-muted-foreground">Connectors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">$2M+</div>
              <div className="text-sm text-muted-foreground">Data Revenue Shared</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
