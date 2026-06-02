import  { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteUser } from '../../App/features/userSlice' // Adjust path if needed
import { toast } from 'react-toastify'

const SystemUser = () => {
  const dispatch = useDispatch()
  
  // 1. Pull the live global user registry from your Redux store state
  const users = useSelector((state) => state.user?.users || [])
  const [searchTerm, setSearchTerm] = useState("")

  // 2. Destructive Node Purge Action dispatched straight to your userSlice
  const handleDeleteUser = (id) => {
    dispatch(deleteUser(id))
    toast.error(`Operator entity wiped from registry: ${id}`)
  }

  // 3. Filter matrix calculation operating over Redux data streams
  // Handles both user.name (from mock profiles) and user.username (from Formik registration)
  const filteredUsers = users.filter(user => {
    const nameMatch = (user.name || user.username || "").toLowerCase().includes(searchTerm.toLowerCase())
    const emailMatch = (user.email || "").toLowerCase().includes(searchTerm.toLowerCase())
    return nameMatch || emailMatch
  })

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* ================= SEARCH UTILITY HEADER ================= */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center pb-6 border-b border-[#e2e8f0]">
        <div className="relative flex-1 max-w-md">
          <input 
            type="text" 
            placeholder="Search index by operator name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-3 pr-10 py-2 text-xs font-mono rounded border border-[#e2e8f0] bg-white text-[#111827] outline-none transition-all focus:border-[#111827]"
          />
          <span className="absolute right-3 top-2.5 text-xs font-mono text-[#64748b]">
            {` // q`}
          </span>
        </div>
        
        {/* State Telemetry Data */}
        <div className="text-right flex items-center justify-end gap-2">
          <span className="text-[11px] font-mono uppercase text-[#64748b]">Active Nodes:</span>
          <span className="text-xs font-mono font-bold bg-[#111827] text-white px-2 py-1 rounded">
            {filteredUsers.length} users
          </span>
        </div>
      </div>

      {/* ================= MINIMAL CARD SEGMENTS GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div 
            key={user.id} 
            className="bg-white border border-[#e2e8f0] rounded p-6 flex flex-col justify-between hover:border-[#111827] transition-all duration-150 shadow-sm relative group"
          >
            <div>
              {/* Node ID Header */}
              <div className="flex justify-between items-center mb-4 font-mono text-[10px] text-[#64748b] tracking-wider uppercase">
                <span>{user.id || 'USR-NEW'}</span>
                <span className="text-[#475569]">
                  [{user.privilege || "Standard User Node"}]
                </span>
              </div>

              {/* Core Typography Asset Details */}
              <h3 className="text-lg font-light tracking-tight text-[#111827] mb-0.5 font-sans">
                {user.name || user.username}
              </h3>
              <p className="text-xs font-mono text-[#64748b] lowercase mb-6">
                {user.email}
              </p>
            </div>

            {/* Actions Trigger Layout Area */}
            <div className="pt-4 border-t border-[#f1f5f9] flex justify-end items-center mt-auto">
              <button 
                onClick={() => handleDeleteUser(user.id)}
                className="text-[10px] font-mono font-bold text-red-500 hover:text-red-700 uppercase tracking-wider transition-colors"
              >
                [ Purge Node ]
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Fallback Context */}
      {filteredUsers.length === 0 && (
        <div className="border border-dashed border-[#e2e8f0] rounded p-12 text-center font-mono text-xs text-[#64748b]">
          No operational nodes match the specified tracking parameters.
        </div>
      )}

    </div>
  )
}

export default SystemUser