import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings } from 'lucide-react';

const SystemSettings = () => {
  return (
    <div className="space-y-6">
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Settings className="w-5 h-5 mr-2 text-muted-foreground" />
            System Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>System configuration, user management, and preferences coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemSettings;