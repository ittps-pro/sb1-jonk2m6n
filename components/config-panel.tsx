'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Plus,
  Trash2,
  Search,
  Router,
  Shield,
  Globe,
  Network,
  Settings,
  RefreshCw,
} from 'lucide-react';
import { useState } from 'react';

interface ConfigPanelProps {
  config: any;
  setConfig: (config: any) => void;
  activeTab: string;
}

export function ConfigPanel({
  config,
  setConfig,
  activeTab,
}: ConfigPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);

  const addInterface = () => {
    const newInterface = {
      name: `interface_${config.interfaces.length + 1}`,
      type: 'custom',
      gateway: '',
      description: '',
    };
    setConfig({
      ...config,
      interfaces: [...config.interfaces, newInterface],
    });
  };

  const removeInterface = (index: number) => {
    setConfig({
      ...config,
      interfaces: config.interfaces.filter((_: any, i: number) => i !== index),
    });
  };

  const updateInterface = (index: number, field: string, value: string) => {
    const updatedInterfaces = [...config.interfaces];
    updatedInterfaces[index] = { ...updatedInterfaces[index], [field]: value };
    setConfig({ ...config, interfaces: updatedInterfaces });
  };

  const detectIPs = async (domains: string[]) => {
    setIsDetecting(true);
    // Simulate IP detection

    // toast()

    // axios.get("")

    console.log(domains);

    setTimeout(() => {
      const mockIPs = domains
        .map(() =>
          Array.from(
            { length: Math.floor(Math.random() * 3) + 1 },
            () =>
              `${Math.floor(Math.random() * 255)}.${Math.floor(
                Math.random() * 255
              )}.${Math.floor(Math.random() * 255)}.${Math.floor(
                Math.random() * 255
              )}`
          )
        )
        .flat();
      setIsDetecting(false);
      return mockIPs;
    }, 2000);
  };

  const renderContent = () => {
    let localContent = [];

    let remoteContent = [];

    switch (activeTab) {
      case 'routing':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-100">
                Network Interfaces
              </h3>
              <Button
                onClick={addInterface}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Interface
              </Button>
            </div>

            <div className="space-y-4">
              {config.interfaces.map((iface: any, index: number) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Interface Name
                        </Label>
                        <Input
                          value={iface.name}
                          onChange={(e) =>
                            updateInterface(index, 'name', e.target.value)
                          }
                          className="bg-slate-900 border-slate-600 text-slate-100"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Type
                        </Label>
                        <Select
                          value={iface.type}
                          onValueChange={(value) =>
                            updateInterface(index, 'type', value)
                          }
                        >
                          <SelectTrigger className="bg-slate-900 border-slate-600 text-slate-100">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            <SelectItem value="default">
                              Default Gateway
                            </SelectItem>
                            <SelectItem value="wireguard">
                              WireGuard Tunnel
                            </SelectItem>
                            <SelectItem value="openvpn">
                              OpenVPN Tunnel
                            </SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Gateway
                        </Label>
                        <Input
                          value={iface.gateway}
                          onChange={(e) =>
                            updateInterface(index, 'gateway', e.target.value)
                          }
                          placeholder="192.168.1.1"
                          className="bg-slate-900 border-slate-600 text-slate-100"
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeInterface(index)}
                          disabled={index < 2}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Label className="text-sm font-medium mb-2 block text-slate-200">
                        Description
                      </Label>
                      <Input
                        value={iface.description}
                        onChange={(e) =>
                          updateInterface(index, 'description', e.target.value)
                        }
                        placeholder="Interface description"
                        className="bg-slate-900 border-slate-600 text-slate-100"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'policies':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-100">
                Routing Policies
              </h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-700 text-slate-200"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Detect All IPs
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {config.policies.map((policy: any, index: number) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-slate-100">
                        {policy.service}
                      </h4>
                      <Badge
                        className={`${
                          policy.interface === 'eu'
                            ? 'bg-blue-600'
                            : policy.interface === 'main'
                            ? 'bg-green-600'
                            : 'bg-purple-600'
                        }`}
                      >
                        via {policy.interface}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Domains
                        </Label>
                        <Textarea
                          value={policy.domains.join('\n')}
                          onChange={(e) => {
                            const updatedPolicies = [...config.policies];
                            updatedPolicies[index] = {
                              ...updatedPolicies[index],
                              domains: e.target.value
                                .split('\n')
                                .filter((d) => d.trim()),
                            };
                            setConfig({ ...config, policies: updatedPolicies });
                          }}
                          className="bg-slate-900 border-slate-600 h-20 text-slate-100"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Interface
                        </Label>
                        <Select
                          value={policy.interface}
                          onValueChange={(value) => {
                            const updatedPolicies = [...config.policies];
                            updatedPolicies[index] = {
                              ...updatedPolicies[index],
                              interface: value,
                            };
                            setConfig({ ...config, policies: updatedPolicies });
                          }}
                        >
                          <SelectTrigger className="bg-slate-900 border-slate-600 text-slate-100">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            {config.interfaces.map((iface: any) => (
                              <SelectItem key={iface.name} value={iface.name}>
                                {iface.name} ({iface.type})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full mt-2 border-slate-700 text-slate-200"
                          onClick={() => detectIPs(policy.domains)}
                          disabled={isDetecting}
                        >
                          <RefreshCw
                            className={`w-4 h-4 mr-2 ${
                              isDetecting ? 'animate-spin' : ''
                            }`}
                          />
                          Detect IPs
                        </Button>
                      </div>
                    </div>

                    {policy.ips && policy.ips.length > 0 && (
                      <div className="mt-3">
                        <Label className="text-sm font-medium mb-2 block text-slate-200">
                          Detected IPs
                        </Label>
                        <div className="flex flex-wrap gap-1">
                          {policy.ips.map((ip: string, ipIndex: number) => (
                            <Badge
                              key={ipIndex}
                              variant="outline"
                              className="text-xs"
                            >
                              {ip}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'discovery':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-100">
              IP Address Discovery
            </h3>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block text-slate-200">
                      Domain/Service
                    </Label>
                    <Input
                      placeholder="Enter domain or service name"
                      className="bg-slate-900 border-slate-600 text-slate-100"
                    />
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Search className="w-4 h-4 mr-2" />
                    Discover IP Addresses
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-base text-slate-100">
                  Bulk Discovery
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Enter multiple domains (one per line)"
                    className="bg-slate-900 border-slate-600 h-32 text-slate-100"
                  />
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Batch Discover
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'devices':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-100">
              Device Management
            </h3>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-base text-slate-100">
                  Keenetic NDMS2 API
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block text-slate-200">
                      Router IP Address
                    </Label>
                    <Input
                      placeholder="192.168.1.1"
                      className="bg-slate-900 border-slate-600 text-slate-100"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block text-slate-200">
                      Username
                    </Label>
                    <Input
                      placeholder="admin"
                      className="bg-slate-900 border-slate-600 text-slate-100"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block text-slate-200">
                      Password
                    </Label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="bg-slate-900 border-slate-600 text-slate-100"
                    />
                  </div>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    <Network className="w-4 h-4 mr-2" />
                    Connect to Router
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64 text-slate-500">
            <div className="text-center">
              <Settings className="w-12 h-12 mx-auto mb-4" />
              <p>Select a configuration option from the sidebar</p>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className="h-full bg-slate-900/50 border-slate-800">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center space-x-2 text-slate-100">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-md flex items-center justify-center">
            <Router className="w-3 h-3 text-white" />
          </div>
          <span>Configuration</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="overflow-y-auto max-h-[calc(100vh-12rem)]">
        {renderContent()}
      </CardContent>
    </Card>
  );
}
