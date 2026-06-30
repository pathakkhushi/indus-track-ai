import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  CloudRain, 
  Sun, 
  CloudFog, 
  Thermometer,
  Wind,
  Eye,
  AlertTriangle
} from 'lucide-react';

interface Train {
  id: string;
  name: string;
  type: 'express' | 'freight' | 'passenger';
  position: number;
  speed: number;
  direction: 'forward' | 'backward';
  status: 'running' | 'stopped' | 'delayed' | 'maintenance';
  passengers?: number;
  priority: number;
  fuelLevel: number;
  aiPrediction: {
    nextAction: string;
    confidence: number;
    estimatedDelay: number;
  };
}

interface Signal {
  id: string;
  position: number;
  aspect: 'green' | 'amber' | 'red' | 'offline';
  name: string;
  aiControlled: boolean;
  nextChange?: number;
}

interface WeatherCondition {
  type: 'clear' | 'rain' | 'fog';
  visibility: number;
  temperature: number;
  windSpeed: number;
  impact: 'none' | 'minor' | 'major';
}

const EnhancedTrackVisualization = () => {
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'standard' | 'ai' | 'weather'>('standard');
  const [selectedTrain, setSelectedTrain] = useState<string | null>(null);
  
  const [trains, setTrains] = useState<Train[]>([
    { 
      id: '12001', 
      name: 'Shatabdi Express', 
      type: 'express', 
      position: 25, 
      speed: 110, 
      direction: 'forward', 
      status: 'running',
      passengers: 847,
      priority: 1,
      fuelLevel: 78,
      aiPrediction: {
        nextAction: 'Maintain speed, clear track ahead',
        confidence: 92,
        estimatedDelay: 0
      }
    },
    { 
      id: '52471', 
      name: 'Container Express', 
      type: 'freight', 
      position: 65, 
      speed: 45, 
      direction: 'forward', 
      status: 'running',
      priority: 3,
      fuelLevel: 85,
      aiPrediction: {
        nextAction: 'Reduce speed for signal ahead',
        confidence: 87,
        estimatedDelay: 3
      }
    },
    { 
      id: '16209', 
      name: 'Mysore Express', 
      type: 'passenger', 
      position: 80, 
      speed: 0, 
      direction: 'backward', 
      status: 'maintenance',
      passengers: 1456,
      priority: 2,
      fuelLevel: 45,
      aiPrediction: {
        nextAction: 'Await maintenance completion',
        confidence: 95,
        estimatedDelay: 25
      }
    },
  ]);

  const [signals, setSignals] = useState<Signal[]>([
    { id: 'S001', position: 10, aspect: 'green', name: 'Main Home', aiControlled: true, nextChange: 45 },
    { id: 'S002', position: 30, aspect: 'amber', name: 'Outer', aiControlled: true, nextChange: 12 },
    { id: 'S003', position: 50, aspect: 'green', name: 'Starter', aiControlled: false },
    { id: 'S004', position: 70, aspect: 'red', name: 'Block Hut', aiControlled: true, nextChange: 8 },
    { id: 'S005', position: 90, aspect: 'green', name: 'Home End', aiControlled: true },
  ]);

  const [weather] = useState<WeatherCondition>({
    type: 'rain',
    visibility: 2.5,
    temperature: 28,
    windSpeed: 15,
    impact: 'minor'
  });

  // Enhanced train movement simulation with AI
  useEffect(() => {
    const interval = setInterval(() => {
      setTrains(prevTrains => 
        prevTrains.map(train => {
          if (train.status === 'running') {
            const weatherFactor = weather.type === 'rain' ? 0.8 : weather.type === 'fog' ? 0.6 : 1;
            const baseSpeed = train.speed * weatherFactor;
            const speed = baseSpeed / 3600;
            const direction = train.direction === 'forward' ? 1 : -1;
            let newPosition = train.position + (direction * speed * 0.3);
            
            // Wrap around track
            if (newPosition > 100) newPosition = 0;
            if (newPosition < 0) newPosition = 100;
            
            // AI prediction updates
            const confidence = Math.max(80, Math.min(98, train.aiPrediction.confidence + (Math.random() - 0.5) * 5));
            
            return { 
              ...train, 
              position: newPosition,
              aiPrediction: {
                ...train.aiPrediction,
                confidence
              }
            };
          }
          return train;
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, [weather]);

  const getTrainColor = (train: Train) => {
    if (viewMode === 'ai') {
      // Color based on AI confidence
      if (train.aiPrediction.confidence >= 90) return 'bg-signal-green shadow-lg';
      if (train.aiPrediction.confidence >= 80) return 'bg-signal-amber shadow-lg';
      return 'bg-signal-red shadow-lg';
    }
    
    if (train.status === 'stopped') return 'bg-signal-red';
    if (train.status === 'delayed') return 'bg-signal-amber';
    if (train.status === 'maintenance') return 'bg-status-maintenance';
    
    switch (train.type) {
      case 'express': return 'bg-train-express';
      case 'freight': return 'bg-train-freight';
      case 'passenger': return 'bg-train-passenger';
      default: return 'bg-muted';
    }
  };

  const getSignalColor = (signal: Signal) => {
    if (signal.aspect === 'offline') return 'bg-muted animate-pulse';
    
    const baseColor = signal.aspect === 'green' ? 'bg-signal-green' :
                     signal.aspect === 'amber' ? 'bg-signal-amber' : 'bg-signal-red';
    
    return signal.aiControlled ? `${baseColor} animate-glow` : baseColor;
  };

  const getWeatherIcon = () => {
    switch (weather.type) {
      case 'clear': return <Sun className="w-4 h-4 text-weather-clear" />;
      case 'rain': return <CloudRain className="w-4 h-4 text-weather-rain" />;
      case 'fog': return <CloudFog className="w-4 h-4 text-weather-fog" />;
    }
  };

  const trackOverlay = () => {
    if (viewMode === 'weather' && weather.type === 'fog') {
      return (
        <div className="absolute inset-0 bg-weather-fog/20 backdrop-blur-sm rounded-lg pointer-events-none" />
      );
    }
    if (viewMode === 'weather' && weather.type === 'rain') {
      return (
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className="absolute w-px h-4 bg-weather-rain animate-data-flow"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                top: `${Math.random() * 80}%`
              }}
            />
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="control-panel">
      <CardHeader>
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <CardTitle className="text-lg">AI-Enhanced Track Visualization</CardTitle>
            <div className="flex items-center space-x-2 text-sm">
              {getWeatherIcon()}
              <span>{weather.temperature}°C</span>
              <Wind className="w-3 h-3" />
              <span>{weather.windSpeed} km/h</span>
              <Eye className="w-3 h-3" />
              <span>{weather.visibility} km</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 flex-wrap">
            {/* View Mode Toggle */}
            <div className="flex rounded-lg bg-muted/30 p-1">
              <Button 
                variant={viewMode === 'standard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('standard')}
              >
                Standard
              </Button>
              <Button 
                variant={viewMode === 'ai' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('ai')}
                className="text-ai-primary"
              >
                AI View
              </Button>
              <Button 
                variant={viewMode === 'weather' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('weather')}
              >
                Weather
              </Button>
            </div>
            
            {/* Zoom Controls */}
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-mono px-2">{Math.round(zoom * 100)}%</span>
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(3, zoom + 0.1))}>
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setZoom(1)}>
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          {/* Track Section Info */}
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span className="font-semibold">Mumbai Central - Pune Junction</span>
              <span className="text-muted-foreground">165.8 km • Double Line Electrified</span>
              {weather.impact !== 'none' && (
                <Badge 
                  variant="outline" 
                  className={`${
                    weather.impact === 'major' ? 'border-signal-red text-signal-red' : 
                    'border-signal-amber text-signal-amber'
                  }`}
                >
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Weather Impact: {weather.impact}
                </Badge>
              )}
            </div>
            {viewMode === 'ai' && (
              <Badge className="bg-ai-primary text-white">
                AI Optimization Active
              </Badge>
            )}
          </div>

          {/* Enhanced Track Visualization */}
          <div 
            className="relative w-full h-40 track-segment rounded-lg overflow-hidden"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'left center' }}
          >
            {/* Weather Overlay */}
            {trackOverlay()}
            
            {/* Track Infrastructure */}
            <div className="absolute top-1/4 left-0 w-full h-3 bg-track-line/60 rounded-full" />
            <div className="absolute top-3/4 left-0 w-full h-3 bg-track-line/60 rounded-full" />
            
            {/* Electrification Lines */}
            <div className="absolute top-1/6 left-0 w-full h-0.5 bg-railway-orange/70" />
            <div className="absolute top-5/6 left-0 w-full h-0.5 bg-railway-orange/70" />
            
            {/* Distance Markers */}
            {[0, 20, 40, 60, 80, 100].map(pos => (
              <div 
                key={pos} 
                className="absolute top-0 h-full flex flex-col justify-between text-xs text-muted-foreground" 
                style={{ left: `${pos}%` }}
              >
                <div className="w-px h-3 bg-track-line mx-auto" />
                <div className="text-center font-mono">{Math.round(pos * 1.658)} km</div>
                <div className="w-px h-3 bg-track-line mx-auto" />
              </div>
            ))}

            {/* AI Route Optimization Lines */}
            {viewMode === 'ai' && (
              <div className="absolute top-1/2 left-0 w-full h-px bg-ai-primary/50 animate-data-flow" />
            )}

            {/* Signals with AI Enhancement */}
            {signals.map(signal => (
              <div 
                key={signal.id}
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 z-20"
                style={{ left: `${signal.position}%` }}
              >
                <div className="flex flex-col items-center space-y-1">
                  <div className={`w-4 h-4 rounded-full ${getSignalColor(signal)} shadow-lg border-2 border-white/20`}>
                    {signal.aiControlled && viewMode === 'ai' && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-ai-primary rounded-full animate-pulse" />
                    )}
                  </div>
                  <div className="text-xs text-center font-mono bg-card/90 px-2 py-1 rounded border backdrop-blur-sm">
                    <div className="font-semibold">{signal.name}</div>
                    {signal.nextChange && viewMode === 'ai' && (
                      <div className="text-ai-primary text-[10px]">{signal.nextChange}s</div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Enhanced Trains */}
            {trains.map(train => (
              <div 
                key={train.id}
                className={`absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 z-30 cursor-pointer ${
                  selectedTrain === train.id ? 'scale-110' : ''
                }`}
                style={{ 
                  left: `${train.position}%`,
                  transition: 'left 0.5s linear, transform 0.3s ease'
                }}
                onClick={() => setSelectedTrain(selectedTrain === train.id ? null : train.id)}
              >
                <div className="flex flex-col items-center space-y-2">
                  {/* Train Marker */}
                  <div className={`relative train-marker ${getTrainColor(train)} border-2 border-white/30`}>
                    {/* Priority Indicator */}
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full text-[8px] font-bold flex items-center justify-center text-white ${
                      train.priority === 1 ? 'bg-signal-red' :
                      train.priority === 2 ? 'bg-signal-amber' : 'bg-signal-green'
                    }`}>
                      {train.priority}
                    </div>
                    
                    {/* AI Confidence Ring */}
                    {viewMode === 'ai' && (
                      <div className="absolute -inset-1 rounded-sm border-2 border-ai-primary/50 animate-pulse" />
                    )}
                  </div>
                  
                  {/* Train Info Card */}
                  <div className={`text-xs text-center bg-card/95 px-3 py-2 rounded-lg border backdrop-blur-sm min-w-max transition-all duration-300 ${
                    selectedTrain === train.id ? 'scale-110 border-primary' : ''
                  }`}>
                    <div className="font-mono font-bold text-primary">{train.id}</div>
                    <div className="text-muted-foreground text-[10px]">{train.name}</div>
                    <div className="font-mono text-[10px]">{train.speed} km/h</div>
                    
                    {/* Extended Info for Selected Train */}
                    {selectedTrain === train.id && (
                      <div className="mt-2 space-y-1 border-t pt-2">
                        {train.passengers && (
                          <div className="text-[9px]">Passengers: {train.passengers}</div>
                        )}
                        <div className="text-[9px]">
                          Fuel: 
                          <Progress 
                            value={train.fuelLevel} 
                            className="w-12 h-1 ml-1 inline-block" 
                          />
                          {train.fuelLevel}%
                        </div>
                        {viewMode === 'ai' && (
                          <div className="text-[9px] text-ai-primary border-t pt-1">
                            <div>AI: {train.aiPrediction.confidence}% confidence</div>
                            <div className="text-[8px]">{train.aiPrediction.nextAction}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Insights Panel */}
          {viewMode === 'ai' && (
            <div className="bg-ai-primary/10 border border-ai-primary/30 rounded-lg p-4">
              <h4 className="font-semibold text-ai-primary mb-3 flex items-center">
                <Badge className="mr-2 bg-ai-primary">AI</Badge>
                Real-Time Optimization Insights
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Route Efficiency</div>
                  <div className="text-lg font-bold text-ai-primary">94.7%</div>
                  <div className="text-xs text-signal-green">+2.3% optimized</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Predicted Delays</div>
                  <div className="text-lg font-bold text-signal-amber">2.4 min</div>
                  <div className="text-xs text-signal-red">Weather impact</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Energy Savings</div>
                  <div className="text-lg font-bold text-signal-green">12.8%</div>
                  <div className="text-xs text-muted-foreground">vs manual control</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default EnhancedTrackVisualization;