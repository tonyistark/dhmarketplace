"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock, AlertCircle, TrendingUp, DollarSign, Car, User, Calendar, Target, Zap, Trophy, Users, Brain, BarChart3, Lightbulb, Star, Award, Crown, Medal, Settings, ExternalLink, Trash2 } from "lucide-react";
import { dataService, type InstalledApp } from "@/lib/data-service";
import { AppUninstallDialog } from "@/components/marketplace/AppUninstallDialog";

// Mock customer data
const mockCustomer = {
  id: 1,
  name: "John Smith",
  email: "john.smith@email.com",
  phone: "(555) 123-4567",
  address: "123 Main St, Anytown, ST 12345",
  creditScore: 720,
  status: "qualified"
};

// Types
interface Vehicle {
  id: number;
  year: number;
  make: string;
  model: string;
  price: number;
  stock: string;
  mileage: number;
  condition: string;
}

// Mock vehicle data
const mockVehicles: Vehicle[] = [
  { id: 1, year: 2023, make: "Toyota", model: "Camry", stock: "T123", price: 28500, mileage: 15000, condition: "Certified Pre-Owned" },
  { id: 2, year: 2022, make: "Honda", model: "Accord", stock: "H456", price: 26800, mileage: 22000, condition: "Used" },
  { id: 3, year: 2023, make: "Ford", model: "F-150", stock: "F789", price: 35200, mileage: 8500, condition: "New" },
  { id: 4, year: 2018, make: "Chevrolet", model: "Malibu", stock: "C890", price: 18900, mileage: 89000, condition: "Used" }
];

// AI Deal Scoring Engine
const calculateDealScore = (customer: any, vehicle: Vehicle | null, dealData: any) => {
  if (!vehicle) return 0;
  
  let score = 50; // Base score
  
  // Credit score impact (30% weight)
  if (customer.creditScore >= 750) score += 25;
  else if (customer.creditScore >= 700) score += 20;
  else if (customer.creditScore >= 650) score += 10;
  else score -= 10;
  
  // Down payment impact (20% weight)
  const downPaymentRatio = dealData.downPayment / vehicle.price;
  if (downPaymentRatio >= 0.2) score += 15;
  else if (downPaymentRatio >= 0.1) score += 10;
  else score += 5;
  
  // Vehicle age/condition impact (15% weight)
  if (vehicle.condition === "New") score += 10;
  else if (vehicle.condition === "Certified Pre-Owned") score += 8;
  else score += 5;
  
  // Market factors (20% weight)
  const marketDemand = 12; // Simulated market data
  score += marketDemand;
  
  // Time factors (15% weight)
  const timeBonus = 8; // Simulated urgency factors
  score += timeBonus;
  
  return Math.min(100, Math.max(0, Math.round(score)));
};

// Gamification System
const achievements = [
  { id: 1, name: "Deal Closer", description: "Close 5 deals this month", progress: 3, target: 5, icon: Target, unlocked: false },
  { id: 2, name: "Speed Demon", description: "Complete deal in under 2 hours", progress: 1, target: 1, icon: Zap, unlocked: true },
  { id: 3, name: "Customer Champion", description: "Achieve 95% satisfaction", progress: 94, target: 95, icon: Trophy, unlocked: false },
  { id: 4, name: "Team Player", description: "Collaborate on 10 deals", progress: 7, target: 10, icon: Users, unlocked: false }
];

const leaderboard = [
  { rank: 1, name: "Sarah Johnson", deals: 23, revenue: 485000, badge: "👑" },
  { rank: 2, name: "Mike Chen", deals: 21, revenue: 442000, badge: "🥈" },
  { rank: 3, name: "You", deals: 18, revenue: 398000, badge: "🥉" },
  { rank: 4, name: "Lisa Rodriguez", deals: 16, revenue: 356000, badge: "⭐" },
  { rank: 5, name: "David Kim", deals: 14, revenue: 312000, badge: "💎" }
];

// Predictive Workflow Suggestions
const getWorkflowSuggestions = (currentStep: number, dealScore: number, customer: any) => {
  const suggestions = [];
  
  if (dealScore > 80) {
    suggestions.push({
      type: "success",
      message: "High probability deal! Consider expediting financing approval.",
      action: "Fast-track to F&I",
      icon: Zap
    });
  } else if (dealScore < 40) {
    suggestions.push({
      type: "warning",
      message: "Deal needs attention. Consider alternative financing options.",
      action: "Explore sub-prime lenders",
      icon: AlertCircle
    });
  }
  
  if (currentStep === 2 && customer.creditScore > 750) {
    suggestions.push({
      type: "info",
      message: "Excellent credit customer. Highlight premium vehicles and extended warranties.",
      action: "Show premium inventory",
      icon: Star
    });
  }
  
  return suggestions;
};

// Real-time Analytics Data
const analyticsData = {
  dealVelocity: {
    current: 2.3,
    target: 2.0,
    trend: "up",
    change: "+15%"
  },
  conversionRate: {
    current: 68,
    target: 65,
    trend: "up",
    change: "+3%"
  },
  avgDealSize: {
    current: 32500,
    target: 30000,
    trend: "up",
    change: "+8%"
  },
  customerSatisfaction: {
    current: 4.7,
    target: 4.5,
    trend: "up",
    change: "+0.2"
  }
};

export default function DMSPage() {
  const [currentStep, setCurrentStep] = useState(2);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [dealData, setDealData] = useState({
    downPayment: 5000,
    tradeValue: 8000,
    financeTerm: 60,
    apr: 4.9
  });
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showGamification, setShowGamification] = useState(false);
  const [collaborators, setCollaborators] = useState([
    { id: 1, name: "Mike (Finance)", status: "online", avatar: "M" },
    { id: 2, name: "Sarah (Manager)", status: "away", avatar: "S" }
  ]);
  const [installedApps, setInstalledApps] = useState<InstalledApp[]>([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [uninstallApp, setUninstallApp] = useState<InstalledApp | null>(null);
  const [isUninstalling, setIsUninstalling] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const loadInstalledApps = async () => {
      try {
        const apps = await dataService.getInstalledApps();
        setInstalledApps(apps);
      } catch (error) {
        console.error('Failed to load installed apps:', error);
      } finally {
        setLoadingApps(false);
      }
    };

    loadInstalledApps();
  }, []);

  const handleUninstallApp = async () => {
    if (!uninstallApp) return;
    
    setIsUninstalling(true);
    try {
      await dataService.uninstallApp(uninstallApp.id);
      setInstalledApps(prev => prev.filter(app => app.id !== uninstallApp.id));
      setUninstallApp(null);
    } catch (error) {
      console.error('Failed to uninstall app:', error);
    } finally {
      setIsUninstalling(false);
    }
  };

  // Check for installed apps (only after client-side hydration)
  const isRouteOneInstalled = isClient && installedApps.some(app => app.app_name === "Route One" && app.status === "active");
  const isCapitalOneInstalled = isClient && installedApps.some(app => app.app_name === "Capital One MLP" && app.status === "active");

  const baseSteps = [
    { id: 1, name: "Customer Intake", status: "completed" },
    { id: 2, name: "Vehicle Selection", status: currentStep >= 2 ? "current" : "pending" },
    { id: 3, name: "Trade Appraisal", status: currentStep >= 3 ? "current" : "pending" },
    { id: 4, name: "Financing", status: currentStep >= 4 ? "current" : "pending" },
    ...(isCapitalOneInstalled ? [{ id: 5, name: "Multi-lender Platform", status: currentStep >= 5 ? "current" : "pending" }] : []),
    { id: isCapitalOneInstalled ? 6 : 5, name: "F&I Products", status: currentStep >= (isCapitalOneInstalled ? 6 : 5) ? "current" : "pending" },
    { id: isCapitalOneInstalled ? 7 : 6, name: "Deal Structure", status: currentStep >= (isCapitalOneInstalled ? 7 : 6) ? "current" : "pending" },
    { id: isCapitalOneInstalled ? 8 : 7, name: "Documentation", status: currentStep >= (isCapitalOneInstalled ? 8 : 7) ? "current" : "pending" },
    { id: isCapitalOneInstalled ? 9 : 8, name: "Funding & Delivery", status: currentStep >= (isCapitalOneInstalled ? 9 : 8) ? "current" : "pending" }
  ];

  const steps = baseSteps;

  const calculatePayment = () => {
    if (!selectedVehicle) return 0;
    const principal = selectedVehicle.price - dealData.downPayment - dealData.tradeValue;
    const monthlyRate = dealData.apr / 100 / 12;
    const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, dealData.financeTerm)) / 
                   (Math.pow(1 + monthlyRate, dealData.financeTerm) - 1);
    return Math.round(payment);
  };
  
  const dealScore = calculateDealScore(mockCustomer, selectedVehicle, dealData);
  const workflowSuggestions = getWorkflowSuggestions(currentStep, dealScore, mockCustomer);
  const userLevel = Math.floor(leaderboard.find(l => l.name === "You")?.deals || 0 / 5) + 1;
  const xpProgress = ((leaderboard.find(l => l.name === "You")?.deals || 0) % 5) * 20;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 mx-auto">
        {/* Revolutionary Header with AI Insights */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">AI-Powered DMS Dashboard</h1>
              <p className="text-muted-foreground">Complete sales process with intelligent assistance</p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Real-time Collaboration */}
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <div className="flex -space-x-2">
                  {collaborators.map((collab) => (
                    <div key={collab.id} className="relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border-2 border-white ${
                        collab.status === 'online' ? 'bg-emerald-500 text-white' : 'bg-gray-400 text-white'
                      }`}>
                        {collab.avatar}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        collab.status === 'online' ? 'bg-emerald-400' : 'bg-gray-300'
                      }`} />
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Toggle Buttons */}
              <Button 
                variant={showAnalytics ? "default" : "outline"} 
                size="sm"
                onClick={() => setShowAnalytics(!showAnalytics)}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              
              <Button 
                variant={showGamification ? "default" : "outline"} 
                size="sm"
                onClick={() => setShowGamification(!showGamification)}
              >
                <Trophy className="w-4 h-4 mr-2" />
                Gamification
              </Button>
            </div>
          </div>
          
          {/* AI Deal Score & Workflow Suggestions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {/* AI Deal Score */}
            <div className="dms-card-premium p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Deal Score</h3>
                  <p className="text-xs text-muted-foreground">Probability of closure</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray={`${dealScore}, 100`}
                      className="text-primary"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-gray-200 dark:text-gray-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{dealScore}%</span>
                  </div>
                </div>
                
                <div>
                  <div className={`status-indicator ${
                    dealScore >= 80 ? 'status-success' :
                    dealScore >= 60 ? 'status-info' :
                    dealScore >= 40 ? 'status-warning' : 'status-error'
                  }`}>
                    {dealScore >= 80 ? <CheckCircle2 className="w-3 h-3" /> :
                     dealScore >= 60 ? <TrendingUp className="w-3 h-3" /> :
                     dealScore >= 40 ? <Clock className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                    {dealScore >= 80 ? 'Excellent' :
                     dealScore >= 60 ? 'Good' :
                     dealScore >= 40 ? 'Fair' : 'Needs Work'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on credit, market data, and deal structure
                  </p>
                </div>
              </div>
            </div>
            
            {/* Workflow Suggestions */}
            <div className="lg:col-span-2">
              <div className="dms-card p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <h3 className="font-semibold">AI Suggestions</h3>
                </div>
                
                {workflowSuggestions.length > 0 ? (
                  <div className="space-y-2">
                    {workflowSuggestions.map((suggestion, index) => {
                      const Icon = suggestion.icon;
                      return (
                        <div key={index} className={`flex items-center gap-3 p-3 rounded-lg border ${
                          suggestion.type === 'success' ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20' :
                          suggestion.type === 'warning' ? 'bg-amber-50 border-amber-200 dark:bg-amber-900/20' :
                          'bg-blue-50 border-blue-200 dark:bg-blue-900/20'
                        }`}>
                          <Icon className={`w-4 h-4 ${
                            suggestion.type === 'success' ? 'text-emerald-600' :
                            suggestion.type === 'warning' ? 'text-amber-600' :
                            'text-blue-600'
                          }`} />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{suggestion.message}</p>
                          </div>
                          <Button size="sm" variant="outline">
                            {suggestion.action}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No suggestions at this time. Deal is progressing well!</p>
                )}
              </div>
            </div>
          </div>
        </div>


        {/* Enhanced Progress Steps */}
        <div className="mb-10">
          <div className="dms-card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold mb-1">Sales Process</h2>
                <p className="text-sm text-muted-foreground">Step {currentStep} of {steps.length} - {steps.find(s => s.id === currentStep)?.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={(currentStep / steps.length) * 100} className="w-24" />
                <span className="text-sm font-medium">{Math.round((currentStep / steps.length) * 100)}%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <button
                    onClick={() => setCurrentStep(step.id)}
                    className={`progress-step ${
                      step.status === "completed" ? "progress-step-completed" :
                      step.status === "current" ? "progress-step-current" :
                      "progress-step-pending"
                    }`}
                  >
                    {step.status === "completed" ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span>{step.id}</span>
                    )}
                  </button>
                  {index < steps.length - 1 && (
                    <div className={`progress-connector ${
                      currentStep > step.id ? "progress-connector-completed" : "progress-connector-pending"
                    }`} />
                  )}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 mt-4">
              {steps.map((step) => (
                <div key={step.id} className="text-center">
                  <div className="text-xs text-muted-foreground truncate">{step.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Enhanced Customer Info */}
            <div className="dms-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Customer Information</h3>
                  <p className="text-sm text-muted-foreground">Primary contact and qualification details</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Contact</label>
                    <p className="font-semibold text-lg">{mockCustomer.name}</p>
                    <p className="text-sm text-muted-foreground">{mockCustomer.email}</p>
                    <p className="text-sm text-muted-foreground">{mockCustomer.phone}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Credit Score</label>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-emerald-600">{mockCustomer.creditScore}</span>
                      <div className="status-indicator status-success">
                        <CheckCircle2 className="w-3 h-3" />
                        Excellent
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</label>
                    <div className="status-indicator status-success">
                      <CheckCircle2 className="w-3 h-3" />
                      {mockCustomer.status}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Vehicle Selection */}
            {currentStep >= 2 && (
              <div className="dms-card-premium p-6">
                <div className="section-header">
                  <div className="section-icon">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Vehicle Selection</h3>
                    <p className="text-sm text-muted-foreground">Choose from available inventory</p>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  {mockVehicles.map((vehicle) => (
                    <div 
                      key={vehicle.id}
                      className={`vehicle-card ${
                        selectedVehicle?.id === vehicle.id 
                          ? "vehicle-card-selected" 
                          : "vehicle-card-default"
                      }`}
                      onClick={() => setSelectedVehicle(vehicle)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-3 h-3 rounded-full ${
                              selectedVehicle?.id === vehicle.id ? "bg-primary" : "bg-gray-300"
                            }`} />
                            <h4 className="font-semibold text-lg">{vehicle.year} {vehicle.make} {vehicle.model}</h4>
                            <div className="status-indicator status-success">
                              <CheckCircle2 className="w-3 h-3" />
                              Available
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 mb-3">
                            <div>
                              <label className="field-label">Stock #</label>
                              <div className="field-value text-sm">{vehicle.stock}</div>
                            </div>
                            <div>
                              <label className="field-label">Mileage</label>
                              <div className="field-value text-sm">{vehicle.mileage.toLocaleString()} mi</div>
                            </div>
                            <div>
                              <label className="field-label">Condition</label>
                              <div className="status-indicator status-info">
                                {vehicle.condition}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="field-label">Price</div>
                          <div className="text-2xl font-bold text-primary">${vehicle.price.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground mt-1">MSRP</div>
                        </div>
                      </div>
                      
                      {selectedVehicle?.id === vehicle.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50 animate-slide-up">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Est. Monthly:</span>
                              <span className="font-semibold ml-2">${Math.round(vehicle.price / 60)}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Trade Value:</span>
                              <span className="font-semibold ml-2">${dealData.tradeValue.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Trade Appraisal */}
            {currentStep >= 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Trade-In Appraisal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Trade Vehicle</label>
                      <Input placeholder="2020 Honda Accord" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Appraised Value</label>
                      <Input 
                        type="number" 
                        value={dealData.tradeValue}
                        onChange={(e) => setDealData({...dealData, tradeValue: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Financing Calculator */}
            {currentStep >= 4 && (
              <div className={`${isRouteOneInstalled ? 'dms-card-premium border-2 border-blue-300 bg-blue-50/50' : 'dms-card-premium'} p-6`}>
                <div className="section-header">
                  <div className="section-icon">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      Financing Calculator
                      {isRouteOneInstalled && (
                        <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-700 text-white rounded-md">
                          Powered by Route One Pro
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {isRouteOneInstalled ? 'Advanced financing solutions with real-time credit analysis and deal structuring' : 'Configure loan terms and calculate payments'}
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="field-label">Down Payment</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          type="number" 
                          placeholder="5000"
                          className="pl-10"
                          value={dealData.downPayment}
                          onChange={(e) => setDealData({...dealData, downPayment: parseInt(e.target.value)})}
                        />
                      </div>
                      {isRouteOneInstalled && (
                        <p className="text-xs text-blue-600 mt-1">
                          💡 Route One suggests: Optimal down payment is ${Math.round((selectedVehicle?.price || 0) * 0.15).toLocaleString()}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="field-label">APR (%)</label>
                      <div className="relative">
                        <Input 
                          type="number" 
                          step="0.01"
                          placeholder="4.5"
                          value={dealData.apr}
                          onChange={(e) => setDealData({...dealData, apr: parseFloat(e.target.value)})}
                        />
                        {isRouteOneInstalled && (
                          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              Best Rate: 3.2%
                            </span>
                          </div>
                        )}
                      </div>
                      {isRouteOneInstalled && (
                        <p className="text-xs text-blue-600 mt-1">
                          ✅ Real-time credit analysis active
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label className="field-label">Term (months)</label>
                      <select 
                        className="w-full p-2 border rounded-lg"
                        value={dealData.financeTerm}
                        onChange={(e) => setDealData({...dealData, financeTerm: parseInt(e.target.value)})}
                      >
                        <option value={36}>36 months</option>
                        <option value={48}>48 months</option>
                        <option value={60}>60 months</option>
                        <option value={72}>72 months</option>
                        {isRouteOneInstalled && <option value={84}>84 months (Route One Extended)</option>}
                      </select>
                      {isRouteOneInstalled && (
                        <p className="text-xs text-blue-600 mt-1">
                          🎯 Route One recommends: 60 months for optimal payment-to-value ratio
                        </p>
                      )}
                    </div>

                    {isRouteOneInstalled && (
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="text-sm font-semibold text-blue-800 mb-2">Route One Credit Insights</h4>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span>Credit Score Impact:</span>
                            <span className="text-slate-700 font-medium">+12 points potential</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Approval Confidence:</span>
                            <span className="text-slate-700 font-medium">98.5%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rate Lock Available:</span>
                            <span className="text-slate-700 font-medium">30 days</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-br from-primary/5 to-blue-500/5 rounded-lg border">
                      <h4 className="font-semibold mb-3">Loan Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Vehicle Price:</span>
                          <span>${selectedVehicle?.price.toLocaleString() || 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Down Payment:</span>
                          <span>-${dealData.downPayment.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Trade Value:</span>
                          <span>-${dealData.tradeValue.toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-semibold">
                          <span>Amount Financed:</span>
                          <span>${((selectedVehicle?.price || 0) - dealData.downPayment - dealData.tradeValue).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {selectedVehicle && (
                  <div className="mt-6">
                    <div className="bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-xl p-6 border border-primary/20">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-lg">Payment Calculation</h4>
                        <div className="status-indicator status-success">
                          <CheckCircle2 className="w-3 h-3" />
                          Approved Range
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="field-label">Monthly Payment</div>
                          <div className="text-3xl font-bold text-primary">${calculatePayment()}</div>
                          <div className="text-xs text-muted-foreground">per month</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="field-label">Amount Financed</div>
                          <div className="text-xl font-semibold">${(selectedVehicle.price - dealData.downPayment - dealData.tradeValue).toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{dealData.financeTerm} months</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="field-label">Total Interest</div>
                          <div className="text-xl font-semibold">${(calculatePayment() * dealData.financeTerm - (selectedVehicle.price - dealData.downPayment - dealData.tradeValue)).toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">@ {dealData.apr}% APR</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Multi-lender Platform - Capital One Integration */}
            {isCapitalOneInstalled && currentStep >= 5 && (
              <div className="dms-card-premium p-6 border-2 border-red-500">
                <div className="section-header">
                  <div className="section-icon">
                    <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">C1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      Multi-lender Platform
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-600 text-white rounded-full">
                        Capital One MLP
                      </span>
                    </h3>
                    <p className="text-sm text-muted-foreground">Access multiple lenders and competitive rates in real-time</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-2">Available Lenders</h4>
                      <div className="space-y-2">
                        {["Capital One Auto Finance", "Ally Financial", "Wells Fargo Auto", "Chase Auto Finance", "Bank of America"].map((lender, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                            <span className="text-sm font-medium">{lender}</span>
                            <span className="text-xs text-green-600 font-semibold">
                              {(3.5 + (index * 0.3)).toFixed(2)}% APR
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-3">Best Rate Match</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Recommended Lender:</span>
                          <span className="font-semibold text-red-700">Capital One Auto</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Best APR:</span>
                          <span className="font-semibold text-green-600">3.49%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Approval Probability:</span>
                          <span className="font-semibold text-green-600">96%</span>
                        </div>
                        <button className="w-full mt-3 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
                          Submit Application
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* F&I Products */}
            {currentStep >= (isCapitalOneInstalled ? 6 : 5) && (
              <Card>
                <CardHeader>
                  <CardTitle>F&I Products</CardTitle>
                  <CardDescription>Finance & Insurance add-on products</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Extended Warranty</h4>
                          <span className="text-sm font-bold">$2,495</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">5 years / 100,000 miles coverage</p>
                        <Button size="sm" className="w-full">Add to Deal</Button>
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">GAP Insurance</h4>
                          <span className="text-sm font-bold">$895</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">Covers loan balance if totaled</p>
                        <Button size="sm" variant="outline" className="w-full">Add to Deal</Button>
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Paint Protection</h4>
                          <span className="text-sm font-bold">$1,295</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">Ceramic coating & protection film</p>
                        <Button size="sm" variant="outline" className="w-full">Add to Deal</Button>
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Maintenance Plan</h4>
                          <span className="text-sm font-bold">$1,895</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">3 years of scheduled maintenance</p>
                        <Button size="sm" variant="outline" className="w-full">Add to Deal</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Documentation */}
            {currentStep >= (isCapitalOneInstalled ? 8 : 7) && (
              <div className="dms-card-premium p-6">
                <div className="section-header">
                  <div className="section-icon">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Documentation & E-Signature</h3>
                    <p className="text-sm text-muted-foreground">Complete required paperwork digitally</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: "Purchase Agreement", status: "pending", progress: 0, required: true },
                    { name: "Financing Documents", status: "in_progress", progress: 60, required: true },
                    { name: "Insurance Verification", status: "completed", progress: 100, required: true },
                    { name: "Registration Forms", status: "pending", progress: 0, required: true },
                    { name: "Warranty Information", status: "pending", progress: 0, required: false }
                  ].map((doc, index) => (
                    <div key={index} className="document-card">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            doc.status === "completed" ? "bg-emerald-500 animate-pulse-subtle" :
                            doc.status === "in_progress" ? "bg-blue-500 animate-pulse" :
                            "bg-gray-300"
                          }`} />
                          <div>
                            <span className="font-medium">{doc.name}</span>
                            {doc.required && <span className="text-red-500 ml-1">*</span>}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className={`status-indicator ${
                            doc.status === "completed" ? "status-success" :
                            doc.status === "in_progress" ? "status-info" :
                            "status-warning"
                          }`}>
                            {doc.status === "completed" ? <CheckCircle2 className="w-3 h-3" /> :
                             doc.status === "in_progress" ? <Clock className="w-3 h-3" /> :
                             <AlertCircle className="w-3 h-3" />}
                            {doc.status.replace('_', ' ')}
                          </div>
                        </div>
                      </div>
                      
                      {doc.status !== "completed" && (
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Progress</span>
                            <span>{doc.progress}%</span>
                          </div>
                          <Progress value={doc.progress} className="h-1" />
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        {doc.status === "pending" && (
                          <Button variant="outline" size="sm" className="flex-1">
                            Start Document
                          </Button>
                        )}
                        {doc.status === "in_progress" && (
                          <Button className="btn-gradient flex-1" size="sm">
                            Continue
                          </Button>
                        )}
                        {doc.status === "completed" && (
                          <Button variant="outline" size="sm" className="flex-1">
                            View/Download
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                  <Button className="w-full btn-gradient" size="lg">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Send All for E-Signature
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    Customer will receive secure email with signature links
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Revolutionary Sidebar */}
          <div className="space-y-6">
            
            {/* Gamification Panel */}
            {showGamification && (
              <div className="dms-card-premium p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Your Progress</h3>
                    <p className="text-sm text-muted-foreground">Level {userLevel} Sales Professional</p>
                  </div>
                </div>
                
                {/* XP Progress */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span>XP Progress</span>
                    <span>{xpProgress}%</span>
                  </div>
                  <Progress value={xpProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {5 - ((leaderboard.find(l => l.name === "You")?.deals || 0) % 5)} more deals to level up
                  </p>
                </div>
                
                {/* Achievements */}
                <div className="space-y-3">
                  <h4 className="font-medium text-sm">Recent Achievements</h4>
                  {achievements.slice(0, 2).map((achievement) => {
                    const Icon = achievement.icon;
                    return (
                      <div key={achievement.id} className={`flex items-center gap-3 p-3 rounded-lg ${
                        achievement.unlocked ? 'bg-yellow-50 border border-yellow-200 dark:bg-yellow-900/20' : 'bg-gray-50 border border-gray-200 dark:bg-gray-800/50'
                      }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          achievement.unlocked ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-600'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{achievement.name}</p>
                          <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={(achievement.progress / achievement.target) * 100} className="h-1 flex-1" />
                            <span className="text-xs">{achievement.progress}/{achievement.target}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Mini Leaderboard */}
                <div className="mt-6">
                  <h4 className="font-medium text-sm mb-3">Team Leaderboard</h4>
                  <div className="space-y-2">
                    {leaderboard.slice(0, 3).map((player) => (
                      <div key={player.rank} className={`flex items-center gap-3 p-2 rounded-lg ${
                        player.name === 'You' ? 'bg-primary/10 border border-primary/20' : 'bg-gray-50 dark:bg-gray-800/50'
                      }`}>
                        <span className="text-lg">{player.badge}</span>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{player.name}</p>
                          <p className="text-xs text-muted-foreground">{player.deals} deals • ${(player.revenue / 1000).toFixed(0)}k</p>
                        </div>
                        <span className="text-sm font-bold">#{player.rank}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Advanced Analytics Panel */}
            {showAnalytics && (
              <div className="dms-card-premium p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Real-time Analytics</h3>
                    <p className="text-sm text-muted-foreground">Live performance metrics</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(analyticsData).map(([key, data]) => (
                    <div key={key} className="bg-white dark:bg-gray-800/50 p-3 rounded-lg border">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className={`w-3 h-3 ${
                          data.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
                        }`} />
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold">
                          {key === 'customerSatisfaction' ? data.current.toFixed(1) : 
                           key === 'conversionRate' ? `${data.current}%` : 
                           key === 'avgDealSize' ? `$${(data.current / 1000).toFixed(0)}k` : 
                           data.current.toFixed(1)}
                        </span>
                        <span className={`text-xs font-medium ${
                          data.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {data.change}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Target: {key === 'customerSatisfaction' ? data.target.toFixed(1) : 
                                key === 'conversionRate' ? `${data.target}%` : 
                                key === 'avgDealSize' ? `$${(data.target / 1000).toFixed(0)}k` : 
                                data.target.toFixed(1)}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Market Intelligence */}
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-sm">Market Intelligence</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Inventory Velocity:</span>
                      <span className="font-semibold ml-2">Fast</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Market Demand:</span>
                      <span className="font-semibold ml-2">High</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Competitor Activity:</span>
                      <span className="font-semibold ml-2">Moderate</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Seasonal Trend:</span>
                      <span className="font-semibold ml-2">Peak</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Enhanced Key Metrics with AI Insights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="metric-card card-hover-glow">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-medium text-muted-foreground">GROSS PROFIT</span>
                </div>
                <div className="text-xl font-bold text-emerald-600">$4,250</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-emerald-600">+12% vs avg</span>
                  <Zap className="w-3 h-3 text-emerald-500" />
                </div>
              </div>
              
              <div className="metric-card card-hover-glow">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-blue-500" />
                  <span className="text-xs font-medium text-muted-foreground">COMMISSION</span>
                </div>
                <div className="text-xl font-bold text-blue-600">$850</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs text-blue-600">+8% vs target</span>
                  <Star className="w-3 h-3 text-blue-500" />
                </div>
              </div>
            </div>
            
            {/* Enhanced Deal Summary */}
            <div className="dms-card-premium p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Car className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-semibold">Deal Summary</h3>
              </div>
              
              {selectedVehicle ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                    <div className="text-sm font-medium text-muted-foreground mb-1">Selected Vehicle</div>
                    <div className="font-semibold">{selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}</div>
                    <div className="text-sm text-muted-foreground">Stock: {selectedVehicle.stock}</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Vehicle Price</span>
                      <span className="font-semibold">${selectedVehicle.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Down Payment</span>
                      <span className="font-semibold text-red-600">-${dealData.downPayment.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Trade Value</span>
                      <span className="font-semibold text-red-600">-${dealData.tradeValue.toLocaleString()}</span>
                    </div>
                    <hr className="border-gray-200 dark:border-gray-700" />
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Amount Financed</span>
                      <span className="font-bold text-lg">${(selectedVehicle.price - dealData.downPayment - dealData.tradeValue).toLocaleString()}</span>
                    </div>
                    <div className="bg-primary/5 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-primary">Monthly Payment</span>
                        <span className="font-bold text-2xl text-primary">${calculatePayment()}</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {dealData.financeTerm} months @ {dealData.apr}% APR
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Car className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground">Select a vehicle to see deal summary</p>
                </div>
              )}
            </div>

            {/* Enhanced Quick Actions */}
            <div className="dms-card p-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full btn-gradient justify-start" size="sm">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Run Credit Report
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Print Quote
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Send to Manager
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </div>
            </div>

            {/* Enhanced Connected Apps */}
            <div className="dms-card p-6">
              <h3 className="font-semibold mb-4">Connected Systems</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">CRM Cloud</span>
                  </div>
                  <div className="status-indicator status-success">
                    <CheckCircle2 className="w-3 h-3" />
                    Active
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">QuickFinance</span>
                  </div>
                  <div className="status-indicator status-success">
                    <CheckCircle2 className="w-3 h-3" />
                    Active
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm font-medium">ServicePro</span>
                  </div>
                  <div className="status-indicator status-warning">
                    <Clock className="w-3 h-3" />
                    Syncing
                  </div>
                </div>
              </div>
            </div>

            {/* Installed Apps Section */}
            <div className="dms-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Installed Apps</h3>
                <Button variant="outline" size="sm" asChild>
                  <a href="/marketplace">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Browse More
                  </a>
                </Button>
              </div>
              
              {loadingApps ? (
                <div className="flex items-center justify-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              ) : installedApps.length > 0 ? (
                <div className="space-y-3">
                  {installedApps.map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <span className="text-sm font-medium">{app.app_name}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant={app.status === 'active' ? 'default' : app.status === 'configuring' ? 'secondary' : 'outline'}
                              className="text-xs h-4"
                            >
                              {app.status === 'active' ? (
                                <>
                                  <CheckCircle2 className="w-2 h-2 mr-1" />
                                  Active
                                </>
                              ) : app.status === 'configuring' ? (
                                <>
                                  <Settings className="w-2 h-2 mr-1" />
                                  Configuring
                                </>
                              ) : (
                                <>
                                  <Clock className="w-2 h-2 mr-1" />
                                  Inactive
                                </>
                              )}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                          Configure
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => setUninstallApp(app)}
                          className="h-6 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground mb-2">
                    No apps installed
                  </p>
                  <Button size="sm" asChild>
                    <a href="/marketplace">Browse Marketplace</a>
                  </Button>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Previous Step
          </Button>
          <Button 
            onClick={() => setCurrentStep(Math.min(8, currentStep + 1))}
            disabled={currentStep === 8}
          >
            {currentStep === 8 ? "Complete Deal" : "Next Step"}
          </Button>
        </div>
      </div>

      {/* Uninstall Dialog */}
      <AppUninstallDialog
        app={uninstallApp}
        isOpen={!!uninstallApp}
        onClose={() => setUninstallApp(null)}
        onConfirm={handleUninstallApp}
        isLoading={isUninstalling}
      />
    </div>
  );
}
