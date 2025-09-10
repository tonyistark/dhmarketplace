/**
 * Formats display text for categories and types
 */
export const formatDisplayText = (text: string): string => {
  if (text === "rest-api") return "REST API";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/**
 * Generates star rating display
 */
export const formatRating = (rating: number): string => {
  return `★ ${rating.toFixed(1)}`;
};

/**
 * Formats large numbers for display (e.g., 1000 -> 1K)
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Common marketplace item interface
 */
export interface BaseMarketplaceItem {
  id: number;
  name: string;
  description: string;
  category?: string;
  type?: string;
}

/**
 * Action button configuration
 */
export interface ActionButton {
  label: string;
  variant?: "default" | "outline" | "secondary" | "destructive" | "ghost" | "link";
  onClick?: () => void;
  href?: string;
  className?: string;
}

/**
 * Metadata display configuration
 */
export interface MetadataItem {
  label: string;
  value: string;
  icon?: string;
  className?: string;
}
