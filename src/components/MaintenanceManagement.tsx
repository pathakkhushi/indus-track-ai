import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench } from 'lucide-react';

const MaintenanceManagement = () => {
  return (
    <div className="space-y-6">
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Wrench className="w-5 h-5 mr-2 text-signal-amber" />
            Maintenance Management System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>Advanced maintenance scheduling and predictive analytics coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceManagement;