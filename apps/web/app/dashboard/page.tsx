"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data for dashboard
const mockStats = {
  installed_apps: 3,
  data_calls_30d: 245,
  data_cost_30d: 127.50,
  monthly_spend: 847.00
};

const mockInstalledApps = [
  {
    id: 1,
    name: "DMS Pro",
    category: "DMS",
    installed_at: "2024-01-15",
    status: "active"
  },
  {
    id: 2,
    name: "CRM Cloud", 
    category: "CRM",
    installed_at: "2024-01-10",
    status: "active"
  },
  {
    id: 3,
    name: "ServicePro",
    category: "Service", 
    installed_at: "2024-01-05",
    status: "active"
  }
];

const mockDataSubscriptions = [
  {
    id: 1,
    name: "Market Trends Data",
    category: "Market Intelligence",
    price_per_call: 0.50,
    calls_made: 45,
    monthly_limit: 100
  },
  {
    id: 2,
    name: "Service Benchmarks",
    category: "Operations",
    price_per_call: 0.25,
    calls_made: 200,
    monthly_limit: null
  }
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your marketplace activity and subscriptions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Installed Apps</CardDescription>
              <CardTitle className="text-2xl">{mockStats.installed_apps}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Data Calls (30d)</CardDescription>
              <CardTitle className="text-2xl">{mockStats.data_calls_30d}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Data Cost (30d)</CardDescription>
              <CardTitle className="text-2xl">${mockStats.data_cost_30d}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Monthly Spend</CardDescription>
              <CardTitle className="text-2xl">${mockStats.monthly_spend}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </Button>
            <Button
              variant={activeTab === "apps" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("apps")}
            >
              My Apps
            </Button>
            <Button
              variant={activeTab === "data" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("data")}
            >
              Data Subscriptions
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest marketplace interactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Installed ServicePro</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Subscribed to Market Trends Data</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Downloaded REST API Connector</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <Link href="/marketplace">
                      Browse New Apps
                    </Link>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <Link href="/connectors">
                      Find Connectors
                    </Link>
                  </Button>
                  <Button className="w-full justify-start" variant="outline" asChild>
                    <Link href="/data">
                      Explore Data Products
                    </Link>
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    View Billing
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "apps" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Installed Applications</h2>
              <Button asChild>
                <Link href="/marketplace">Browse More Apps</Link>
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockInstalledApps.map((app) => (
                <Card key={app.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{app.name}</CardTitle>
                        <CardDescription>
                          Installed {new Date(app.installed_at).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary">{app.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Configure
                      </Button>
                      <Button size="sm" variant="outline">
                        Uninstall
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "data" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Data Subscriptions</h2>
              <Button asChild>
                <Link href="/data">Browse Data Products</Link>
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {mockDataSubscriptions.map((subscription) => (
                <Card key={subscription.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{subscription.name}</CardTitle>
                        <CardDescription>{subscription.category}</CardDescription>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span>Price per call:</span>
                        <span>${subscription.price_per_call}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Calls this month:</span>
                        <span>{subscription.calls_made}{subscription.monthly_limit ? `/${subscription.monthly_limit}` : ''}</span>
                      </div>
                      {subscription.monthly_limit && (
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${(subscription.calls_made / subscription.monthly_limit) * 100}%` }}
                          ></div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Query Data
                      </Button>
                      <Button size="sm" variant="outline">
                        Manage
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
