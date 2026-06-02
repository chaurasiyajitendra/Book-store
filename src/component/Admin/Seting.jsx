import { useState } from 'react'
import { toast } from 'react-toastify'

const Seting = () => {
  const [config, setConfig] = useState({
    systemName: "METRIC . ARCHIVE",
    refreshRate: "60",
    autoBackup: true,
    verboseLogs: false,
    maintenanceMode: false
  })

  const handleToggle = (key) => {
    setConfig(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setConfig(prev => ({ ...prev, [name]: value }))
  }

  const handleSaveConfig = (e) => {
    e.preventDefault()
    toast.success("System parameters updated successfully")
  }

  return (
    <div className="max-w-2xl space-y-10 animate-fadeIn">
      
      {/* ================= CONFIGURATION PROFILE FORM ================= */}
      <form onSubmit={handleSaveConfig} className="space-y-8">
        
        {/* Core Global Metadata Variables */}
        <div className="bg-white border border-[#e2e8f0] rounded p-8 shadow-sm space-y-6">
          <div className="pb-4 border-b border-[#e2e8f0]">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#64748b] uppercase block mb-1">
              Core Parameters // Identity
            </span>
            <h3 className="text-sm font-bold font-mono uppercase text-[#111827]">
              Global System Definitions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* System Title Variable */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Archive Alias Label</label>
              <input 
                type="text"
                name="systemName"
                value={config.systemName}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none transition-all"
              />
            </div>

            {/* Refresh Clock Scope */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono tracking-wider uppercase text-[#475569]">Data Cycle Refresh Rate (s)</label>
              <select 
                name="refreshRate"
                value={config.refreshRate}
                onChange={handleInputChange}
                className="px-3 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-[#f8fafc] focus:bg-white focus:border-[#111827] outline-none appearance-none cursor-pointer"
              >
                <option value="15">15 Seconds</option>
                <option value="30">30 Seconds</option>
                <option value="60">60 Seconds (Default)</option>
                <option value="300">300 Seconds</option>
              </select>
            </div>
          </div>
        </div>

        {/* ================= TELEMETRY & SYSTEM BOOLEANS ================= */}
        <div className="bg-white border border-[#e2e8f0] rounded p-8 shadow-sm space-y-6">
          <div className="pb-4 border-b border-[#e2e8f0]">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#64748b] uppercase block mb-1">
              Functional Matrix // Flags
            </span>
            <h3 className="text-sm font-bold font-mono uppercase text-[#111827]">
              Operational State Toggles
            </h3>
          </div>

          <div className="space-y-4 font-mono text-xs text-[#111827]">
            {/* Toggle Variable 1 */}
            <div className="flex items-center justify-between py-3 border-b border-[#f1f5f9]">
              <div className="max-w-md pr-4">
                <p className="font-bold">Automated Storage Synchronization</p>
                <p className="text-[#64748b] text-[11px] mt-0.5">Persist active system changes downstream to browser mirror states dynamically.</p>
              </div>
              <input 
                type="checkbox" 
                checked={config.autoBackup}
                onChange={() => handleToggle('autoBackup')}
                className="accent-[#111827] h-4 w-4 cursor-pointer shrink-0" 
              />
            </div>

            {/* Toggle Variable 2 */}
            <div className="flex items-center justify-between py-3 border-b border-[#f1f5f9]">
              <div className="max-w-md pr-4">
                <p className="font-bold">Verbose Trace Mode</p>
                <p className="text-[#64748b] text-[11px] mt-0.5">Stream granular hardware terminal execution processes straight into UI diagnostic layouts.</p>
              </div>
              <input 
                type="checkbox" 
                checked={config.verboseLogs}
                onChange={() => handleToggle('verboseLogs')}
                className="accent-[#111827] h-4 w-4 cursor-pointer shrink-0" 
              />
            </div>

            {/* Toggle Variable 3 */}
            <div className="flex items-center justify-between py-3">
              <div className="max-w-md pr-4">
                <p className="font-bold text-red-600">Restrict Public Write Node</p>
                <p className="text-[#64748b] text-[11px] mt-0.5">Lock down global mutations and place user creation fields under temporary suspension bounds.</p>
              </div>
              <input 
                type="checkbox" 
                checked={config.maintenanceMode}
                onChange={() => handleToggle('maintenanceMode')}
                className="accent-red-600 h-4 w-4 cursor-pointer shrink-0" 
              />
            </div>
          </div>
        </div>

        {/* ================= FORWARD COMMIT BUTTON ================= */}
        <div className="flex justify-end pt-2">
          <button 
            type="submit"
            className="px-6 py-2.5 font-mono text-xs bg-[#111827] text-white rounded hover:bg-[#1f2937] uppercase tracking-widest font-bold transition-all shadow-sm"
          >
            [ Save Operational Parameters ]
          </button>
        </div>

      </form>
    </div>
  )
}

export default Seting