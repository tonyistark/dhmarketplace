"use client";

import { MarketplaceLayout } from "@/components/marketplace/MarketplaceLayout";
import { MarketplaceCard } from "@/components/marketplace/MarketplaceCard";
import { useSearchAndFilter } from "@/hooks/useSearchAndFilter";

// Mock data for connectors
const mockConnectors = [
  {
    id: 1,
    name: "REST API Connector",
    description: "Generic REST API integration template for connecting to any web service",
    type: "rest-api",
    creator_name: "Johnson Motors",
    downloads: 245,
    is_public: true
  },
  {
    id: 2,
    name: "Webhook Listener",
    description: "Webhook endpoint for receiving real-time data from external systems",
    type: "webhook",
    creator_name: "Elite Auto Group",
    downloads: 189,
    is_public: true
  },
  {
    id: 3,
    name: "Database Sync",
    description: "Synchronize data between your DMS and external databases",
    type: "database",
    creator_name: "City Motors",
    downloads: 156,
    is_public: true
  },
  {
    id: 4,
    name: "CRM Integration",
    description: "Connect your dealership CRM with marketing automation tools",
    type: "rest-api",
    creator_name: "Metro Auto Sales",
    downloads: 134,
    is_public: true
  },
  {
    id: 5,
    name: "Inventory Feed",
    description: "Automated inventory updates to third-party listing platforms",
    type: "webhook",
    creator_name: "Sunset Dealership",
    downloads: 98,
    is_public: true
  }
];

export default function ConnectorsPage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
    categories
  } = useSearchAndFilter(mockConnectors, ["name", "description"], "type");

  const handleDownload = (connectorId: number) => {
    console.log(`Downloading connector ${connectorId}`);
    alert("Connector downloaded! (Demo mode)");
  };

  const gettingStartedSection = (
    <div className="mt-16 bg-muted/50 rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-4">Getting Started with Connectors</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-semibold mb-2">1. Choose a Template</h3>
          <p className="text-sm text-muted-foreground">
            Start with one of our pre-built connector templates or create from scratch
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">2. Customize & Test</h3>
          <p className="text-sm text-muted-foreground">
            Use our visual builder to configure your connector and test it in our sandbox
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">3. Deploy & Share</h3>
          <p className="text-sm text-muted-foreground">
            Deploy your connector and optionally share it with the community
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <MarketplaceLayout
      title="Connector System"
      description="Build and share custom integrations with our open-source connector platform"
      searchPlaceholder="Search connectors..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      actionButtons={[
        { label: "Create Connector", href: "/connectors/builder" },
        { label: "My Connectors", href: "/connectors/my-connectors", variant: "outline" }
      ]}
      showEmptyState={filteredItems.length === 0}
      emptyStateMessage="No connectors found matching your criteria."
      bottomSection={gettingStartedSection}
    >
      {filteredItems.map((connector) => (
        <MarketplaceCard
          key={connector.id}
          item={connector}
          metadata={[
            { label: "Downloads", value: `${connector.downloads} downloads`, icon: "📥" },
            { label: "License", value: "Open Source", icon: "🔓" }
          ]}
          primaryAction={{
            label: "Download",
            onClick: () => handleDownload(connector.id)
          }}
          secondaryAction={{
            label: "View Code",
            href: `/connectors/${connector.id}`,
            variant: "outline"
          }}
        />
      ))}
    </MarketplaceLayout>
  );
}
