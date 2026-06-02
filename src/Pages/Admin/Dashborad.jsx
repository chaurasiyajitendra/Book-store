import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../App/features/userSlice'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { useState } from 'react'
import BookCollaction from '../../component/Admin/BookCollaction'
import SystemUser from '../../component/Admin/SystemUser'
import Show from '../../component/Admin/Show'
import Seting from '../../component/Admin/Seting'

const Dashborad = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('dashboard')
  
  const currentUser = useSelector((state) => state.user?.currentUser || state.user?.currentUser)

  const handleLogout = () => {
    dispatch(logout())
    toast.info("Logged out")
    navigate('/login')
  }

  return (
    <div className='flex h-screen bg-[#f8fafc] text-[#111827] font-sans antialiased overflow-hidden'>
        
        {/* ================= SIDEBAR (Classic Deep Charcoal) ================= */}
        <div className='w-64 bg-[#111827] text-[#94a3b8] flex flex-col justify-between p-6 border-r border-[#111827]'>
            <div>
                {/* Minimalist Logo */}
                <div className='py-4 border-b border-[#1e293b] mb-8'>
                    <span className='text-sm font-mono tracking-[0.2em] text-white uppercase font-bold'>
                        METRIC . ARCHIVE
                    </span>
                </div>

                {/* Classic Text-Based Navigation */}
                <nav className='flex flex-col gap-2'>
                    <a 
                        href="#dashboard" 
                        className={`text-sm font-medium tracking-wide py-2 px-3 rounded transition-all ${activeTab === 'dashboard' ? 'text-white bg-[#1e293b]' : 'hover:text-white hover:bg-[#1e293b]'}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        Overview
                    </a>
                    <a 
                        href="#books" 
                        className={`text-sm font-medium tracking-wide py-2 px-3 rounded transition-all ${activeTab === 'books' ? 'text-white bg-[#1e293b]' : 'hover:text-white hover:bg-[#1e293b]'}`}
                        onClick={() => setActiveTab('books')}
                    >
                        Books Collection
                    </a>
                    <a 
                        href="#users" 
                        className={`text-sm font-medium tracking-wide py-2 px-3 rounded transition-all ${activeTab === 'users' ? 'text-white bg-[#1e293b]' : 'hover:text-white hover:bg-[#1e293b]'}`}
                        onClick={() => setActiveTab('users')}
                    >
                        System Users
                    </a>
                    <a 
                        href="#settings" 
                        className={`text-sm font-medium tracking-wide py-2 px-3 rounded transition-all ${activeTab === 'settings' ? 'text-white bg-[#1e293b]' : 'hover:text-white hover:bg-[#1e293b]'}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        Settings
                    </a>
                </nav>
            </div>

            {/* Logout Link */}
            <button 
                onClick={handleLogout}
                className='text-left text-xs font-mono tracking-widest uppercase hover:text-red-400 transition-all pt-4 border-t border-[#1e293b]'
            >
                [ Sign Out ]
            </button>
        </div>

        {/* ================= MAIN CONTENT AREA ================= */}
        <div className='flex-1 flex flex-col overflow-y-auto'>
            
            {/* Elegant Border-only Header */}
            <header className='h-20 border-b border-[#e2e8f0] flex items-center justify-between px-10 shrink-0 bg-white'>
                <h2 className='text-xs font-mono tracking-[0.25em] uppercase text-[#475569] font-bold'>
                    Dashboard / Overview
                </h2>
                
                {/* Profile Segment */}
                <div className='flex items-center gap-4 border-l border-[#e2e8f0] pl-4'>
                    <div className='text-right'>
                        <p className='text-xs font-bold tracking-tight text-[#111827]'>{currentUser?.username || 'ADMINISTRATOR'}</p>
                        <p className='text-[10px] font-mono text-[#64748b]'>{currentUser?.email || 'root@system.com'}</p>
                    </div>
                </div>
            </header>

            {/* Main Content Layout */}
            <main className='p-10 flex-1 max-w-6xl w-full mx-auto'>
                
                {/* Structural Section Header */}
                <div className='mb-10 pb-4 border-b border-[#e2e8f0]'>
                    <h1 className='text-3xl font-light tracking-tight text-[#111827]'>
                        System Status <span className='font-mono text-sm text-[#64748b]'>{`// index`}</span>
                    </h1>
                </div>

                <div>
                  {activeTab === 'books' && <BookCollaction />}
                  {activeTab === 'users' && <SystemUser />}
                  {activeTab === 'dashboard' && <Show />}
                  {activeTab === 'settings' && <Seting />}
                </div>

            </main>
        </div>

    </div>
  )
}

export default Dashborad