import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface Train {
  id: string;
  name: string;
  type: 'express' | 'freight' | 'passenger';
  position: number; // 0-100 percentage along track
  speed: number; // km/h
  direction: 'forward' | 'backward';
  status: 'running' | 'stopped' | 'delayed';
}

interface Signal {
  id: string;
  position: number;
  aspect: 'green' | 'amber' | 'red';
  name: string;
}

const TrackVisualization = () => {
  const [zoom, setZoom] = useState(1);
  const [trains, setTrains] = useState<Train[]>([
    { id: '12001', name: 'Shatabdi Express', type: 'express', position: 25, speed: 110, direction: 'forward', status: 'running' },
    { id: '52471', name: 'Freight Special', type: 'freight', position: 65, speed: 45, direction: 'forward', status: 'running' },
    { id: '16209', name: 'Mysore Express', type: 'passenger', position: 80, speed: 85, direction: 'backward', status: 'delayed' },
    { id: '12951', name: 'Rajdhani', type: 'express', position: 15, speed: 0, direction: 'forward', status: 'stopped' },
  ]);

  const [signals] = useState<Signal[]>([
    { id: 'S001', position: 10, aspect: 'green', name: 'Main Home' },
    { id: 'S002', position: 30, aspect: 'amber', name: 'Outer' },
    { id: 'S003', position: 50, aspect: 'green', name: 'Starter' },
    { id: 'S004', position: 70, aspect: 'red', name: 'Block Hut' },
    { id: 'S005', position: 90, aspect: 'green', name: 'Home End' },
  ]);

  // Simulate train movement
  useEffect(() => {
    const interval = setInterval(() => {
      setTrains(prevTrains => 
        prevTrains.map(train => {
          if (train.status === 'running') {
            const speed = train.speed / 3600; // Convert to position units per second
            const direction = train.direction === 'forward' ? 1 : -1;
            let newPosition = train.position + (direction * speed * 0.5); // Slow down simulation
            
            // Wrap around track
            if (newPosition > 100) newPosition = 0;
            if (newPosition < 0) newPosition = 100;
            
            return { ...train, position: newPosition };
          }
          return train;
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const getTrainColor = (train: Train) => {
    if (train.status === 'stopped') return 'bg-signal-red';
    if (train.status === 'delayed') return 'bg-signal-amber';
    
    switch (train.type) {
      case 'express': return 'bg-train-express';
      case 'freight': return 'bg-train-freight';
      case 'passenger': return 'bg-train-passenger';
      default: return 'bg-muted';
    }
  };

  const getSignalColor = (aspect: string) => {
    switch (aspect) {
      case 'green': return 'bg-signal-green';
      case 'amber': return 'bg-signal-amber';
      case 'red': return 'bg-signal-red';
      default: return 'bg-muted';
    }
  };

  return (
    <Card className="control-panel">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Real-Time Track Visualization</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-sm font-mono">{Math.round(zoom * 100)}%</span>
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(2, zoom + 0.1))}>
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setZoom(1)}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Track Section Info */}
          <div className="flex justify-between items-center text-sm">
            <div>
              <span className="font-semibold">Mumbai Central - Pune Junction</span>
              <span className="text-muted-foreground ml-2">165.8 km</span>
            </div>
            <div className="text-muted-foreground">Double Line Electrified</div>
          </div>

          {/* Track Visualization */}
          <div 
            className="relative w-full h-32 track-segment rounded-lg overflow-hidden"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'left center' }}
          >
            {/* Track Lines */}
            <div className="absolute top-1/3 left-0 w-full h-2 bg-track-line rounded-full opacity-80" />
            <div className="absolute top-2/3 left-0 w-full h-2 bg-track-line rounded-full opacity-80" />
            
            {/* Distance Markers */}
            {[0, 25, 50, 75, 100].map(pos => (
              <div key={pos} className="absolute top-0 h-full flex flex-col justify-between text-xs text-muted-foreground" style={{ left: `${pos}%` }}>
                <div className="w-px h-2 bg-track-line mx-auto" />
                <div className="text-center">{Math.round(pos * 1.658)} km</div>
                <div className="w-px h-2 bg-track-line mx-auto" />
              </div>
            ))}

            {/* Signals */}
            {signals.map(signal => (
              <div 
                key={signal.id}
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
                style={{ left: `${signal.position}%` }}
              >
                <div className="flex flex-col items-center space-y-1">
                  <div className={`w-3 h-3 rounded-full ${getSignalColor(signal.aspect)} shadow-lg pulse-alert`} />
                  <div className="text-xs text-center font-mono bg-card px-1 rounded border">
                    {signal.name}
                  </div>
                </div>
              </div>
            ))}

            {/* Trains */}
            {trains.map(train => (
              <div 
                key={train.id}
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 z-10"
                style={{ 
                  left: `${train.position}%`,
                  transition: 'left 0.5s linear'
                }}
              >
                <div className="flex flex-col items-center space-y-1">
                  <div className={`train-marker ${getTrainColor(train)} shadow-lg`} />
                  <div className="text-xs text-center bg-card px-2 py-1 rounded border min-w-max">
                    <div className="font-mono font-semibold">{train.id}</div>
                    <div className="text-muted-foreground">{train.speed} km/h</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Train Legend */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {trains.map(train => (
              <div key={train.id} className="flex items-center space-x-2 p-2 rounded bg-muted/20">
                <div className={`w-3 h-3 rounded ${getTrainColor(train)}`} />
                <div className="flex-1">
                  <div className="font-mono font-semibold">{train.id}</div>
                  <div className="text-muted-foreground text-xs">{train.name}</div>
                </div>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${
                    train.status === 'running' ? 'border-signal-green text-signal-green' :
                    train.status === 'delayed' ? 'border-signal-amber text-signal-amber' :
                    'border-signal-red text-signal-red'
                  }`}
                >
                  {train.status}
                </Badge>
              </div>
            ))}
          </div>

          {/* Signal Legend */}
          <div className="grid grid-cols-5 gap-2 text-xs">
            {signals.map(signal => (
              <div key={signal.id} className="flex items-center space-x-2 p-2 rounded bg-muted/20">
                <div className={`w-2 h-2 rounded-full ${getSignalColor(signal.aspect)}`} />
                <span className="font-mono">{signal.id}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrackVisualization;