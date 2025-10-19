'use client';

import { cn } from '@/lib/utils';
import {
  Router,
  Network,
  Shield,
  Download,
  Upload,
  Settings,
  Globe,
  Activity,
  Database,
  Search,
} from 'lucide-react';

import { Input } from '@/components/ui/input';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'routing', label: 'Routing & Interfaces', icon: Router },
    { id: 'policies', label: 'Policy Templates', icon: Shield },
    { id: 'discovery', label: 'IP Discovery', icon: Globe },
    { id: 'devices', label: 'Device Management', icon: Network },
    { id: 'import', label: 'Import Config', icon: Upload },
    { id: 'export', label: 'Export Config', icon: Download },
    { id: 'monitoring', label: 'Network Monitor', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-slate-900/95 backdrop-blur-sm border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Database className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-lg text-slate-100">RouterFlow</h1>
            <p className="text-xs text-slate-400">Configuration Manager</p>
          </div>
        </div>
      </div>

      <div>Search</div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200',
                'hover:bg-slate-800/70 hover:scale-[1.02]',
                activeTab === item.id
                  ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-300 shadow-lg'
                  : 'text-slate-300 hover:text-slate-100'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
