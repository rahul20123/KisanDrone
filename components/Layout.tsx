
import React from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { LogOut, Globe, LayoutDashboard, Calendar, User, ShieldCheck, Wallet, Settings, ClipboardList, Users } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { role, language, setLanguage, logout, activeTab, setActiveTab, user, setRole } = useApp();
  const t = TRANSLATIONS[language];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', backgroundColor: 'white', position: 'relative', overflow: 'hidden' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#10b981', color: 'white', padding: '16px', position: 'sticky', top: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>KisanDrone</h1>
          <p style={{ fontSize: '10px', fontWeight: 'bold', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{role}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              color: 'white',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
          >
            <Globe size={12} />
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
          <button onClick={logout} style={{
            padding: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}>
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto', paddingBottom: '96px', padding: '16px', backgroundColor: 'rgba(243, 244, 246, 0.3)', width: '100%' }}>
        {children}
      </main>

      {/* Role Switcher (Demo Only) */}
      <div style={{ position: 'fixed', bottom: '96px', right: '16px', zIndex: 40 }}>
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '8px',
          borderRadius: '16px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
          border: '1px solid #f3f4f6',
          fontSize: '9px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          opacity: 0.4,
          transition: 'opacity 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.4'}>
          <p style={{ fontWeight: 900, color: '#9ca3af', textTransform: 'uppercase', textAlign: 'center', borderBottom: '1px solid #9ca3af', paddingBottom: '4px', margin: 0 }}>Demo Role</p>
          {['FARMER', 'OPERATOR', 'ADMIN'].map((r) => (
            <button key={r} onClick={() => setRole(r as any)} style={{
              padding: '6px 8px',
              borderRadius: '8px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: role === r ? '#10b981' : '#f3f4f6',
              color: role === r ? 'white' : '#757575',
              fontSize: '9px',
              transition: 'all 0.2s'
            }}>{r}</button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid #f3f4f6',
        padding: '8px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 50,
        paddingBottom: 'max(8px, env(safe-area-inset-bottom))'
      }}>
        {role === 'FARMER' && (
          <>
            <NavItem 
              icon={<LayoutDashboard size={24} />} 
              label={language === 'hi' ? 'बुकिंग' : 'Book'} 
              active={activeTab === 'HOME'} 
              onClick={() => setActiveTab('HOME')}
            />
            <NavItem 
              icon={<Calendar size={24} />} 
              label={t.myBookings} 
              active={activeTab === 'BOOKINGS'} 
              onClick={() => setActiveTab('BOOKINGS')}
            />
            <NavItem 
              icon={<User size={24} />} 
              label={t.profile} 
              active={activeTab === 'PROFILE'} 
              onClick={() => setActiveTab('PROFILE')}
            />
          </>
        )}
        {role === 'OPERATOR' && (
          <>
            <NavItem 
              icon={<ClipboardList size={24} />} 
              label="Jobs" 
              active={activeTab === 'JOBS'} 
              onClick={() => setActiveTab('JOBS')}
            />
            <NavItem 
              icon={<Wallet size={24} />} 
              label="Wallet" 
              active={activeTab === 'WALLET'} 
              onClick={() => setActiveTab('WALLET')}
            />
            <NavItem 
              icon={<ShieldCheck size={24} />} 
              label="KYC" 
              active={activeTab === 'KYC'} 
              onClick={() => setActiveTab('KYC')}
            />
          </>
        )}
        {role === 'ADMIN' && (
          <>
            <NavItem 
              icon={<LayoutDashboard size={24} />} 
              label="Stats" 
              active={activeTab === 'STATS'} 
              onClick={() => setActiveTab('STATS')}
            />
            <NavItem 
              icon={<Calendar size={24} />} 
              label="Orders" 
              active={activeTab === 'ORDERS'} 
              onClick={() => setActiveTab('ORDERS')}
            />
            <NavItem 
              icon={<Users size={24} />} 
              label="Users" 
              active={activeTab === 'USERS'} 
              onClick={() => setActiveTab('USERS')}
            />
          </>
        )}
      </nav>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
      padding: '8px',
      borderRadius: '16px',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: 'transparent',
      color: active ? '#10b981' : '#9ca3af',
      transform: active ? 'scale(1.1)' : 'scale(1)'
    }}
    onMouseEnter={(e) => {
      if (!active) e.currentTarget.style.color = '#4b5563';
    }}
    onMouseLeave={(e) => {
      if (!active) e.currentTarget.style.color = '#9ca3af';
    }}
  >
    <div style={{
      backgroundColor: active ? '#d1fae5' : 'transparent',
      padding: active ? '4px' : '0',
      borderRadius: active ? '8px' : '0'
    }}>
      {icon}
    </div>
    <span style={{
      fontSize: '10px',
      textTransform: 'uppercase',
      letterSpacing: '-0.025em',
      fontWeight: 900,
      opacity: active ? 1 : 0.6
    }}>{label}</span>
  </button>
);

export default Layout;
