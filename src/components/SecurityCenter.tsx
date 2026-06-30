import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

const SecurityCenter = () => {
  return (
    <div className="space-y-6">
      <Card className="control-panel">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Shield className="w-5 h-5 mr-2 text-signal-red" />
            Safety & Security Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>Comprehensive security monitoring and emergency response systems coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecurityCenter;