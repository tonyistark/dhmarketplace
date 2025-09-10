import { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDisplayText } from "@/lib/marketplace-utils";

interface ActionButton {
  label: string;
  href: string;
  variant?: "default" | "outline";
}

export interface MarketplaceLayoutProps {
  title: string;
  description: string;
  searchPlaceholder: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories?: string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  actionButtons?: ActionButton[];
  showEmptyState: boolean;
  emptyStateMessage: string;
  emptyStateAction?: ActionButton;
  bottomSection?: React.ReactNode;
  customLayout?: boolean;
  children: React.ReactNode;
}

export function MarketplaceLayout({
  title,
  description,
  searchPlaceholder,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  actionButtons,
  children,
  emptyStateMessage = "No items found matching your criteria.",
  showEmptyState,
  emptyStateAction,
  bottomSection
}: MarketplaceLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>

        {/* Action Buttons */}
        {actionButtons && actionButtons.length > 0 && (
          <div className="mb-6 flex gap-4">
            {actionButtons.map((action, index) => (
              <Button 
                key={index}
                variant={action.variant || "default"} 
                asChild
              >
                <Link href={action.href}>{action.label}</Link>
              </Button>
            ))}
          </div>
        )}

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full"
              />
            </div>
          </div>
          
          {/* Category Filters */}
          {categories && categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => onCategoryChange?.(category)}
                >
                  {formatDisplayText(category)}
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {children}
        </div>

        {/* Empty State */}
        {showEmptyState && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">{emptyStateMessage}</p>
            {emptyStateAction && (
              <Button asChild>
                <Link href={emptyStateAction.href}>{emptyStateAction.label}</Link>
              </Button>
            )}
          </div>
        )}

        {/* Bottom Section */}
        {bottomSection}
      </div>
    </div>
  );
}
