"use client";

import { MarketplaceLayout } from "@/components/marketplace/MarketplaceLayout";
import { MarketplaceCard } from "@/components/marketplace/MarketplaceCard";
import { useSearchAndFilter } from "@/hooks/useSearchAndFilter";

// Mock data for data products
const mockDataProducts = [
  {
    id: 1,
    name: "Market Trends Data",
    description: "Regional automotive market trends and pricing data updated daily",
    category: "Market Intelligence",
    price_per_call: 0.50,
    provider_name: "Johnson Motors",
    provider_tier: "premium",
    subscriber_count: 45,
    sample_data: {
      region: "Northeast",
      avg_price: 28500,
      inventory_days: 45,
      top_models: ["Honda Civic", "Toyota Camry"]
    }
  },
  {
    id: 2,
    name: "Service Benchmarks",
    description: "Industry service department performance benchmarks and KPIs",
    category: "Operations",
    price_per_call: 0.25,
    provider_name: "City Motors",
    provider_tier: "premium",
    subscriber_count: 32,
    sample_data: {
      avg_service_time: 2.5,
      customer_satisfaction: 4.2,
      revenue_per_ro: 450
    }
  },
  {
    id: 3,
    name: "Financing Rates",
    description: "Current automotive financing rates by credit tier and region",
    category: "Finance",
    price_per_call: 0.75,
    provider_name: "Metro Auto Sales",
    provider_tier: "premium",
    subscriber_count: 28,
    sample_data: {
      prime_rate: 3.5,
      subprime_rate: 8.2,
      avg_term: 72,
      approval_rate: 0.85
    }
  },
  {
    id: 4,
    name: "Customer Demographics",
    description: "Anonymized customer demographic data and buying patterns",
    category: "Customer Data",
    price_per_call: 0.40,
    provider_name: "Elite Auto Group",
    provider_tier: "premium",
    subscriber_count: 19,
    sample_data: {
      avg_age: 42,
      income_range: "50k-75k",
      preferred_brands: ["Toyota", "Honda", "Ford"]
    }
  },
  {
    id: 5,
    name: "Inventory Analytics",
    description: "Turn times, pricing optimization, and inventory insights",
    category: "Operations",
    price_per_call: 0.60,
    provider_name: "Sunset Dealership",
    provider_tier: "premium",
    subscriber_count: 15,
    sample_data: {
      avg_turn_time: 32,
      price_variance: 0.12,
      hot_models: ["RAV4", "F-150", "Accord"]
    }
  }
];

export default function DataMarketplacePage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
    categories
  } = useSearchAndFilter(mockDataProducts, ["name", "description"], "category");

  const handleSubscribe = (productId: number) => {
    console.log(`Subscribing to data product ${productId}`);
    alert("Subscription started! (Demo mode)");
  };

  const handlePreview = (productId: number) => {
    const product = mockDataProducts.find(p => p.id === productId);
    if (product) {
      alert(`Sample Data:\n${JSON.stringify(product.sample_data, null, 2)}`);
    }
  };

  return (
    <MarketplaceLayout
      title="Data Marketplace"
      description="Access industry insights and share anonymized data for mutual benefit"
      searchPlaceholder="Search data products..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      actionButtons={[
        { label: "Share Your Data", href: "/data/create" },
        { label: "My Subscriptions", href: "/data/subscriptions", variant: "outline" }
      ]}
      showEmptyState={filteredItems.length === 0}
      emptyStateMessage="No data products found matching your criteria."
    >
      {filteredItems.map((product) => (
        <MarketplaceCard
          key={product.id}
          item={product}
          metadata={[
            { label: "Subscribers", value: `${product.subscriber_count} subscribers`, icon: "👥" },
            { label: "Tier", value: product.provider_tier }
          ]}
          primaryAction={{
            label: "Subscribe",
            onClick: () => handleSubscribe(product.id)
          }}
          secondaryAction={{
            label: "Preview",
            onClick: () => handlePreview(product.id),
            variant: "outline"
          }}
        />
      ))}
    </MarketplaceLayout>
  );
}
