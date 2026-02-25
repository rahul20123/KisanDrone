
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { Smartphone } from 'lucide-react';

const Auth: React.FC = () => {
  const { login, language, setLanguage } = useApp();
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [role, setRoleSelection] = useState<'FARMER' | 'OPERATOR'>('FARMER');
  const t = TRANSLATIONS[language];



  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      padding: '16px',
      width: '100%'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Language Toggle */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '32px' }}>
          <button 
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            style={{
              fontWeight: 'bold',
              fontSize: '16px',
              color: '#10b981',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 8px'
            }}
          >
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
        </div>

        {/* Icon */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '24px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#10b981',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 15px rgba(16, 185, 129, 0.2)'
          }}>
            <Smartphone size={40} color="white" />
          </div>
        </div>

        {/* Title and Subtitle */}
        <h1 style={{
          fontSize: '28px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '8px',
          textAlign: 'center'
        }}>
          {t.welcome}
        </h1>
        <p style={{
          fontSize: '14px',
          color: '#6b7280',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          {t.slogan}
        </p>

        {!otpSent ? (
          <form onSubmit={(e) => {
            e.preventDefault();
            if (phone.length === 10) setOtpSent(true);
            else alert('Please enter a valid 10-digit number');
          }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Role Selector */}
            <div style={{
              display: 'flex',
              gap: '8px',
              padding: '4px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              marginBottom: '16px'
            }}>
              {['FARMER', 'OPERATOR'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleSelection(r as 'FARMER' | 'OPERATOR')}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '6px',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: role === r ? 'white' : 'transparent',
                    color: role === r ? '#10b981' : '#9ca3af',
                    boxShadow: role === r ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {r === 'FARMER' ? 'Farmer / किसान' : 'Operator / ऑपरेटर'}
                </button>
              ))}
            </div>

            {/* Phone Input */}
            <div style={{ position: 'relative', marginBottom: '8px' }}>
              <span style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontWeight: 'bold',
                fontSize: '16px',
                color: '#4b5563'
              }}>
                +91
              </span>
              <input 
                type="tel"
                placeholder={t.enterPhone}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                style={{
                  width: '100%',
                  paddingLeft: '56px',
                  paddingRight: '16px',
                  paddingTop: '16px',
                  paddingBottom: '16px',
                  fontSize: '16px',
                  fontWeight: '500',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  backgroundColor: '#f9fafb',
                  color: '#111827',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)'}
                onBlur={(e) => e.target.style.boxShadow = 'none'}
              />
            </div>

            {/* OTP Button */}
            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#10b981',
                color: 'white',
                fontSize: '18px',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(16, 185, 129, 0.15)',
                transition: 'all 0.2s ease',
                marginTop: '8px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Get OTP / ओटीपी प्राप्त करें
            </button>
          </form>
        ) : (
          <form onSubmit={(e) => {
            e.preventDefault();
            login(phone, role);
          }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* OTP Message */}
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
                OTP sent to <span style={{ fontWeight: 'bold', color: '#111827' }}>+91 {phone}</span>
              </p>
            </div>

            {/* OTP Input Fields */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
              {[0, 1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  defaultValue={i < 2 ? i + 1 : ''}
                  autoFocus={i === 0}
                  style={{
                    width: '64px',
                    height: '64px',
                    textAlign: 'center',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    backgroundColor: '#f9fafb',
                    color: '#111827',
                    outline: 'none',
                    cursor: 'text',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)'}
                  onBlur={(e) => e.target.style.boxShadow = 'none'}
                />
              ))}
            </div>

            {/* Verify Button */}
            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#10b981',
                color: 'white',
                fontSize: '18px',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(16, 185, 129, 0.15)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
            >
              {t.verify}
            </button>

            {/* Back Button */}
            <button 
              type="button"
              onClick={() => setOtpSent(false)}
              style={{
                padding: '8px 12px',
                color: '#10b981',
                fontSize: '14px',
                fontWeight: 'bold',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Change Mobile Number
            </button>
          </form>
        )}

        {/* Footer */}
        <div style={{
          marginTop: '40px',
          textAlign: 'center',
          fontSize: '11px',
          color: '#9ca3af',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          fontWeight: '500'
        }}>
          KisanDrone v1.0 • Secure Login
        </div>
      </div>
    </div>
  );
};

export default Auth;
