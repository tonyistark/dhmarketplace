"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchAndFilter } from "@/hooks/useSearchAndFilter";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// Mock data for user's connectors with CRM integrations
const mockMyConnectors = [
  {
    id: 1,
    name: "DMS-CRM Integration Bridge",
    description: "Seamlessly sync customer data between your DMS and CRM systems with real-time updates",
    type: "rest-api",
    is_public: true,
    downloads: 45,
    created_at: "2024-01-15",
    status: "published",
    category: "CRM",
    integrations: ["Salesforce", "HubSpot", "Reynolds & Reynolds"]
  },
  {
    id: 2,
    name: "CRM Lead Automation",
    description: "Automatically create and assign leads in your CRM from website inquiries and phone calls",
    type: "webhook",
    is_public: true,
    downloads: 32,
    created_at: "2024-01-10",
    status: "published",
    category: "CRM",
    integrations: ["Pipedrive", "Zoho CRM", "Microsoft Dynamics"]
  },
  {
    id: 3,
    name: "Service CRM Connector",
    description: "Connect service appointments and customer history between DMS and CRM platforms",
    type: "database",
    is_public: false,
    downloads: 0,
    created_at: "2024-01-05",
    status: "draft",
    category: "CRM",
    integrations: ["ServiceTitan", "AutoVitals", "Tekion"]
  },
  {
    id: 4,
    name: "Multi-CRM Data Sync",
    description: "Advanced connector for syncing customer data across multiple CRM systems simultaneously",
    type: "rest-api",
    is_public: false,
    downloads: 0,
    created_at: "2024-01-02",
    status: "testing",
    category: "CRM",
    integrations: ["Salesforce", "HubSpot", "Pipedrive", "Zoho CRM"]
  },
  {
    id: 5,
    name: "Inventory Feed Processor",
    description: "Processes and formats inventory data for third-party listing sites",
    type: "webhook",
    is_public: false,
    downloads: 0,
    created_at: "2024-01-08",
    status: "draft",
    category: "Inventory",
    integrations: ["AutoTrader", "Cars.com", "CarGurus"]
  }
];

export default function MyConnectorsPage() {
  const [connectors, setConnectors] = useState(mockMyConnectors);
  
  const {
    searchQuery,
    setSearchQuery,
    filteredItems: filteredConnectors
  } = useSearchAndFilter(connectors, ["name", "description", "category"]);

  const handlePublish = (connectorId: number) => {
    setConnectors(prev => prev.map(connector => 
      connector.id === connectorId 
        ? { ...connector, status: "published", is_public: true }
        : connector
    ));
    alert("Connector published successfully!");
  };

  const handleUnpublish = (connectorId: number) => {
    setConnectors(prev => prev.map(connector => 
      connector.id === connectorId 
        ? { ...connector, status: "draft", is_public: false }
        : connector
    ));
    alert("Connector unpublished successfully!");
  };

  const handleDelete = (connectorId: number) => {
    if (confirm("Are you sure you want to delete this connector?")) {
      setConnectors(prev => prev.filter(connector => connector.id !== connectorId));
      alert("Connector deleted successfully!");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "default";
      case "draft": return "secondary";
      case "testing": return "outline";
      default: return "secondary";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "CRM": return "bg-blue-100 text-blue-800";
      case "Inventory": return "bg-green-100 text-green-800";
      case "Finance": return "bg-purple-100 text-purple-800";
      case "Service": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const crmConnectors = connectors.filter(c => c.category === "CRM");
  const totalCrmDownloads = crmConnectors.reduce((sum, c) => sum + c.downloads, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Connectors</h1>
          <p className="text-muted-foreground">
            Manage your custom integrations and connector templates, including CRM integrations
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mb-6 flex gap-4">
          <Button asChild>
            <Link href="/connectors/builder">Create New Connector</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/connectors/builder?template=crm">Create CRM Integration</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/connectors">Browse Public Connectors</Link>
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input
            placeholder="Search your connectors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Connectors</CardDescription>
              <CardTitle className="text-2xl">{connectors.length}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>CRM Connectors</CardDescription>
              <CardTitle className="text-2xl text-blue-600">{crmConnectors.length}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Published</CardDescription>
              <CardTitle className="text-2xl">
                {connectors.filter(c => c.status === "published").length}
              </CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>CRM Downloads</CardDescription>
              <CardTitle className="text-2xl text-blue-600">{totalCrmDownloads}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>In Development</CardDescription>
              <CardTitle className="text-2xl">
                {connectors.filter(c => c.status !== "published").length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* CRM Integration Highlight */}
        {crmConnectors.length > 0 && (
          <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h2 className="text-xl font-semibold mb-2 text-blue-900">🔗 CRM Integration Hub</h2>
            <p className="text-blue-700 mb-4">
              You have {crmConnectors.length} CRM connectors with {totalCrmDownloads} total downloads. 
              Connect your dealership data with leading CRM platforms.
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set(crmConnectors.flatMap(c => c.integrations))).map(integration => (
                <Badge key={integration} variant="outline" className="bg-white">
                  {integration}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Connectors List */}
        <div className="space-y-4">
          {filteredConnectors.map((connector) => (
            <Card key={connector.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-lg">{connector.name}</CardTitle>
                      <Badge variant={getStatusColor(connector.status)}>
                        {connector.status}
                      </Badge>
                      <Badge className={getCategoryColor(connector.category)}>
                        {connector.category}
                      </Badge>
                      <Badge variant="outline">
                        {connector.type === "rest-api" ? "REST API" : 
                         connector.type === "webhook" ? "Webhook" : 
                         connector.type}
                      </Badge>
                    </div>
                    <CardDescription className="mb-3">
                      {connector.description}
                    </CardDescription>
                    
                    {/* CRM Integrations */}
                    {connector.category === "CRM" && (
                      <div className="mb-3">
                        <p className="text-sm font-medium mb-1">Supported Platforms:</p>
                        <div className="flex flex-wrap gap-1">
                          {connector.integrations.map(integration => (
                            <Badge key={integration} variant="secondary" className="text-xs">
                              {integration}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Created {new Date(connector.created_at).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{connector.downloads} downloads</span>
                      {connector.is_public && (
                        <>
                          <span>•</span>
                          <span className="text-green-600">Public</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex gap-2 flex-wrap">
                  <Button size="sm" variant="outline">
                    Edit Code
                  </Button>
                  
                  <Button size="sm" variant="outline">
                    Test Integration
                  </Button>
                  
                  {connector.category === "CRM" && (
                    <Button size="sm" variant="outline" className="text-blue-600">
                      CRM Settings
                    </Button>
                  )}
                  
                  {connector.status === "published" ? (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleUnpublish(connector.id)}
                    >
                      Unpublish
                    </Button>
                  ) : (
                    <Button 
                      size="sm"
                      onClick={() => handlePublish(connector.id)}
                    >
                      Publish
                    </Button>
                  )}
                  
                  <Button size="sm" variant="outline">
                    Clone
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleDelete(connector.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredConnectors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {searchQuery ? "No connectors found matching your search." : "You haven't created any connectors yet."}
            </p>
            {!searchQuery && (
              <div className="flex gap-2 justify-center">
                <Button asChild>
                  <Link href="/connectors/builder">Create Your First Connector</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/connectors/builder?template=crm">Start with CRM Template</Link>
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Getting Started Section */}
        {connectors.length === 0 && (
          <div className="mt-16 bg-muted/50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Getting Started with CRM Connectors</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <h3 className="font-semibold mb-2">1. Choose CRM Platform</h3>
                <p className="text-sm text-muted-foreground">
                  Select from Salesforce, HubSpot, Pipedrive, Zoho, and more
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">2. Configure Integration</h3>
                <p className="text-sm text-muted-foreground">
                  Set up data mapping between your DMS and CRM systems
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">3. Deploy & Monitor</h3>
                <p className="text-sm text-muted-foreground">
                  Launch your connector and track performance metrics
                </p>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">🚀 Popular CRM Templates</h3>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div>• Salesforce Lead Sync</div>
                <div>• HubSpot Deal Pipeline</div>
                <div>• Service History Integration</div>
                <div>• Customer Journey Tracking</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
