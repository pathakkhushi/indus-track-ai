import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Train, 
  Brain, 
  Route, 
  Wrench, 
  Shield, 
  BarChart3, 
  Settings, 
  Bell,
  Menu,
  X
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: any;
  badge?: string;
  color?: string;
}

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Control Center', icon: Train, color: 'text-railway-blue' },
    { id: 'ai-analytics', label: 'AI Analytics', icon: Brain, badge: 'AI', color: 'text-ai-primary' },
    { id: 'route-optimizer', label: 'Route Optimizer', icon: Route, color: 'text-signal-green' },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, badge: '3', color: 'text-signal-amber' },
    { id: 'security', label: 'Safety & Security', icon: Shield, color: 'text-signal-red' },
    { id: 'reports', label: 'Analytics & Reports', icon: BarChart3, color: 'text-railway-orange' },
    { id: 'settings', label: 'System Settings', icon: Settings, color: 'text-muted-foreground' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="control-panel rounded-xl p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Train className="w-6 h-6 text-railway-blue" />
            <span className="text-lg font-bold">Railway AI Control</span>
          </div>
          <Badge variant="outline" className="hidden md:inline-flex">
            Multi-Zone Operations
          </Badge>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => onPageChange(item.id)}
                className={`relative ${isActive ? 'bg-primary' : 'hover:bg-muted/50'} ${item.color}`}
              >
                <Icon className="w-4 h-4 mr-2" />
                <span className="hidden xl:inline">{item.label}</span>
                <span className="xl:hidden">{item.label.split(' ')[0]}</span>
                {item.badge && (
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs h-4 min-w-4 px-1"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={toggleMenu}
          className="lg:hidden"
        >
          {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>

        {/* Notifications */}
        <div className="hidden lg:flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Bell className="w-4 h-4" />
            <Badge variant="destructive" className="ml-1 text-xs h-4 min-w-4 px-1">
              7
            </Badge>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`justify-start ${isActive ? 'bg-primary' : 'hover:bg-muted/50'} ${item.color}`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge 
                      variant="secondary" 
                      className="ml-auto text-xs"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;