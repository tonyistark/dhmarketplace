// Types
export interface AppType {
  id: number;
  name: string;
  description: string;
  category: string;
  vendor_name: string;
  price_monthly: number;
  avg_rating: number;
  review_count: number;
  downloads: number;
  logo_url: string;
  features: string[];
  created_at: string;
  updated_at: string;
  is_featured: boolean;
  status: string;
}

export interface ConnectorType {
  id: number;
  name: string;
  description: string;
  type: string;
  category: string;
  creator_name: string;
  downloads: number;
  avg_rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
  is_public: boolean;
  integrations: string[];
  status: string;
}

export interface MyConnectorType {
  id: number;
  name: string;
  description: string;
  type: string;
  is_public: boolean;
  downloads: number;
  created_at: string;
  status: string;
  category: string;
  integrations: string[];
}

export interface DataProductType {
  id: number;
  name: string;
  description: string;
  category: string;
  provider_name: string;
  price_monthly: number;
  avg_rating: number;
  review_count: number;
  subscribers: number;
  data_points: number;
  update_frequency: string;
  created_at: string;
  updated_at: string;
  is_featured: boolean;
  status: string;
  sample_data: Record<string, number>;
}

export interface UserType {
  id: number;
  email: string;
  name: string;
  role: string;
  dealership?: string;
  company?: string;
  created_at: string;
  last_login: string;
  status: string;
  subscription_tier: string;
}

export interface InstalledApp {
  id: number;
  app_id: number;
  app_name: string;
  installed_at: string;
  status: 'active' | 'inactive' | 'configuring';
  configuration?: any;
}

// Mock data - cast to proper types
let installedAppsData: InstalledApp[] = [
  {
    id: 1,
    app_id: 3,
    app_name: "Route One",
    status: "active",
    installed_at: "2024-01-15T10:30:00Z",
    configuration: {
      apiKey: "ro_test_key_123",
      dealerId: "DEALER001",
      tier: "premium"
    }
  },
  {
    id: 2,
    app_id: 1,
    app_name: "Apex",
    status: "active",
    installed_at: "2024-01-20T14:15:00Z",
    configuration: {
      apiKey: "apex_key_456",
      dealerId: "DEALER001"
    }
  },
  {
    id: 3,
    app_id: 2,
    app_name: "Capital One MLP",
    status: "active",
    installed_at: "2024-01-25T09:45:00Z",
    configuration: {
      clientId: "cap1_client_789",
      clientSecret: "cap1_secret_xyz",
      environment: "production",
      webhookUrl: "https://dealer.com/webhook",
      riskThreshold: 75
    }
  }
];
const appsData: AppType[] = [
  {
    "id": 1,
    "name": "Apex",
    "description": "Complete inventory management and customer relationship platform for automotive dealers",
    "category": "Inventory",
    "vendor_name": "AutoTech Solutions",
    "price_monthly": 299.99,
    "avg_rating": 4.8,
    "review_count": 156,
    "downloads": 2847,
    "logo_url": "/images/apps/dealersync-pro.png",
    "features": ["Inventory Management", "Customer CRM", "Sales Analytics", "Service Scheduling"],
    "created_at": "2024-01-15T00:00:00Z",
    "updated_at": "2024-01-20T00:00:00Z",
    "is_featured": true,
    "status": "active"
  },
  {
    "id": 2,
    "name": "Capital One MLP",
    "description": "Comprehensive multi-lender platform connecting dealers to a network of automotive lenders for competitive financing options, real-time rate comparison, and streamlined approval processes",
    "category": "Financing",
    "vendor_name": "Capital One",
    "price_monthly": 199.99,
    "avg_rating": 4.2,
    "review_count": 89,
    "downloads": 1523,
    "logo_url": "/images/apps/crm-cloud.png",
    "features": ["Multi-lender Comparison", "Real-time Rate Matching", "Automated Underwriting", "Lender Network Access"],
    "created_at": "2024-01-10T00:00:00Z",
    "updated_at": "2024-01-18T00:00:00Z",
    "is_featured": false,
    "status": "active"
  },
  {
    "id": 3,
    "name": "Route One",
    "description": "Advanced financing solutions with real-time credit analysis and deal structuring for automotive dealers",
    "category": "Financing",
    "vendor_name": "Route One Solutions",
    "price_monthly": 349.99,
    "avg_rating": 4.8,
    "review_count": 189,
    "downloads": 2156,
    "logo_url": "/images/apps/route-one.png",
    "features": ["Real-time Credit Analysis", "Advanced Financing Options", "Deal Structuring", "Rate Optimization", "Extended Terms"],
    "created_at": "2024-01-12T00:00:00Z",
    "updated_at": "2024-01-22T00:00:00Z",
    "is_featured": true,
    "status": "active"
  }
];

const connectorsData: ConnectorType[] = [
  {
    "id": 1,
    "name": "Reynolds & Reynolds DMS Connector",
    "description": "Direct integration with Reynolds & Reynolds DMS for seamless data synchronization and workflow automation",
    "type": "rest-api",
    "category": "DMS Integration",
    "creator_name": "Reynolds & Reynolds",
    "downloads": 245,
    "avg_rating": 4.8,
    "review_count": 23,
    "created_at": "2024-01-15T00:00:00Z",
    "updated_at": "2024-01-20T00:00:00Z",
    "is_public": true,
    "integrations": ["ERA", "POWER", "docuPAD"],
    "status": "active"
  }
];

const myConnectorsData: MyConnectorType[] = [
  {
    "id": 1,
    "name": "CDK Global DMS Bridge",
    "description": "Seamlessly integrate CDK Global DMS with third-party applications for real-time data synchronization",
    "type": "rest-api",
    "is_public": true,
    "downloads": 45,
    "created_at": "2024-01-15",
    "status": "published",
    "category": "DMS Integration",
    "integrations": ["CDK Drive", "Fortellis", "ADP"]
  },
  {
    "id": 2,
    "name": "AutoTrader Inventory Sync",
    "description": "Automatically sync vehicle inventory and pricing with AutoTrader listings in real-time",
    "type": "webhook",
    "is_public": true,
    "downloads": 32,
    "created_at": "2024-01-10",
    "status": "published",
    "category": "Inventory",
    "integrations": ["AutoTrader", "Cars.com", "CarGurus"]
  },
  {
    "id": 3,
    "name": "Tekion Service Connector",
    "description": "Connect service appointments and customer history between Tekion DMS and service platforms",
    "type": "database",
    "is_public": false,
    "downloads": 0,
    "created_at": "2024-01-05",
    "status": "draft",
    "category": "Service",
    "integrations": ["Tekion", "AutoVitals", "Mitchell1"]
  },
  {
    "id": 4,
    "name": "DealerSocket CRM Integration",
    "description": "Advanced connector for syncing customer data between DealerSocket CRM and multiple platforms",
    "type": "rest-api",
    "is_public": false,
    "downloads": 0,
    "created_at": "2024-01-02",
    "status": "testing",
    "category": "CRM",
    "integrations": ["DealerSocket", "VinSolutions", "Eleads"]
  },
  {
    "id": 5,
    "name": "vAuto Inventory Manager",
    "description": "Processes and optimizes inventory data for vAuto pricing and market analysis tools",
    "type": "webhook",
    "is_public": false,
    "downloads": 0,
    "created_at": "2024-01-08",
    "status": "draft",
    "category": "Inventory",
    "integrations": ["vAuto", "Manheim", "ADESA"]
  }
];

const dataProductsData: DataProductType[] = [
  {
    "id": 1,
    "name": "Vehicle Market Analytics",
    "description": "Comprehensive market data and pricing analytics for automotive inventory management",
    "category": "Market Data",
    "provider_name": "AutoData Corp",
    "price_monthly": 499.99,
    "avg_rating": 4.9,
    "review_count": 87,
    "subscribers": 1234,
    "data_points": 50000000,
    "update_frequency": "Real-time",
    "created_at": "2024-01-15T00:00:00Z",
    "updated_at": "2024-01-20T00:00:00Z",
    "is_featured": true,
    "status": "active",
    "sample_data": {
      "vehicle_valuations": 15000000,
      "market_trends": 2500000,
      "pricing_history": 8000000
    }
  }
];

const usersData: UserType[] = [
  {
    "id": 1,
    "email": "john.doe@metroauto.com",
    "name": "John Doe",
    "role": "dealer_admin",
    "dealership": "Metro Auto Sales",
    "created_at": "2024-01-01T00:00:00Z",
    "last_login": "2024-01-22T10:30:00Z",
    "status": "active",
    "subscription_tier": "premium"
  }
];

// Data Service Class
class DataService {
  private apps: AppType[] = appsData;
  private connectors: ConnectorType[] = connectorsData;
  private dataProducts: DataProductType[] = dataProductsData;
  private myConnectors: MyConnectorType[] = myConnectorsData;
  private users: UserType[] = usersData;

  // Apps
  async getApps(): Promise<AppType[]> {
    return this.apps;
  }

  async getApp(id: number): Promise<AppType | null> {
    return this.apps.find(app => app.id === id) || null;
  }

  async getAppsByCategory(category: string): Promise<AppType[]> {
    return this.apps.filter(app => app.category === category);
  }

  async getFeaturedApps(): Promise<AppType[]> {
    return this.apps.filter(app => app.is_featured);
  }

  // Connectors
  async getConnectors(): Promise<ConnectorType[]> {
    return this.connectors;
  }

  async getConnector(id: number): Promise<ConnectorType | null> {
    return this.connectors.find(connector => connector.id === id) || null;
  }

  async getConnectorsByCategory(category: string): Promise<ConnectorType[]> {
    return this.connectors.filter(connector => connector.category === category);
  }

  // My Connectors
  async getMyConnectors(): Promise<MyConnectorType[]> {
    return [...this.myConnectors];
  }

  async getMyConnector(id: number): Promise<MyConnectorType | null> {
    return this.myConnectors.find(connector => connector.id === id) || null;
  }

  async updateMyConnector(id: number, updates: Partial<MyConnectorType>): Promise<MyConnectorType | null> {
    const index = this.myConnectors.findIndex(connector => connector.id === id);
    if (index === -1) return null;
    
    this.myConnectors[index] = { ...this.myConnectors[index], ...updates } as MyConnectorType;
    return this.myConnectors[index];
  }

  async deleteMyConnector(id: number): Promise<boolean> {
    const index = this.myConnectors.findIndex(connector => connector.id === id);
    if (index === -1) return false;
    
    this.myConnectors.splice(index, 1);
    return true;
  }

  async createMyConnector(connector: Omit<MyConnectorType, 'id'>): Promise<MyConnectorType> {
    const newId = Math.max(...this.myConnectors.map(c => c.id)) + 1;
    const newConnector: MyConnectorType = { id: newId, ...connector };
    this.myConnectors.push(newConnector);
    return newConnector;
  }

  // Data Products
  async getDataProducts(): Promise<DataProductType[]> {
    return this.dataProducts;
  }

  async getDataProduct(id: number): Promise<DataProductType | null> {
    return this.dataProducts.find(product => product.id === id) || null;
  }

  async getDataProductsByCategory(category: string): Promise<DataProductType[]> {
    return this.dataProducts.filter(product => product.category === category);
  }

  async getFeaturedDataProducts(): Promise<DataProductType[]> {
    return this.dataProducts.filter(product => product.is_featured);
  }

  // User methods
  async getUsers(): Promise<UserType[]> {
    return [...usersData];
  }

  // Installed Apps methods
  async getInstalledApps(): Promise<InstalledApp[]> {
    return [...installedAppsData];
  }

  async installApp(appId: number, configuration?: any): Promise<InstalledApp> {
    const app = appsData.find(a => a.id === appId);
    if (!app) throw new Error('App not found');
    
    const installedApp: InstalledApp = {
      id: Date.now(),
      app_id: appId,
      app_name: app.name,
      // dealer_id removed as it's not in InstalledApp interface
      installed_at: new Date().toISOString(),
      status: configuration ? 'active' : 'configuring',
      configuration
    };
    
    installedAppsData.push(installedApp);
    return installedApp;
  }

  async updateAppConfiguration(installedAppId: number, configuration: any): Promise<InstalledApp> {
    const app = installedAppsData.find((a: InstalledApp) => a.id === installedAppId);
    if (!app) throw new Error('Installed app not found');
    
    app.configuration = configuration;
    app.status = 'active';
    return app;
  }

  async uninstallApp(installedAppId: number): Promise<void> {
    const index = installedAppsData.findIndex(a => a.id === installedAppId);
    if (index === -1) throw new Error('Installed app not found');
    installedAppsData.splice(index, 1);
  }

  async getUser(id: number): Promise<UserType | null> {
    return this.users.find(user => user.id === id) || null;
  }

  async getCurrentUser(): Promise<UserType | null> {
    // Return the first user as the "current" user for demo purposes
    return this.users[0] || null;
  }

  // Dashboard Stats
  async getDashboardStats() {
    const currentUser = await this.getCurrentUser();
    if (!currentUser) return null;

    return {
      totalApps: this.apps.length,
      installedApps: 3, // Mock installed count
      totalConnectors: this.connectors.length,
      myConnectors: this.myConnectors.length,
      totalDataProducts: this.dataProducts.length,
      subscribedDataProducts: 2, // Mock subscribed count
      totalDownloads: this.myConnectors.reduce((sum, c) => sum + c.downloads, 0),
      monthlyRevenue: 1250.00 // Mock revenue
    };
  }
}

// Export singleton instance
export const dataService = new DataService();

// Export types for use in components
export type { 
  AppType as App, 
  ConnectorType as Connector, 
  MyConnectorType as MyConnector, 
  DataProductType as DataProduct, 
  UserType as User 
};
