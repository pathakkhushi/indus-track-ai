import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Activity, Target, Clock, Zap } from 'lucide-react';

interface MetricData {
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  icon: any;
  color: string;
}

const PerformanceMetrics = () => {
  const metrics: MetricData[] = [
    {
      name: 'On-Time Performance',
      value: 87.2,
      target: 90,
      unit: '%',
      trend: 'up',
      trendValue: 2.5,
      icon: Clock,
      color: 'text-signal-green'
    },
    {
      name: 'Track Utilization',
      value: 76.8,
      target: 80,
      unit: '%',
      trend: 'down',
      trendValue: -1.2,
      icon: Activity,
      color: 'text-railway-blue'
    },
    {
      name: 'Energy Efficiency',
      value: 92.8,
      target: 95,
      unit: '%',
      trend: 'up',
      trendValue: 1.8,
      icon: Zap,
      color: 'text-signal-amber'
    },
    {
      name: 'Safety Score',
      value: 98.5,
      target: 99,
      unit: '%',
      trend: 'stable',
      trendValue: 0.1,
      icon: Target,
      color: 'text-status-normal'
    }
  ];

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-signal-green" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-signal-red" />;
    return <Activity className="w-4 h-4 text-muted-foreground" />;
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'up') return 'text-signal-green';
    if (trend === 'down') return 'text-signal-red';
    return 'text-muted-foreground';
  };

  const getProgressColor = (value: number, target: number) => {
    const percentage = (value / target) * 100;
    if (percentage >= 95) return 'bg-signal-green';
    if (percentage >= 85) return 'bg-signal-amber';
    return 'bg-signal-red';
  };

  return (
    <Card className="control-panel">
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          <Activity className="w-5 h-5 mr-2 text-railway-blue" />
          Performance Analytics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Key Metrics */}
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const progressValue = (metric.value / metric.target) * 100;
            
            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                    <span className="font-medium">{metric.name}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    {getTrendIcon(metric.trend)}
                    <span className={getTrendColor(metric.trend)}>
                      {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-mono font-bold text-lg">
                      {metric.value}{metric.unit}
                    </span>
                    <span className="text-muted-foreground">
                      Target: {metric.target}{metric.unit}
                    </span>
                  </div>
                  
                  <div className="relative">
                    <Progress 
                      value={progressValue} 
                      className="h-2"
                    />
                    <div 
                      className="absolute top-0 w-0.5 h-2 bg-foreground/50 rounded-full"
                      style={{ left: '95%' }}
                    />
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    {progressValue >= 100 ? 'Target Exceeded' : 
                     progressValue >= 95 ? 'Near Target' : 
                     progressValue >= 85 ? 'Below Target' : 'Critical'}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Daily Summary */}
          <div className="pt-4 border-t space-y-4">
            <h3 className="font-semibold">Today's Summary</h3>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Trains Handled:</span>
                  <span className="font-mono font-semibold">247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg Delay:</span>
                  <span className="font-mono font-semibold">4.2 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Incidents:</span>
                  <span className="font-mono font-semibold">3</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passengers:</span>
                  <span className="font-mono font-semibold">1.2M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Energy Used:</span>
                  <span className="font-mono font-semibold">842 MWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">CO₂ Saved:</span>
                  <span className="font-mono font-semibold">1.8 tons</span>
                </div>
              </div>
            </div>
          </div>

          {/* Efficiency Indicators */}
          <div className="pt-4 border-t">
            <h3 className="font-semibold mb-3">System Efficiency</h3>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-signal-green/10 border border-signal-green/30">
                <div className="text-2xl font-bold text-signal-green">A+</div>
                <div className="text-xs text-muted-foreground">Safety Grade</div>
              </div>
              
              <div className="text-center p-3 rounded-lg bg-railway-blue/10 border border-railway-blue/30">
                <div className="text-2xl font-bold text-railway-blue">B</div>
                <div className="text-xs text-muted-foreground">Efficiency Grade</div>
              </div>
              
              <div className="text-center p-3 rounded-lg bg-signal-amber/10 border border-signal-amber/30">
                <div className="text-2xl font-bold text-signal-amber">B+</div>
                <div className="text-xs text-muted-foreground">Service Grade</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceMetrics;