import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock, Train, Users, Zap, Shield } from 'lucide-react';
import EnhancedTrackVisualization from './EnhancedTrackVisualization';
import AlertsPanel from './AlertsPanel';
import PerformanceMetrics from './PerformanceMetrics';
import TrainMonitor from './TrainMonitor';

interface SectionStatus {
  id: string;
  name: string;
  status: 'normal' | 'warning' | 'critical' | 'maintenance';
  trainCount: number;
  capacity: number;
}

interface AlertData {
  id: string;
  type: 'conflict' | 'delay' | 'signal' | 'maintenance';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  location: string;
  timestamp: Date;
}

const RailwayDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sectionStatus] = useState<SectionStatus[]>([
    { id: '1', name: 'Delhi-Agra Section', status: 'normal', trainCount: 12, capacity: 20 },
    { id: '2', name: 'Mumbai-Pune Section', status: 'warning', trainCount: 18, capacity: 20 },
    { id: '3', name: 'Chennai-Bangalore Section', status: 'critical', trainCount: 19, capacity: 20 },
    { id: '4', name: 'Kolkata-Bhubaneswar Section', status: 'maintenance', trainCount: 8, capacity: 20 },
  ]);

  const [alerts] = useState<AlertData[]>([
    {
      id: '1',
      type: 'conflict',
      severity: 'critical',
      message: 'Potential collision risk detected between Express 12001 and Freight 52471',
      location: 'Mumbai-Pune Section KM 45.2',
      timestamp: new Date(Date.now() - 2 * 60000)
    },
    {
      id: '2',
      type: 'delay',
      severity: 'medium',
      message: 'Rajdhani Express 12951 delayed by 45 minutes due to signal failure',
      location: 'Delhi Junction',
      timestamp: new Date(Date.now() - 15 * 60000)
    },
    {
      id: '3',
      type: 'signal',
      severity: 'high',
      message: 'Signal S-247 showing amber for extended period',
      location: 'Chennai Central KM 12.7',
      timestamp: new Date(Date.now() - 8 * 60000)
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-status-normal';
      case 'warning': return 'bg-status-warning';
      case 'critical': return 'bg-status-critical';
      case 'maintenance': return 'bg-status-maintenance';
      default: return 'bg-muted';
    }
  };

  const criticalAlerts = alerts.filter(alert => alert.severity === 'critical').length;
  const totalTrains = sectionStatus.reduce((sum, section) => sum + section.trainCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="control-panel rounded-xl p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Train className="w-8 h-8 text-railway-blue" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-railway-blue to-railway-orange bg-clip-text text-transparent">
                Control Center Dashboard
              </h1>
            </div>
            <Badge variant="outline" className="text-railway-blue border-railway-blue">
              Real-Time Operations • All Systems Active
            </Badge>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="text-sm text-muted-foreground">System Time</div>
              <div className="text-lg font-mono font-semibold">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-sm text-muted-foreground">
                {currentTime.toLocaleDateString('en-IN')}
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="border-signal-green text-signal-green hover:bg-signal-green hover:text-background animate-glow"
            >
              <Shield className="w-4 h-4 mr-2" />
              All Systems Online
            </Button>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Trains</p>
                <p className="text-3xl font-bold text-train-express">{totalTrains}</p>
              </div>
              <Train className="w-8 h-8 text-train-express" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical Alerts</p>
                <p className="text-3xl font-bold text-signal-red">{criticalAlerts}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-signal-red pulse-alert" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">On-Time Performance</p>
                <p className="text-3xl font-bold text-signal-green">87.2%</p>
              </div>
              <Clock className="w-8 h-8 text-signal-green" />
            </div>
          </CardContent>
        </Card>

        <Card className="control-panel">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Energy Efficiency</p>
                <p className="text-3xl font-bold text-signal-amber">92.8%</p>
              </div>
              <Zap className="w-8 h-8 text-signal-amber" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Track Visualization - Takes 2 columns */}
        <div className="xl:col-span-2">
          <EnhancedTrackVisualization />
        </div>

        {/* Alerts Panel */}
        <div className="space-y-6">
          <AlertsPanel alerts={alerts} />
          
          {/* Section Status */}
          <Card className="control-panel">
            <CardHeader>
              <CardTitle className="text-lg">Section Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sectionStatus.map((section) => (
                <div key={section.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                  <div className="flex items-center space-x-3">
                    <div className={`status-indicator ${getStatusColor(section.status)}`} />
                    <div>
                      <div className="font-medium">{section.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {section.trainCount}/{section.capacity} trains
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {Math.round((section.trainCount / section.capacity) * 100)}%
                    </div>
                    <div className="text-xs text-muted-foreground">Capacity</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrainMonitor />
        <PerformanceMetrics />
      </div>

      {/* Emergency Controls */}
      <Card className="control-panel border-signal-red/30">
        <CardHeader>
          <CardTitle className="text-lg text-signal-red flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Emergency Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="emergency-button">
              Emergency Stop All
            </Button>
            <Button className="emergency-button">
              Signal Override
            </Button>
            <Button className="emergency-button">
              Evacuation Protocol
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RailwayDashboard;