import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Clock, Signal, Wrench, X, CheckCircle } from 'lucide-react';

interface AlertData {
  id: string;
  type: 'conflict' | 'delay' | 'signal' | 'maintenance';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  location: string;
  timestamp: Date;
}

interface AlertsPanelProps {
  alerts: AlertData[];
}

const AlertsPanel = ({ alerts }: AlertsPanelProps) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'conflict': return <AlertTriangle className="w-4 h-4" />;
      case 'delay': return <Clock className="w-4 h-4" />;
      case 'signal': return <Signal className="w-4 h-4" />;
      case 'maintenance': return <Wrench className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-signal-red text-signal-red bg-signal-red/10';
      case 'high': return 'border-signal-amber text-signal-amber bg-signal-amber/10';
      case 'medium': return 'border-railway-orange text-railway-orange bg-railway-orange/10';
      case 'low': return 'border-muted-foreground text-muted-foreground bg-muted/10';
      default: return 'border-muted text-muted-foreground';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    return `${diffInHours}h ago`;
  };

  const criticalAlerts = alerts.filter(alert => alert.severity === 'critical');
  const otherAlerts = alerts.filter(alert => alert.severity !== 'critical');

  return (
    <Card className="control-panel">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-signal-red" />
            Active Alerts
          </CardTitle>
          <Badge variant="outline" className="border-signal-red text-signal-red">
            {alerts.length} Total
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Critical Alerts */}
        {criticalAlerts.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-signal-red">🚨 Critical Alerts</h3>
            {criticalAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-4 rounded-lg border-2 ${getSeverityColor(alert.severity)} pulse-alert`}
              >
                <div className="flex items-start justify-between space-x-3">
                  <div className="flex items-start space-x-2 flex-1">
                    <div className="mt-0.5 text-signal-red">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">
                        {alert.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        📍 {alert.location}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ⏰ {getTimeAgo(alert.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                      <CheckCircle className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Other Alerts */}
        {otherAlerts.length > 0 && (
          <div className="space-y-3">
            {criticalAlerts.length > 0 && (
              <h3 className="text-sm font-semibold text-muted-foreground">Other Alerts</h3>
            )}
            {otherAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start justify-between space-x-3">
                  <div className="flex items-start space-x-2 flex-1">
                    <div className="mt-0.5">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">
                        {alert.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center space-x-3">
                        <span>📍 {alert.location}</span>
                        <span>⏰ {getTimeAgo(alert.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getSeverityColor(alert.severity)}`}
                  >
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Alerts */}
        {alerts.length === 0 && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-signal-green mx-auto mb-3" />
            <div className="text-lg font-semibold text-signal-green">All Clear</div>
            <div className="text-sm text-muted-foreground">No active alerts in the system</div>
          </div>
        )}

        {/* Alert Statistics */}
        <div className="border-t pt-4 mt-4">
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="text-center p-2 rounded bg-signal-red/10 border border-signal-red/30">
              <div className="font-semibold text-signal-red">{criticalAlerts.length}</div>
              <div className="text-muted-foreground">Critical</div>
            </div>
            <div className="text-center p-2 rounded bg-signal-amber/10 border border-signal-amber/30">
              <div className="font-semibold text-signal-amber">
                {alerts.filter(a => a.severity === 'high').length}
              </div>
              <div className="text-muted-foreground">High</div>
            </div>
            <div className="text-center p-2 rounded bg-railway-orange/10 border border-railway-orange/30">
              <div className="font-semibold text-railway-orange">
                {alerts.filter(a => a.severity === 'medium').length}
              </div>
              <div className="text-muted-foreground">Medium</div>
            </div>
            <div className="text-center p-2 rounded bg-muted/10 border border-muted/30">
              <div className="font-semibold text-muted-foreground">
                {alerts.filter(a => a.severity === 'low').length}
              </div>
              <div className="text-muted-foreground">Low</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AlertsPanel;
