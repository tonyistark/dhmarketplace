-- Dealer Marketplace Database Schema
-- Minimal viable schema for MVP

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Dealers table
CREATE TABLE dealers (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  tier VARCHAR(50) DEFAULT 'basic',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Vendors table (for app publishers)
CREATE TABLE vendors (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  company VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Apps table
CREATE TABLE apps (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price_monthly DECIMAL(10,2),
  vendor_id INTEGER REFERENCES vendors(id),
  logo_url VARCHAR(500),
  screenshots JSONB,
  features JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- App installations
CREATE TABLE installations (
  dealer_id INTEGER REFERENCES dealers(id),
  app_id INTEGER REFERENCES apps(id),
  installed_at TIMESTAMP DEFAULT NOW(),
  status VARCHAR(50) DEFAULT 'active',
  config JSONB,
  PRIMARY KEY(dealer_id, app_id)
);

-- App reviews
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  app_id INTEGER REFERENCES apps(id),
  dealer_id INTEGER REFERENCES dealers(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Connectors table
CREATE TABLE connectors (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50), -- 'rest-api', 'webhook', 'database', etc.
  config_schema JSONB,
  code_url VARCHAR(500),
  template_code TEXT,
  created_by INTEGER REFERENCES dealers(id),
  is_public BOOLEAN DEFAULT false,
  downloads INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Data products table
CREATE TABLE data_products (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  provider_id INTEGER REFERENCES dealers(id),
  category VARCHAR(100),
  price_per_call DECIMAL(10,4),
  sample_data JSONB,
  schema_definition JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Data subscriptions
CREATE TABLE data_subscriptions (
  id SERIAL PRIMARY KEY,
  subscriber_id INTEGER REFERENCES dealers(id),
  data_product_id INTEGER REFERENCES data_products(id),
  subscription_type VARCHAR(50) DEFAULT 'pay-per-use',
  monthly_limit INTEGER,
  calls_made INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(subscriber_id, data_product_id)
);

-- Usage tracking for data products
CREATE TABLE data_usage (
  id SERIAL PRIMARY KEY,
  subscription_id INTEGER REFERENCES data_subscriptions(id),
  calls_count INTEGER DEFAULT 1,
  cost DECIMAL(10,4),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Billing/Payments table
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  dealer_id INTEGER REFERENCES dealers(id),
  amount DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'USD',
  type VARCHAR(50), -- 'app_subscription', 'data_usage', etc.
  reference_id INTEGER, -- app_id or data_product_id
  stripe_payment_id VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample data
INSERT INTO vendors (name, email, company) VALUES 
('TechCorp Solutions', 'contact@techcorp.com', 'TechCorp Inc.'),
('AutoSoft Systems', 'info@autosoft.com', 'AutoSoft LLC'),
('DataFlow Analytics', 'sales@dataflow.com', 'DataFlow Corp');

INSERT INTO dealers (name, email, tier) VALUES 
('Johnson Motors', 'manager@johnsonmotors.com', 'premium'),
('Elite Auto Group', 'admin@eliteauto.com', 'basic'),
('City Motors', 'contact@citymotors.com', 'premium'),
('Sunset Dealership', 'info@sunsetdealer.com', 'basic'),
('Metro Auto Sales', 'sales@metroauto.com', 'premium');

INSERT INTO apps (name, description, category, price_monthly, vendor_id, features) VALUES 
('DMS Pro', 'Complete Dealer Management System with inventory, sales, and service tracking', 'DMS', 299.00, 1, '["Inventory Management", "Sales Tracking", "Service Scheduling", "Reporting"]'),
('CRM Cloud', 'Customer Relationship Management for automotive dealers', 'CRM', 199.00, 2, '["Lead Management", "Customer Database", "Follow-up Automation", "Analytics"]'),
('QuickFinance', 'Financing and loan management system', 'Finance', 399.00, 1, '["Loan Processing", "Credit Checks", "Payment Tracking", "Compliance"]'),
('ServicePro', 'Service department management and scheduling', 'Service', 149.00, 3, '["Appointment Scheduling", "Work Order Management", "Parts Inventory", "Technician Tracking"]'),
('MarketingHub', 'Digital marketing automation for dealers', 'Marketing', 249.00, 2, '["Email Campaigns", "Social Media Management", "Lead Generation", "ROI Tracking"]');

INSERT INTO connectors (name, description, type, created_by, is_public, template_code) VALUES 
('REST API Connector', 'Generic REST API integration template', 'rest-api', 1, true, 
'export class RESTConnector {
  constructor(config) {
    this.apiUrl = config.apiUrl;
    this.apiKey = config.apiKey;
  }
  
  async fetchData() {
    const response = await fetch(this.apiUrl, {
      headers: { "X-API-Key": this.apiKey }
    });
    return response.json();
  }
}'),
('Webhook Listener', 'Webhook endpoint for receiving data', 'webhook', 1, true,
'export class WebhookConnector {
  constructor(config) {
    this.endpoint = config.endpoint;
    this.secret = config.secret;
  }
  
  validateSignature(payload, signature) {
    // Implement signature validation
    return true;
  }
}'),
('Database Sync', 'Database synchronization connector', 'database', 2, true,
'export class DatabaseConnector {
  constructor(config) {
    this.connectionString = config.connectionString;
    this.table = config.table;
  }
  
  async syncData(data) {
    // Implement database sync logic
    return true;
  }
}');

INSERT INTO data_products (name, description, provider_id, category, price_per_call, sample_data) VALUES 
('Market Trends Data', 'Regional automotive market trends and pricing data', 1, 'Market Intelligence', 0.50, 
'{"region": "Northeast", "avg_price": 28500, "inventory_days": 45, "top_models": ["Honda Civic", "Toyota Camry"]}'),
('Service Benchmarks', 'Industry service department performance benchmarks', 3, 'Operations', 0.25,
'{"avg_service_time": 2.5, "customer_satisfaction": 4.2, "revenue_per_ro": 450}'),
('Financing Rates', 'Current automotive financing rates by credit tier', 5, 'Finance', 0.75,
'{"prime_rate": 3.5, "subprime_rate": 8.2, "avg_term": 72, "approval_rate": 0.85}');

-- Create indexes for better performance
CREATE INDEX idx_apps_category ON apps(category);
CREATE INDEX idx_apps_vendor ON apps(vendor_id);
CREATE INDEX idx_installations_dealer ON installations(dealer_id);
CREATE INDEX idx_installations_app ON installations(app_id);
CREATE INDEX idx_reviews_app ON reviews(app_id);
CREATE INDEX idx_data_usage_subscription ON data_usage(subscription_id);
CREATE INDEX idx_payments_dealer ON payments(dealer_id);
