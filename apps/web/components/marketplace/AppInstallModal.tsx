"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Settings, TestTube, Download, X } from "lucide-react";
import { dataService, type AppType } from "@/lib/data-service";

interface AppInstallModalProps {
  app: AppType | null;
  isOpen: boolean;
  onClose: () => void;
  onInstallComplete: () => void;
}

type InstallStep = 'install' | 'configure' | 'testing' | 'complete';

interface RouteOneConfig {
  apiKey: string;
  dealerId: string;
}

interface CapitalOneMlpConfig {
  clientId: string;
  clientSecret: string;
  environment: 'sandbox' | 'production';
  webhookUrl: string;
  riskThreshold: number;
}

export function AppInstallModal({ app, isOpen, onClose, onInstallComplete }: AppInstallModalProps) {
  const [step, setStep] = useState<InstallStep>('install');
  const [loading, setLoading] = useState(false);
  const [routeOneConfig, setRouteOneConfig] = useState<RouteOneConfig>({
    apiKey: '',
    dealerId: ''
  });
  const [capitalOneConfig, setCapitalOneConfig] = useState<CapitalOneMlpConfig>({
    clientId: '',
    clientSecret: '',
    environment: 'sandbox',
    webhookUrl: '',
    riskThreshold: 75
  });

  if (!isOpen || !app) return null;

  const handleInstall = async () => {
    setLoading(true);
    try {
      // Simulate installation
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep('configure');
    } catch (error) {
      console.error('Installation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfigure = async () => {
    setLoading(true);
    try {
      const config = app.name === 'Route One' ? routeOneConfig : capitalOneConfig;
      
      // Install the app with configuration
      await dataService.installApp(app.id, config);
      
      setStep('testing');
      
      // Simulate testing
      setTimeout(() => {
        setStep('complete');
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Configuration failed:', error);
      setLoading(false);
    }
  };

  const handleComplete = () => {
    onInstallComplete();
    onClose();
    // Reset state
    setStep('install');
    setRouteOneConfig({ apiKey: '', dealerId: '' });
    setCapitalOneConfig({
      clientId: '',
      clientSecret: '',
      environment: 'sandbox',
      webhookUrl: '',
      riskThreshold: 75
    });
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-8 mb-8">
      {/* Install Step */}
      <div className={`flex items-center space-x-2 ${
        step === 'install' ? 'text-blue-600' : 
        ['configure', 'testing', 'complete'].includes(step) ? 'text-green-600' : 'text-gray-400'
      }`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          step === 'install' ? 'bg-blue-100 text-blue-600' : 
          ['configure', 'testing', 'complete'].includes(step) ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
        }`}>
          {['configure', 'testing', 'complete'].includes(step) ? <CheckCircle className="w-4 h-4" /> : <Download className="w-4 h-4" />}
        </div>
        <span className="text-sm font-medium">Install</span>
      </div>

      {/* Configure Step */}
      <div className={`flex items-center space-x-2 ${
        step === 'configure' ? 'text-blue-600' : 
        ['testing', 'complete'].includes(step) ? 'text-green-600' : 'text-gray-400'
      }`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          step === 'configure' ? 'bg-blue-100 text-blue-600' : 
          ['testing', 'complete'].includes(step) ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
        }`}>
          {['testing', 'complete'].includes(step) ? <CheckCircle className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
        </div>
        <span className="text-sm font-medium">Configure</span>
      </div>

      {/* Testing Step */}
      <div className={`flex items-center space-x-2 ${
        step === 'testing' ? 'text-blue-600' : 
        step === 'complete' ? 'text-green-600' : 'text-gray-400'
      }`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          step === 'testing' ? 'bg-blue-100 text-blue-600' : 
          step === 'complete' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
        }`}>
          {step === 'complete' ? <CheckCircle className="w-4 h-4" /> : <TestTube className="w-4 h-4" />}
        </div>
        <span className="text-sm font-medium">Test</span>
      </div>

      {/* Complete Step */}
      <div className={`flex items-center space-x-2 ${
        step === 'complete' ? 'text-green-600' : 'text-gray-400'
      }`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          step === 'complete' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
        }`}>
          <CheckCircle className="w-4 h-4" />
        </div>
        <span className="text-sm font-medium">Complete</span>
      </div>
    </div>
  );

  const renderRouteOneConfig = () => (
    <div className="space-y-4">
      <div>
        <label htmlFor="apiKey" className="block text-sm font-medium mb-1">API Key</label>
        <Input
          id="apiKey"
          type="password"
          value={routeOneConfig.apiKey}
          onChange={(e) => setRouteOneConfig(prev => ({ ...prev, apiKey: e.target.value }))}
          placeholder="Enter your Route One API key"
        />
      </div>
      <div>
        <label htmlFor="dealerId" className="block text-sm font-medium mb-1">Dealer ID</label>
        <Input
          id="dealerId"
          value={routeOneConfig.dealerId}
          onChange={(e) => setRouteOneConfig(prev => ({ ...prev, dealerId: e.target.value }))}
          placeholder="Enter your dealer ID"
        />
      </div>
    </div>
  );

  const renderCapitalOneConfig = () => (
    <div className="space-y-4">
      <div>
        <label htmlFor="clientId" className="block text-sm font-medium mb-1">Client ID</label>
        <Input
          id="clientId"
          value={capitalOneConfig.clientId}
          onChange={(e) => setCapitalOneConfig(prev => ({ ...prev, clientId: e.target.value }))}
          placeholder="Enter your client ID"
        />
      </div>
      <div>
        <label htmlFor="clientSecret" className="block text-sm font-medium mb-1">Client Secret</label>
        <Input
          id="clientSecret"
          type="password"
          value={capitalOneConfig.clientSecret}
          onChange={(e) => setCapitalOneConfig(prev => ({ ...prev, clientSecret: e.target.value }))}
          placeholder="Enter your client secret"
        />
      </div>
      <div>
        <label htmlFor="environment" className="block text-sm font-medium mb-1">Environment</label>
        <select
          id="environment"
          value={capitalOneConfig.environment}
          onChange={(e) => setCapitalOneConfig(prev => ({ ...prev, environment: e.target.value as 'sandbox' | 'production' }))}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="sandbox">Sandbox</option>
          <option value="production">Production</option>
        </select>
      </div>
      <div>
        <label htmlFor="webhookUrl" className="block text-sm font-medium mb-1">Webhook URL</label>
        <Input
          id="webhookUrl"
          value={capitalOneConfig.webhookUrl}
          onChange={(e) => setCapitalOneConfig(prev => ({ ...prev, webhookUrl: e.target.value }))}
          placeholder="https://your-domain.com/webhook"
        />
      </div>
      <div>
        <label htmlFor="riskThreshold" className="block text-sm font-medium mb-1">Risk Threshold (%)</label>
        <Input
          id="riskThreshold"
          type="number"
          min="0"
          max="100"
          value={capitalOneConfig.riskThreshold}
          onChange={(e) => setCapitalOneConfig(prev => ({ ...prev, riskThreshold: parseInt(e.target.value) || 0 }))}
        />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Install {app.name}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-6">
          {step === 'install' && (
            <Card>
              <CardHeader>
                <CardTitle>Ready to Install</CardTitle>
                <CardDescription>
                  Install {app.name} to start using its features in your dealership.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-bold">{app.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{app.name}</h3>
                    <p className="text-sm text-gray-600">{app.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant="secondary">{app.category}</Badge>
                      <span className="text-sm font-medium">${app.price_monthly}/month</span>
                    </div>
                  </div>
                </div>
                <Button onClick={handleInstall} disabled={loading} className="w-full">
                  {loading ? 'Installing...' : 'Install App'}
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 'configure' && (
            <Card>
              <CardHeader>
                <CardTitle>Configure {app.name}</CardTitle>
                <CardDescription>
                  Set up your {app.name} integration with the required configuration.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {app.name === 'Route One' ? renderRouteOneConfig() : renderCapitalOneConfig()}
                <div className="flex space-x-2 mt-6">
                  <Button onClick={() => setStep('install')} variant="outline">
                    Back
                  </Button>
                  <Button onClick={handleConfigure} disabled={loading} className="flex-1">
                    {loading ? 'Configuring...' : 'Save Configuration'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 'testing' && (
            <Card>
              <CardHeader>
                <CardTitle>Testing Connection</CardTitle>
                <CardDescription>
                  We're testing your {app.name} configuration to ensure everything works correctly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span>Testing API connection...</span>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 'complete' && (
            <Card>
              <CardHeader>
                <CardTitle>Installation Complete!</CardTitle>
                <CardDescription>
                  {app.name} has been successfully installed and configured.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">
                    {app.name} is ready to use!
                  </p>
                  <p className="text-gray-600 mb-6">
                    You can now access {app.name} from your DMS dashboard.
                  </p>
                  <div className="flex space-x-2">
                    <Button onClick={handleComplete} className="flex-1">
                      Go to Dashboard
                    </Button>
                    <Button onClick={onClose} variant="outline">
                      Close
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
