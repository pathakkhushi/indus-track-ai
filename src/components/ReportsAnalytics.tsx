import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';

const ReportsAnalytics = () => {
  return (
    <div className="space-y-6">
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-railway-orange" />
            Analytics & Reports Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>Advanced analytics, reporting, and business intelligence features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsAnalytics;