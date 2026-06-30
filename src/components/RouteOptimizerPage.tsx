import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Route, 
  MapPin, 
  Clock, 
  Fuel, 
  Users, 
  TrendingUp, 
  Zap,
  Play,
  Pause,
  RotateCcw,
  Settings,
  Download,
  AlertTriangle
} from 'lucide-react';

interface OptimizedRoute {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance: number;
  estimatedTime: number;
  fuelEfficiency: number;
  capacity: number;
  currentOptimization: number;
  status: 'active' | 'optimizing' | 'completed';
  improvements: {
    timeReduction: number;
    fuelSaving: number;
    capacityIncrease: number;
  };
}

interface OptimizationScenario {
  name: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  savingsPercent: number;
  estimatedTime: string;
  active: boolean;
}

const RouteOptimizerPage = () => {
  const [activeOptimization, setActiveOptimization] = useState<string | null>('real-time');
  const [optimizationProgress, setOptimizationProgress] = useState(67);

  const routes: OptimizedRoute[] = [
    {
      id: 'RT001',
      name: 'Mumbai-Delhi Express Corridor',
      origin: 'Mumbai Central',
      destination: 'New Delhi',
      distance: 1384,
      estimatedTime: 16.5,
      fuelEfficiency: 92.3,
      capacity: 85,
      currentOptimization: 78,
      status: 'optimizing',
      improvements: {
        timeReduction: 12,
        fuelSaving: 8.5,
        capacityIncrease: 15
      }
    },
    {
      id: 'RT002',
      name: 'Chennai-Bangalore Suburban',
      origin: 'Chennai Central',
      destination: 'Bangalore City',
      distance: 362,
      estimatedTime: 4.2,
      fuelEfficiency: 89.7,
      capacity: 92,
      currentOptimization: 95,
      status: 'completed',
      improvements: {
        timeReduction: 8,
        fuelSaving: 12.3,
        capacityIncrease: 7
      }
    },
    {
      id: 'RT003',
      name: 'Kolkata-Bhubaneswar Route',
      origin: 'Howrah Junction',
      destination: 'Bhubaneswar',
      distance: 442,
      estimatedTime: 5.8,
      fuelEfficiency: 87.1,
      capacity: 78,
      currentOptimization: 45,
      status: 'active',
      improvements: {
        timeReduction: 6,
        fuelSaving: 9.2,
        capacityIncrease: 12
      }
    }
  ];

  const scenarios: OptimizationScenario[] = [
    {
      name: 'Real-Time Dynamic Optimization',
      description: 'Continuously adjust routes based on live traffic, weather, and passenger demand',
      impact: 'high',
      savingsPercent: 15.7,
      estimatedTime: 'Continuous',
      active: true
    },
    {
      name: 'Peak Hour Rush Optimization',
      description: 'Optimize for maximum capacity during morning and evening rush hours',
      impact: 'high',
      savingsPercent: 22.3,
      estimatedTime: '2-4 hours daily',
      active: false
    },
    {
      name: 'Energy Efficiency Mode',
      description: 'Prioritize fuel savings and environmental impact over speed',
      impact: 'medium',
      savingsPercent: 18.5,
      estimatedTime: 'Off-peak hours',
      active: false
    },
    {
      name: 'Weather Adaptive Routing',
      description: 'Automatically reroute trains based on weather conditions and forecasts',
      impact: 'medium',
      savingsPercent: 11.2,
      estimatedTime: 'Weather dependent',
      active: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-signal-green text-white';
      case 'optimizing': return 'bg-signal-amber text-white animate-pulse';
      case 'active': return 'bg-railway-blue text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'border-signal-green text-signal-green bg-signal-green/10';
      case 'medium': return 'border-signal-amber text-signal-amber bg-signal-amber/10';
      case 'low': return 'border-muted text-muted-foreground bg-muted/10';
      default: return 'border-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Optimization Control Panel */}
      <Card className="control-panel border-railway-blue/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg flex items-center">
              <Route className="w-5 h-5 mr-2 text-railway-blue" />
              AI Route Optimization Engine
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge className={activeOptimization ? 'bg-signal-green' : 'bg-signal-red'}>
                {activeOptimization ? 'ACTIVE' : 'STOPPED'}
              </Badge>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setActiveOptimization(activeOptimization ? null : 'real-time')}
              >
                {activeOptimization ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 rounded-lg bg-gradient-to-r from-signal-green/10 to-signal-green/20">
              <div className="text-2xl font-bold text-signal-green">₹2.4M</div>
              <div className="text-sm text-muted-foreground">Daily Savings</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-r from-railway-blue/10 to-railway-blue/20">
              <div className="text-2xl font-bold text-railway-blue">18.3%</div>
              <div className="text-sm text-muted-foreground">Efficiency Gain</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-r from-signal-amber/10 to-signal-amber/20">
              <div className="text-2xl font-bold text-signal-amber">24.7 min</div>
              <div className="text-sm text-muted-foreground">Avg Time Saved</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-r from-ai-primary/10 to-ai-secondary/20">
              <div className="text-2xl font-bold text-ai-primary">127</div>
              <div className="text-sm text-muted-foreground">Routes Optimized</div>
            </div>
          </div>

          {/* Current Optimization Progress */}
          {activeOptimization && (
            <div className="bg-muted/20 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold">Current Optimization: Real-Time Dynamic</h4>
                <span className="text-sm font-mono">{optimizationProgress}%</span>
              </div>
              <Progress value={optimizationProgress} className="mb-2" />
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Processing 47 routes across 8 zones</span>
                <span>Est. completion: 2.3 minutes</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Route Performance Dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card className="control-panel">
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-railway-orange" />
                Active Route Optimizations
              </div>
              <Button size="sm" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {routes.map((route) => (
                <div key={route.id} className="p-4 rounded-lg border border-muted/30 bg-muted/10">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{route.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {route.origin} → {route.destination} • {route.distance} km
                      </p>
                    </div>
                    <Badge className={getStatusColor(route.status)}>
                      {route.status.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{route.estimatedTime}h</div>
                        <div className="text-xs text-signal-green">
                          -{route.improvements.timeReduction}%
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Fuel className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{route.fuelEfficiency}%</div>
                        <div className="text-xs text-signal-green">
                          +{route.improvements.fuelSaving}%
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{route.capacity}%</div>
                        <div className="text-xs text-railway-blue">
                          +{route.improvements.capacityIncrease}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Optimization Progress</span>
                      <span>{route.currentOptimization}%</span>
                    </div>
                    <Progress value={route.currentOptimization} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Optimization Scenarios */}
        <Card className="control-panel">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Zap className="w-5 h-5 mr-2 text-ai-primary" />
              Optimization Scenarios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scenarios.map((scenario, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg border ${getImpactColor(scenario.impact)} ${
                    scenario.active ? 'ring-2 ring-primary/20' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">{scenario.name}</h4>
                        {scenario.active && (
                          <Badge variant="outline" className="text-xs border-signal-green text-signal-green">
                            ACTIVE
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {scenario.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Estimated Savings</div>
                      <div className="text-lg font-bold text-signal-green">
                        {scenario.savingsPercent}%
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Active Time</div>
                      <div className="font-medium">{scenario.estimatedTime}</div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant={scenario.active ? "outline" : "default"}
                      className="flex-1"
                    >
                      {scenario.active ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-lg bg-signal-amber/10 border border-signal-amber/30">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="w-5 h-5 text-signal-amber mt-0.5" />
                <div>
                  <div className="font-semibold text-signal-amber mb-1">
                    Optimization Alert
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Multiple high-impact scenarios detected. Consider running Peak Hour and Energy 
                    Efficiency modes simultaneously for maximum benefit.
                  </div>
                  <Button size="sm" className="mt-2 bg-signal-amber text-white hover:bg-signal-amber/90">
                    Auto-Configure
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Performance Metrics */}
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-signal-green" />
            Real-Time Performance Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center p-4 rounded-lg bg-signal-green/10">
              <div className="text-xl font-bold text-signal-green">+12.4%</div>
              <div className="text-xs text-muted-foreground">Speed Improvement</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-railway-blue/10">
              <div className="text-xl font-bold text-railway-blue">-8.7%</div>
              <div className="text-xs text-muted-foreground">Fuel Consumption</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-signal-amber/10">
              <div className="text-xl font-bold text-signal-amber">+15.2%</div>
              <div className="text-xs text-muted-foreground">Capacity Utilization</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-ai-primary/10">
              <div className="text-xl font-bold text-ai-primary">-23.1%</div>
              <div className="text-xs text-muted-foreground">Delay Minutes</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-railway-orange/10">
              <div className="text-xl font-bold text-railway-orange">+9.8%</div>
              <div className="text-xs text-muted-foreground">Revenue Impact</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-status-normal/10">
              <div className="text-xl font-bold text-status-normal">94.7%</div>
              <div className="text-xs text-muted-foreground">On-Time Performance</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RouteOptimizerPage;