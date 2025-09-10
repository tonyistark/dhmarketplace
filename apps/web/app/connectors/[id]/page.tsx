"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, Star, Eye, GitFork, ArrowLeft } from "lucide-react";

// Mock connector data
const connectorData = {
  1: {
    id: 1,
    name: "REST API Connector",
    author: "Johnson Motors",
    description: "Generic REST API integration template for connecting to any web service",
    category: "API Integration",
    downloads: 1247,
    stars: 89,
    forks: 23,
    lastUpdated: "2024-01-15",
    version: "1.2.0",
    tags: ["REST", "API", "HTTP", "Integration"],
    code: `// REST API Connector Template
// Generic connector for integrating with any REST API service

import axios from 'axios';

export class RestApiConnector {
  private baseUrl: string;
  private apiKey: string;
  private headers: Record<string, string>;

  constructor(config: {
    baseUrl: string;
    apiKey?: string;
    headers?: Record<string, string>;
  }) {
    this.baseUrl = config.baseUrl;
    this.apiKey = config.apiKey || '';
    this.headers = {
      'Content-Type': 'application/json',
      'User-Agent': 'DealerMarketplace-Connector/1.0',
      ...config.headers,
    };

    if (this.apiKey) {
      this.headers['Authorization'] = \`Bearer \${this.apiKey}\`;
    }
  }

  /**
   * Make a GET request to the API
   */
  async get(endpoint: string, params?: Record<string, any>) {
    try {
      const response = await axios.get(\`\${this.baseUrl}\${endpoint}\`, {
        headers: this.headers,
        params,
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  /**
   * Make a POST request to the API
   */
  async post(endpoint: string, data?: any) {
    try {
      const response = await axios.post(\`\${this.baseUrl}\${endpoint}\`, data, {
        headers: this.headers,
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  /**
   * Make a PUT request to the API
   */
  async put(endpoint: string, data?: any) {
    try {
      const response = await axios.put(\`\${this.baseUrl}\${endpoint}\`, data, {
        headers: this.headers,
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  /**
   * Make a DELETE request to the API
   */
  async delete(endpoint: string) {
    try {
      const response = await axios.delete(\`\${this.baseUrl}\${endpoint}\`, {
        headers: this.headers,
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  /**
   * Handle API errors
   */
  private handleError(error: any) {
    if (error.response) {
      console.error('API Error:', {
        status: error.response.status,
        message: error.response.data?.message || error.message,
        endpoint: error.config?.url,
      });
    } else {
      console.error('Network Error:', error.message);
    }
  }

  /**
   * Test the API connection
   */
  async testConnection() {
    try {
      await this.get('/health');
      return { success: true, message: 'Connection successful' };
    } catch (error) {
      return { success: false, message: 'Connection failed' };
    }
  }
}

// Usage Example
const connector = new RestApiConnector({
  baseUrl: 'https://api.example.com',
  apiKey: 'your-api-key-here',
  headers: {
    'X-Custom-Header': 'custom-value'
  }
});

// Example: Fetch customer data
async function fetchCustomers() {
  try {
    const customers = await connector.get('/customers', {
      limit: 100,
      status: 'active'
    });
    console.log('Customers:', customers);
  } catch (error) {
    console.error('Failed to fetch customers:', error);
  }
}

// Example: Create a new customer
async function createCustomer(customerData: any) {
  try {
    const newCustomer = await connector.post('/customers', customerData);
    console.log('Customer created:', newCustomer);
  } catch (error) {
    console.error('Failed to create customer:', error);
  }
}

export default RestApiConnector;`,
    documentation: `# REST API Connector

This connector provides a generic template for integrating with any REST API service. It includes built-in error handling, authentication support, and common HTTP methods.

## Features

- **HTTP Methods**: GET, POST, PUT, DELETE support
- **Authentication**: Bearer token and custom header support
- **Error Handling**: Comprehensive error logging and handling
- **Type Safety**: Full TypeScript support
- **Testing**: Built-in connection testing

## Configuration

\`\`\`typescript
const connector = new RestApiConnector({
  baseUrl: 'https://your-api.com',
  apiKey: 'your-api-key',
  headers: {
    'X-Custom-Header': 'value'
  }
});
\`\`\`

## Usage Examples

### Fetching Data
\`\`\`typescript
const data = await connector.get('/endpoint', { param: 'value' });
\`\`\`

### Creating Records
\`\`\`typescript
const result = await connector.post('/endpoint', { data: 'value' });
\`\`\`

### Testing Connection
\`\`\`typescript
const test = await connector.testConnection();
console.log(test.success ? 'Connected!' : 'Failed to connect');
\`\`\`

## Installation

1. Copy the connector code to your project
2. Install dependencies: \`npm install axios\`
3. Configure with your API details
4. Start making requests!

## Support

For issues or questions, contact the connector author or visit our community forum.`
  },
  // Add more connectors as needed
  2: {
    id: 2,
    name: "Webhook Listener",
    author: "Elite Auto Group",
    description: "Webhook endpoint for receiving real-time data from external systems",
    category: "Webhook",
    downloads: 892,
    stars: 67,
    forks: 15,
    lastUpdated: "2024-01-12",
    version: "1.1.0",
    tags: ["Webhook", "Real-time", "Events"],
    code: "// Webhook Listener code would go here...",
    documentation: "# Webhook Listener Documentation..."
  }
};

export default function ConnectorDetailPage() {
  const params = useParams();
  const connectorId = parseInt(params.id as string);
  const connector = connectorData[connectorId as keyof typeof connectorData];
  const [activeTab, setActiveTab] = useState<'code' | 'docs'>('code');
  const [copied, setCopied] = useState(false);

  if (!connector) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container px-4 py-16 mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Connector Not Found</h1>
          <p className="text-muted-foreground mb-8">The connector you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/connectors">Back to Connectors</Link>
          </Button>
        </div>
      </div>
    );
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(connector.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/connectors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Connectors
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{connector.name}</h1>
              <p className="text-muted-foreground mb-4">{connector.description}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>by <span className="font-medium">{connector.author}</span></span>
                <span>•</span>
                <span>v{connector.version}</span>
                <span>•</span>
                <span>Updated {new Date(connector.lastUpdated).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="btn-gradient">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline">
                <GitFork className="w-4 h-4 mr-2" />
                Fork
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="flex gap-1 mb-6 bg-muted p-1 rounded-lg w-fit">
              <button
                onClick={() => setActiveTab('code')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'code' 
                    ? 'bg-background text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Code
              </button>
              <button
                onClick={() => setActiveTab('docs')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'docs' 
                    ? 'bg-background text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Documentation
              </button>
            </div>

            {/* Content */}
            <Card className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{activeTab === 'code' ? 'Source Code' : 'Documentation'}</CardTitle>
                {activeTab === 'code' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {activeTab === 'code' ? (
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{connector.code}</code>
                  </pre>
                ) : (
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm">{connector.documentation}</pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Downloads</span>
                  </div>
                  <span className="font-medium">{connector.downloads.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Stars</span>
                  </div>
                  <span className="font-medium">{connector.stars}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitFork className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Forks</span>
                  </div>
                  <span className="font-medium">{connector.forks}</span>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {connector.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Category */}
            <Card>
              <CardHeader>
                <CardTitle>Category</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="outline">{connector.category}</Badge>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Star className="w-4 h-4 mr-2" />
                  Star this connector
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Eye className="w-4 h-4 mr-2" />
                  Watch for updates
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Report an issue
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
