import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Train, Clock, MapPin, Users, Fuel } from 'lucide-react';

interface TrainData {
  id: string;
  name: string;
  type: 'express' | 'freight' | 'passenger';
  status: 'on-time' | 'delayed' | 'ahead' | 'stopped';
  currentLocation: string;
  nextStation: string;
  eta: string;
  delay: number; // minutes
  passengers?: number;
  speed: number;
  fuelEfficiency: number;
}

const TrainMonitor = () => {
  const trainData: TrainData[] = [
    {
      id: '12001',
      name: 'Shatabdi Express',
      type: 'express',
      status: 'on-time',
      currentLocation: 'Approaching Kalyan Junction',
      nextStation: 'Lonavla',
      eta: '14:25',
      delay: 0,
      passengers: 847,
      speed: 110,
      fuelEfficiency: 92.5
    },
    {
      id: '12951',
      name: 'Rajdhani Express',
      type: 'express',
      status: 'delayed',
      currentLocation: 'Delhi Junction Platform 2',
      nextStation: 'Ghaziabad',
      eta: '15:45',
      delay: 45,
      passengers: 1205,
      speed: 0,
      fuelEfficiency: 88.2
    },
    {
      id: '52471',
      name: 'Container Special',
      type: 'freight',
      status: 'on-time',
      currentLocation: 'Nashik Road Yard',
      nextStation: 'Manmad Junction',
      eta: '16:15',
      delay: -5,
      speed: 45,
      fuelEfficiency: 95.8
    },
    {
      id: '16209',
      name: 'Mysore Express',
      type: 'passenger',
      status: 'ahead',
      currentLocation: 'Departing Bangalore City',
      nextStation: 'Krishnarajapuram',
      eta: '13:50',
      delay: -8,
      passengers: 1456,
      speed: 85,
      fuelEfficiency: 89.1
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'border-signal-green text-signal-green bg-signal-green/10';
      case 'delayed': return 'border-signal-red text-signal-red bg-signal-red/10';
      case 'ahead': return 'border-railway-blue text-railway-blue bg-railway-blue/10';
      case 'stopped': return 'border-signal-amber text-signal-amber bg-signal-amber/10';
      default: return 'border-muted text-muted-foreground';
    }
  };

  const getTrainTypeColor = (type: string) => {
    switch (type) {
      case 'express': return 'bg-train-express';
      case 'freight': return 'bg-train-freight';
      case 'passenger': return 'bg-train-passenger';
      default: return 'bg-muted';
    }
  };

  const formatDelay = (delay: number) => {
    if (delay === 0) return 'On Time';
    if (delay > 0) return `+${delay}m`;
    return `${delay}m (Ahead)`;
  };

  return (
    <Card className="control-panel">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center">
            <Train className="w-5 h-5 mr-2 text-train-express" />
            Live Train Monitor
          </CardTitle>
          <Button variant="outline" size="sm">
            Refresh Data
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trainData.map((train) => (
            <div 
              key={train.id}
              className="p-4 rounded-lg bg-muted/10 border border-muted/20 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-8 rounded-sm ${getTrainTypeColor(train.type)}`} />
                  <div>
                    <div className="font-semibold flex items-center space-x-2">
                      <span className="font-mono">{train.id}</span>
                      <span>{train.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {train.type} Service
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(train.status)}>
                  {train.status.toUpperCase()}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Current:</span>
                    <span className="font-medium">{train.currentLocation}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Train className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Next:</span>
                    <span className="font-medium">{train.nextStation}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">ETA:</span>
                    <span className="font-medium font-mono">{train.eta}</span>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        train.delay > 0 ? 'border-signal-red text-signal-red' :
                        train.delay < 0 ? 'border-railway-blue text-railway-blue' :
                        'border-signal-green text-signal-green'
                      }`}
                    >
                      {formatDelay(train.delay)}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Speed:</span>
                    <span className="font-medium font-mono">{train.speed} km/h</span>
                  </div>
                  
                  {train.passengers && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        Passengers:
                      </span>
                      <span className="font-medium font-mono">{train.passengers.toLocaleString()}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center">
                      <Fuel className="w-4 h-4 mr-1" />
                      Efficiency:
                    </span>
                    <span className="font-medium font-mono">{train.fuelEfficiency}%</span>
                  </div>
                </div>
              </div>

              {/* Progress bar for journey */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Journey Progress</span>
                  <span>68% Complete</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getTrainTypeColor(train.type)}`}
                    style={{ width: '68%' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 pt-4 border-t">
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="text-2xl font-bold text-signal-green">3</div>
              <div className="text-muted-foreground">On Schedule</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-signal-red">1</div>
              <div className="text-muted-foreground">Delayed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-railway-blue">1</div>
              <div className="text-muted-foreground">Ahead</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrainMonitor;