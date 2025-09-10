import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ActionButton, MetadataItem, formatDisplayText } from "@/lib/marketplace-utils";

interface MarketplaceItem {
  id: number;
  name: string;
  description: string;
  category?: string;
  type?: string;
  vendor_name?: string;
  creator_name?: string;
  provider_name?: string;
  [key: string]: any;
}

export interface MarketplaceCardProps {
  item: MarketplaceItem;
  metadata?: MetadataItem[];
  primaryAction?: ActionButton;
  secondaryAction?: ActionButton;
  customActions?: React.ReactNode;
  badges?: Array<{ label: string; variant: "default" | "secondary" | "outline" }>;
  features?: string[];
  maxFeatures?: number;
}

export function MarketplaceCard({
  item,
  metadata,
  primaryAction,
  secondaryAction,
  customActions,
  features,
  maxFeatures = 3
}: MarketplaceCardProps) {
  const creatorName = item.vendor_name || item.creator_name || item.provider_name;
  const categoryOrType = item.category || item.type;

  return (
    <Card key={item.id} className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{item.name}</CardTitle>
            {creatorName && (
              <CardDescription className="text-sm text-muted-foreground">
                by {creatorName}
              </CardDescription>
            )}
          </div>
          {categoryOrType && (
            <Badge variant="secondary">
              {formatDisplayText(categoryOrType)}
            </Badge>
          )}
        </div>
        <CardDescription className="mt-2">
          {item.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col">
        <div className="mb-4">
          {/* Metadata display */}
          {metadata && metadata.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              {metadata.map((meta, index) => (
                <span key={index} className={meta.className}>
                  {meta.icon && <span className="mr-1">{meta.icon}</span>}
                  {meta.label}: {meta.value}
                  {index < metadata.length - 1 && <span className="mx-2">•</span>}
                </span>
              ))}
            </div>
          )}
          
          {/* Features display */}
          {features && features.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {features.slice(0, maxFeatures).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {features.length > maxFeatures && (
                <Badge variant="outline" className="text-xs">
                  +{features.length - maxFeatures} more
                </Badge>
              )}
            </div>
          )}
        </div>
        
        <div className="mt-auto">
          {customActions ? (
            customActions
          ) : (
            <div className="flex gap-2">
              {primaryAction && (
                <Button 
                  className="flex-1"
                  variant={primaryAction.variant || "default"}
                  onClick={primaryAction.onClick}
                  asChild={!!primaryAction.href}
                >
                  {primaryAction.href ? (
                    <Link href={primaryAction.href}>{primaryAction.label}</Link>
                  ) : (
                    primaryAction.label
                  )}
                </Button>
              )}
              
              {secondaryAction && (
                <Button 
                  variant={secondaryAction.variant || "outline"}
                  onClick={secondaryAction.onClick}
                  asChild={!!secondaryAction.href}
                >
                  {secondaryAction.href ? (
                    <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
                  ) : (
                    secondaryAction.label
                  )}
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
