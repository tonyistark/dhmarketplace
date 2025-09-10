"use client";

import { MarketplaceLayout } from "@/components/marketplace/MarketplaceLayout";
import { MarketplaceCard } from "@/components/marketplace/MarketplaceCard";
import { AppInstallModal } from "@/components/marketplace/AppInstallModal";
import { useSearchAndFilter } from "@/hooks/useSearchAndFilter";
import { formatRating } from "@/lib/marketplace-utils";
import { dataService, type AppType } from "@/lib/data-service";
import { useState, useEffect } from 'react';

// Mock data for demonstration
const mockApps = [
  {
    id: 1,
    name: "DMS Pro",
    description: "Complete Dealer Management System with inventory, sales, and service tracking",
    category: "DMS",
    vendor_name: "TechCorp Solutions",
    avg_rating: 4.5,
    review_count: 23,
    install_count: 150,
    features: ["Inventory Management", "Sales Tracking", "Service Scheduling", "Reporting"]
  },
  {
    id: 2,
    name: "CRM Cloud",
    description: "Customer Relationship Management for automotive dealers",
    category: "CRM",
    vendor_name: "AutoSoft Systems",
    avg_rating: 4.2,
    review_count: 18,
    install_count: 89,
    features: ["Lead Management", "Customer Database", "Follow-up Automation", "Analytics"]
  },
  {
    id: 3,
    name: "QuickFinance",
    description: "Financing and loan management system",
    category: "Finance",
    vendor_name: "TechCorp Solutions",
    avg_rating: 4.7,
    review_count: 31,
    install_count: 67,
    features: ["Loan Processing", "Credit Checks", "Payment Tracking", "Compliance"]
  },
  {
    id: 4,
    name: "ServicePro",
    description: "Service department management and scheduling",
    category: "Service",
    vendor_name: "DataFlow Analytics",
    avg_rating: 4.3,
    review_count: 12,
    install_count: 45,
    features: ["Appointment Scheduling", "Work Order Management", "Parts Inventory", "Technician Tracking"]
  },
  {
    id: 5,
    name: "MarketingHub",
    description: "Digital marketing automation for dealers",
    category: "Marketing",
    vendor_name: "AutoSoft Systems",
    avg_rating: 4.1,
    review_count: 15,
    install_count: 38,
    features: ["Email Campaigns", "Social Media Management", "Lead Generation", "ROI Tracking"]
  }
];

export default function MarketplacePage() {
  const [apps, setApps] = useState<AppType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<AppType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadApps = async () => {
      try {
        const data = await dataService.getApps();
        setApps(data);
      } catch (error) {
        console.error('Failed to load apps:', error);
      } finally {
        setLoading(false);
      }
    };

    loadApps();
  }, []);

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
    categories
  } = useSearchAndFilter(apps, ["name", "description"], "category");

  const handleInstall = (app: AppType) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  const handleInstallComplete = () => {
    // Refresh apps list to show updated installation status
    const loadApps = async () => {
      try {
        const data = await dataService.getApps();
        setApps(data);
      } catch (error) {
        console.error('Failed to reload apps:', error);
      }
    };
    loadApps();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedApp(null);
  };

  return (
    <MarketplaceLayout
      title="App Marketplace"
      description="Discover and install apps that integrate seamlessly with your dealership systems"
      searchPlaceholder="Search apps..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      categories={categories}
      selectedCategory={selectedCategory}
      onCategoryChange={setSelectedCategory}
      showEmptyState={filteredItems.length === 0}
      emptyStateMessage="No apps found matching your criteria."
    >
      {filteredItems.map((app) => (
        <MarketplaceCard
          key={app.id}
          item={app}
          metadata={[
            { label: "Rating", value: formatRating(app.avg_rating) },
            { label: "Reviews", value: `${app.review_count} reviews` },
            { label: "Installs", value: `${app.review_count} installs` }
          ]}
          primaryAction={{
            label: "Install",
            onClick: () => handleInstall(app)
          }}
          secondaryAction={{
            label: "Details",
            href: `/marketplace/${app.id}`,
            variant: "outline"
          }}
          features={app.features}
        />
      ))}
      
      <AppInstallModal
        app={selectedApp}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onInstallComplete={handleInstallComplete}
      />
    </MarketplaceLayout>
  );
}
