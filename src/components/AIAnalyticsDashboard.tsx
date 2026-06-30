import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  TrendingUp, 
  Zap, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Activity,
  Target,
  Cpu,
  Database
} from 'lucide-react';

interface AIModel {
  name: string;
  accuracy: number;
  status: 'active' | 'training' | 'offline';
  lastUpdated: string;
  predictions: number;
}

interface PredictionInsight {
  type: 'delay' | 'maintenance' | 'capacity' | 'energy';
  title: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  description: string;
  recommendation: string;
}

const AIAnalyticsDashboard = () => {
  const aiModels: AIModel[] = [
    {
      name: 'Delay Prediction Engine',
      accuracy: 94.7,
      status: 'active',
      lastUpdated: '2 minutes ago',
      predictions: 1247
    },
    {
      name: 'Route Optimization AI',
      accuracy: 91.3,
      status: 'active',
      lastUpdated: '5 minutes ago',
      predictions: 892
    },
    {
      name: 'Maintenance Predictor',
      accuracy: 87.9,
      status: 'training',
      lastUpdated: '1 hour ago',
      predictions: 543
    },
    {
      name: 'Passenger Flow AI',
      accuracy: 89.2,
      status: 'active',
      lastUpdated: '3 minutes ago',
      predictions: 2156
    }
  ];

  const predictions: PredictionInsight[] = [
    {
      type: 'delay',
      title: 'Potential 15-minute delay detected',
      confidence: 89,
      impact: 'high',
      description: 'Express train 12001 likely to experience delays due to signal congestion at Junction XYZ',
      recommendation: 'Reroute through alternate track or adjust signal timing'
    },
    {
      type: 'maintenance',
      title: 'Track maintenance required in 72 hours',
      confidence: 92,
      impact: 'medium',
      description: 'Track section KM 45-47 showing wear patterns indicating maintenance needed',
      recommendation: 'Schedule maintenance window during low traffic hours'
    },
    {
      type: 'capacity',
      title: 'Peak capacity optimization available',
      confidence: 85,
      impact: 'medium',
      description: 'Morning rush hour can accommodate 2 additional services with current infrastructure',
      recommendation: 'Add supplementary services between 8:00-9:30 AM'
    },
    {
      type: 'energy',
      title: 'Energy efficiency improvement identified',
      confidence: 78,
      impact: 'low',
      description: 'Speed profile optimization can reduce energy consumption by 8%',
      recommendation: 'Implement adaptive cruise control for freight services'
    }
  ];

  const getModelStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-signal-green';
      case 'training': return 'bg-signal-amber';
      case 'offline': return 'bg-signal-red';
      default: return 'bg-muted';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'border-signal-red text-signal-red bg-signal-red/10';
      case 'medium': return 'border-signal-amber text-signal-amber bg-signal-amber/10';
      case 'low': return 'border-signal-green text-signal-green bg-signal-green/10';
      default: return 'border-muted text-muted-foreground';
    }
  };

  const getPredictionIcon = (type: string) => {
    switch (type) {
      case 'delay': return <Clock className="w-5 h-5 text-signal-red" />;
      case 'maintenance': return <AlertCircle className="w-5 h-5 text-signal-amber" />;
      case 'capacity': return <TrendingUp className="w-5 h-5 text-railway-blue" />;
      case 'energy': return <Zap className="w-5 h-5 text-signal-green" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="control-panel border-ai-primary/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI Models Active</p>
                <p className="text-3xl font-bold text-ai-primary">3/4</p>
              </div>
              <Brain className="w-8 h-8 text-ai-primary animate-glow" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Predictions Today</p>
                <p className="text-3xl font-bold text-signal-green">4,838</p>
              </div>
              <Target className="w-8 h-8 text-signal-green" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                <p className="text-3xl font-bold text-ai-secondary">90.8%</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-ai-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Processing Power</p>
                <p className="text-3xl font-bold text-railway-blue">76%</p>
              </div>
              <Cpu className="w-8 h-8 text-railway-blue" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* AI Models Status */}
        <Card className="control-panel">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Brain className="w-5 h-5 mr-2 text-ai-primary" />
              AI Model Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiModels.map((model, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/20 border border-muted/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getModelStatusColor(model.status)}`} />
                      <h4 className="font-semibold">{model.name}</h4>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`${
                        model.status === 'active' ? 'border-signal-green text-signal-green' :
                        model.status === 'training' ? 'border-signal-amber text-signal-amber' :
                        'border-signal-red text-signal-red'
                      }`}
                    >
                      {model.status.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground text-xs">Accuracy</div>
                      <div className="font-bold text-lg">{model.accuracy}%</div>
                      <Progress value={model.accuracy} className="h-1 mt-1" />
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Predictions</div>
                      <div className="font-mono font-semibold">{model.predictions.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Last Updated</div>
                      <div className="font-mono text-xs">{model.lastUpdated}</div>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button className="w-full bg-ai-primary hover:bg-ai-primary/90 text-white">
                <Database className="w-4 h-4 mr-2" />
                Retrain All Models
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Predictions & Insights */}
        <Card className="control-panel">
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <div className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-ai-secondary" />
                Real-Time Predictions
              </div>
              <Badge className="bg-ai-secondary text-white animate-pulse">
                Live
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg border ${getImpactColor(prediction.impact)}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="mt-0.5">
                      {getPredictionIcon(prediction.type)}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">{prediction.title}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {prediction.confidence}% confidence
                          </Badge>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getImpactColor(prediction.impact)}`}
                          >
                            {prediction.impact.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {prediction.description}
                      </p>
                      
                      <div className="bg-card/50 p-3 rounded border border-primary/20">
                        <div className="text-xs font-semibold text-primary mb-1">
                          AI Recommendation:
                        </div>
                        <div className="text-xs">{prediction.recommendation}</div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="text-xs h-7">
                          Accept
                        </Button>
                        <Button size="sm" variant="ghost" className="text-xs h-7">
                          Dismiss
                        </Button>
                        <Button size="sm" variant="ghost" className="text-xs h-7">
                          More Info
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Performance Metrics */}
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg">AI System Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-ai-primary mb-2">2.3s</div>
              <div className="text-sm text-muted-foreground">Avg Response Time</div>
              <Progress value={85} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-signal-green mb-2">99.7%</div>
              <div className="text-sm text-muted-foreground">System Uptime</div>
              <Progress value={99.7} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-railway-blue mb-2">42TB</div>
              <div className="text-sm text-muted-foreground">Data Processed</div>
              <Progress value={78} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-signal-amber mb-2">156</div>
              <div className="text-sm text-muted-foreground">Active Algorithms</div>
              <Progress value={92} className="mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIAnalyticsDashboard;