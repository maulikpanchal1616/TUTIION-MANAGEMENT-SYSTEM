"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, Shield, CreditCard, Bell, Save, CheckCircle2 } from "lucide-react"

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState("institute")
  
  const [settings, setSettings] = useState({
    institute: {
      name: "Knowledge Group Tuition",
      email: "admin@knowledgegroup.edu",
      address: "123 Education Hub, Sector 4, Silicon City"
    },
    security: {
      require2FA: false,
      passwordExpiry: "90",
      sessionTimeout: "30"
    },
    billing: {
      currency: "USD",
      taxRate: "5",
      lateFee: "10"
    },
    alerts: {
      systemMaintenance: false,
      announcementText: "Welcome to the new academic year!"
    }
  })

  useEffect(() => {
    const savedSettings = localStorage.getItem('kgt_platform_settings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  const handleSave = () => {
    setLoading(true)
    localStorage.setItem('kgt_platform_settings', JSON.stringify(settings))
    
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 800)
  }

  const updateSetting = (category: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const tabs = [
    { id: "institute", label: "Institute Profile", icon: Building2 },
    { id: "security", label: "Security & Roles", icon: Shield },
    { id: "billing", label: "Billing & Fees", icon: CreditCard },
    { id: "alerts", label: "Global Alerts", icon: Bell },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto relative">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Platform Settings</h1>
        <p className="text-slate-500">Configure global platform rules, billing, and security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <div className="space-y-2">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all text-sm ${
                activeTab === tab.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <tab.icon className="w-5 h-5" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="md:col-span-3 bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden relative">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {tabs.find(t => t.id === activeTab)?.label}
              </h3>
              <p className="text-sm text-slate-500 mt-1">Manage configurations for this module.</p>
            </div>
            {saved && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-xl text-sm font-bold border border-green-200">
                <CheckCircle2 className="w-4 h-4" /> Settings Saved
              </motion.div>
            )}
          </div>
          
          <div className="p-8 space-y-6">
            
            {activeTab === 'institute' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Institute Name</label>
                  <input type="text" value={settings.institute.name} onChange={(e) => updateSetting('institute', 'name', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Contact Email</label>
                  <input type="email" value={settings.institute.email} onChange={(e) => updateSetting('institute', 'email', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700">Physical Address</label>
                  <textarea rows={3} value={settings.institute.address} onChange={(e) => updateSetting('institute', 'address', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors resize-none font-medium" />
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-2 md:col-span-2 flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div>
                    <label className="text-sm font-bold text-slate-700 block">Require 2FA for Admins</label>
                    <span className="text-xs text-slate-500">Enforce two-factor authentication for dashboard access.</span>
                  </div>
                  <input type="checkbox" checked={settings.security.require2FA} onChange={(e) => updateSetting('security', 'require2FA', e.target.checked)} className="w-5 h-5 text-indigo-600 rounded" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Password Expiry (Days)</label>
                  <input type="number" value={settings.security.passwordExpiry} onChange={(e) => updateSetting('security', 'passwordExpiry', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Session Timeout (Minutes)</label>
                  <input type="number" value={settings.security.sessionTimeout} onChange={(e) => updateSetting('security', 'sessionTimeout', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Default Currency</label>
                  <select value={settings.billing.currency} onChange={(e) => updateSetting('billing', 'currency', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium">
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="INR">INR (₹)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Tax Rate (%)</label>
                    <input type="number" value={settings.billing.taxRate} onChange={(e) => updateSetting('billing', 'taxRate', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Late Fee (%)</label>
                    <input type="number" value={settings.billing.lateFee} onChange={(e) => updateSetting('billing', 'lateFee', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors font-medium" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-2 flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                  <div>
                    <label className="text-sm font-bold block">Enable Maintenance Mode</label>
                    <span className="text-xs opacity-80">Students will see a maintenance screen when logging in.</span>
                  </div>
                  <input type="checkbox" checked={settings.alerts.systemMaintenance} onChange={(e) => updateSetting('alerts', 'systemMaintenance', e.target.checked)} className="w-5 h-5 text-amber-600 rounded" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Global Dashboard Announcement</label>
                  <textarea rows={3} value={settings.alerts.announcementText} onChange={(e) => updateSetting('alerts', 'announcementText', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors resize-none font-medium" placeholder="Text to show at the top of the student dashboard..." />
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button 
                onClick={handleSave}
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white rounded-xl font-bold transition-all flex items-center gap-2 active:scale-95 shadow-md"
              >
                <Save className="w-5 h-5" /> {loading ? "Saving..." : "Save Configuration"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
