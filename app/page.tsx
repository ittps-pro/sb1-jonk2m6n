"use client";

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { ConfigPanel } from '@/components/config-panel';
import { OptionsPanel } from '@/components/options-panel';
import { OutputPanel } from '@/components/output-panel';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('routing');
  const [config, setConfig] = useState({
    interfaces: [
      { name: 'main', type: 'default', gateway: '192.168.1.1', description: 'Default ISP Gateway' },
      { name: 'eu', type: 'wireguard', gateway: '10.0.0.1', description: 'WireGuard EU Tunnel' },
      { name: 'custom', type: 'custom', gateway: '', description: 'Custom Configuration' }
    ],
    policies: [
      { service: 'YouTube', domains: ['youtube.com', '*.googlevideo.com'], interface: 'eu', ips: [] },
      { service: 'Google', domains: ['google.com', '*.googleapis.com'], interface: 'eu', ips: [] },
      { service: 'Yandex', domains: ['yandex.ru', '*.yandex.ru'], interface: 'main', ips: [] },
      { service: 'Kinopoisk', domains: ['kinopoisk.ru', '*.kinopoisk.ru'], interface: 'main', ips: [] },
      { service: 'Microsoft Copilot', domains: ['copilot.microsoft.com'], interface: 'eu', ips: [] }
    ],
    format: 'openwrt',
    devices: []
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-64">
        <Header />
        <main className="p-6">
          <div className="grid grid-cols-12 gap-6 h-[calc(100vh-8rem)]">
            <div className="col-span-3">
              <OptionsPanel config={config} setConfig={setConfig} activeTab={activeTab} />
            </div>
            <div className="col-span-6">
              <ConfigPanel config={config} setConfig={setConfig} activeTab={activeTab} />
            </div>
            <div className="col-span-3">
              <OutputPanel config={config} activeTab={activeTab} setConfig={setConfig} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}