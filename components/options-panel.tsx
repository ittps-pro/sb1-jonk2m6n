"use client";

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Router, 
  Wifi, 
  Globe2,
  Shield,
  Monitor,
  Download,
  Terminal,
  Laptop
} from 'lucide-react';

interface OptionsPanelProps {
  config: any;
  setConfig: (config: any) => void;
  activeTab: string;
}

export function OptionsPanel({ config, setConfig, activeTab }: OptionsPanelProps) {
  const formatOptions = [
    { value: 'openwrt', label: 'OpenWrt', icon: Router },
    { value: 'keenetic', label: 'Keenetic NDMS2', icon: Wifi },
    { value: 'linux', label: 'Linux (iptables)', icon: Monitor },
    { value: 'windows', label: 'Windows Route', icon: Globe2 },
    { value: 'linux-cmd', label: 'Linux Commands', icon: Terminal },
    { value: 'windows-cmd', label: 'Windows Commands', icon: Laptop }
  ];

  const getTabOptions = () => {
    switch (activeTab) {
      case 'routing':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block text-slate-200">Export Format</Label>
              <Select value={config.format} onValueChange={(value) => setConfig({...config, format: value})}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-slate-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {formatOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center space-x-2">
                          <Icon className="w-4 h-4" />
                          <span>{option.label}</span>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            
            <Separator className="bg-slate-700" />
            
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-200">Interface Status</Label>
              {config.interfaces.map((iface: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      iface.type === 'default' ? 'bg-green-500' : 
                      iface.type === 'wireguard' ? 'bg-blue-500' : 'bg-purple-500'
                    }`} />
                    <span className="text-sm text-slate-200">{iface.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {iface.type === 'default' ? 'Active' : 'Tunnel'}
                  </Badge>
                </div>
              ))}
            </div>

            <Separator className="bg-slate-700" />
            
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-200">Command Line Options</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant={config.format === 'linux-cmd' ? 'default' : 'outline'}
                  onClick={() => setConfig({...config, format: 'linux-cmd'})}
                  className="border-slate-700 text-slate-200"
                >
                  <Terminal className="w-4 h-4 mr-2" />
                  Linux
                </Button>
                <Button
                  size="sm"
                  variant={config.format === 'windows-cmd' ? 'default' : 'outline'}
                  onClick={() => setConfig({...config, format: 'windows-cmd'})}
                  className="border-slate-700 text-slate-200"
                >
                  <Laptop className="w-4 h-4 mr-2" />
                  Windows
                </Button>
              </div>
            </div>
          </div>
        );
        
      case 'policies':
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-200">Policy Templates</Label>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start border-slate-700 text-slate-200">
                  <Shield className="w-4 h-4 mr-2" />
                  Gaming Optimized
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start border-slate-700 text-slate-200">
                  <Globe2 className="w-4 h-4 mr-2" />
                  Streaming Services
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start border-slate-700 text-slate-200">
                  <Monitor className="w-4 h-4 mr-2" />
                  Work & Business
                </Button>
              </div>
            </div>
            
            <Separator className="bg-slate-700" />
            
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-200">Auto-Detection</Label>
              <div className="flex items-center justify-between">
                <Label htmlFor="auto-ip" className="text-sm text-slate-200">Auto-detect IPs</Label>
                <Switch id="auto-ip" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="dns-over-https" className="text-sm text-slate-200">DNS over HTTPS</Label>
                <Switch id="dns-over-https" />
              </div>
            </div>

            <Separator className="bg-slate-700" />
            
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-200">Command Templates</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setConfig({...config, format: 'linux-cmd'})}
                  className="border-slate-700 text-slate-200"
                >
                  <Terminal className="w-4 h-4 mr-2" />
                  Linux
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setConfig({...config, format: 'windows-cmd'})}
                  className="border-slate-700 text-slate-200"
                >
                  <Laptop className="w-4 h-4 mr-2" />
                  Windows
                </Button>
              </div>
            </div>
          </div>
        );
        
      default:
        return (
          <div className="space-y-4">
            <div className="text-center py-8 text-slate-500">
              <Monitor className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Select a configuration section</p>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className="h-full bg-slate-900/50 border-slate-800">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center space-x-2 text-slate-100">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-md flex items-center justify-center">
            <Router className="w-3 h-3 text-white" />
          </div>
          <span>Options</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {getTabOptions()}
        
        <Separator className="bg-slate-700" />
        
        <div className="space-y-2">
          <Label className="text-sm font-medium text-slate-200">Quick Actions</Label>
          <Button variant="outline" size="sm" className="w-full justify-start border-slate-700 text-slate-200">
            <Download className="w-4 h-4 mr-2" />
            Download Config
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}