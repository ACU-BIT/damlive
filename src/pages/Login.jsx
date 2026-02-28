// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);

    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanPhone || cleanPhone.length !== 11 || !cleanPhone.startsWith('01')) {
      setLoading(false);
      alert('أدخل رقم تليفون مصري صحيح (11 رقم يبدأ بـ 01)');
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 1200));

    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

    localStorage.setItem(`otp_${cleanPhone}`, generatedOtp);
    localStorage.setItem(`otp_time_${cleanPhone}`, Date.now().toString());

    setLoading(false);
    alert(`الكود التجريبي للرقم ${phone} هو: ${generatedOtp}\n(في النسخة الحقيقية هيتبعت SMS أو واتساب)`);
    setShowOtp(true);
  };

const handleVerify = async (e) => {
  e.preventDefault();
  setLoading(true);

  const cleanPhone = phone.replace(/\D/g, '');

  const storedOtp = localStorage.getItem(`otp_${cleanPhone}`);
  const otpTime = localStorage.getItem(`otp_time_${cleanPhone}`);

  if (!storedOtp || !otpTime || (Date.now() - parseInt(otpTime) > 5 * 60 * 1000)) {
    setLoading(false);
    alert('الكود منتهي الصلاحية أو غير موجود، اطلب كود جديد');
    return;
  }

  if (otp !== storedOtp) {
    setLoading(false);
    alert('الكود غلط');
    return;
  }

  // التحقق ناجح
  localStorage.removeItem(`otp_${cleanPhone}`);
  localStorage.removeItem(`otp_time_${cleanPhone}`);

  const tempUser = { phone: cleanPhone };
  localStorage.setItem('damlive_user', JSON.stringify(tempUser));
  setUser(tempUser);

  // ← الشرط الجديد: مرتبط برقم التليفون
  const hasSeenOnboarding = localStorage.getItem(`hasSeenOnboarding_${cleanPhone}`) === 'true';

  if (!hasSeenOnboarding) {
    // أول مرة لهذا الرقم → روح للإرشادات
    navigate('/onboarding-tips');
  } else {
    // شافها قبل كده → اتأكد من البروفايل
    const hasProfile = !!localStorage.getItem(`damlive_profile_${cleanPhone}`);
    if (hasProfile) {
      navigate('/');
    } else {
      navigate('/complete-profile');
    }
  }

  setLoading(false);
};
  
  return (
  <div
    style={{
      minHeight: '100vh',
      backgroundImage: 'url(/login-bg.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      direction: 'rtl',
      fontFamily: 'Tajawal, sans-serif',
    }}
  >
    {/* تظليل خفيف عشان النصوص تبقى واضحة على الصورة */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.52)',
        zIndex: 1,
      }}
    />

    {/* الكارد الشفاف */}
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.90)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.35)',
        padding: '48px 40px',
        maxWidth: '460px',
        width: '100%',
        border: '1px solid rgba(255,255,255,0.4)',
        zIndex: 2,
        textAlign: 'center',
      }}
    >
      {/* اللوجو – أحمر غامق فخم */}
      <div
        style={{
          margin: '0 auto 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <div
          style={{
            width: '90px',
            height: '90px',
            background: 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 12px 40px rgba(127, 29, 29, 0.4)',
            transform: 'rotate(-5deg)',
            transition: 'all 0.4s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(0deg) scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(-5deg) scale(1)')}
        >
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="#ffffff"
            />
            <path
              d="M12 4C8.69 4 6 6.69 6 10c0 3.31 6 12 6 12s6-8.69 6-12c0-3.31-2.69-6-6-6z"
              fill="#c62828"
            />
          </svg>
        </div>

        <h1
          style={{
            fontSize: '2.6rem',
            fontWeight: '800',
            color: '#7f1d1d',
            margin: 0,
            letterSpacing: '-1px',
            textShadow: '0 2px 8px rgba(127,29,29,0.15)',
          }}
        >
          Damlive
        </h1>
      </div>

      {/* العنوان */}
      <h2
        style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          color: '#1f2937',
          marginBottom: '12px',
        }}
      >
        {!showOtp ? 'مرحباً بك' : 'تأكيد الكود'}
      </h2>

      <p
        style={{
          color: '#6b7280',
          fontSize: '1.05rem',
          marginBottom: '40px',
          lineHeight: '1.6',
        }}
      >
        {!showOtp 
          ? 'أدخل رقم هاتفك للدخول أو التسجيل'
          : `أدخل الكود المرسل إلى ${phone}`
        }
      </p>

      {!showOtp ? (
        <form onSubmit={handleSendOTP}>
          <input
            type="tel"
            placeholder="01xxxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{
              width: '100%',
              padding: '18px 20px',
              fontSize: '1.25rem',
              border: '2px solid #e5e7eb',
              borderRadius: '16px',
              marginBottom: '32px',
              textAlign: 'center',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)',
              fontWeight: '500',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#7f1d1d';
              e.target.style.boxShadow = '0 0 0 5px rgba(127,29,29,0.15)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'inset 0 2px 6px rgba(0,0,0,0.04)';
            }}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '18px',
              fontSize: '1.25rem',
              fontWeight: '700',
              background: loading ? '#9ca3af' : 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.35s ease',
              boxShadow: loading ? 'none' : '0 10px 30px rgba(127,29,29,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {loading ? (
              <>
                <svg
                  style={{ animation: 'spin 1s linear infinite' }}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="4" strokeLinecap="round" />
                </svg>
                جاري الإرسال...
              </>
            ) : (
              'إرسال الكود'
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify}>
          <input
            type="text"
            placeholder="••••"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
            maxLength={4}
            style={{
              width: '100%',
              padding: '20px',
              fontSize: '2.2rem',
              border: '2px solid #e5e7eb',
              borderRadius: '16px',
              marginBottom: '32px',
              textAlign: 'center',
              letterSpacing: '1.8rem',
              outline: 'none',
              transition: 'all 0.3s ease',
              fontWeight: '700',
              direction: 'ltr',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#7f1d1d';
              e.target.style.boxShadow = '0 0 0 5px rgba(127,29,29,0.15)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'inset 0 2px 6px rgba(0,0,0,0.04)';
            }}
            required
          />

          <button
            type="submit"
            disabled={loading || otp.length !== 4}
            style={{
              width: '100%',
              padding: '18px',
              fontSize: '1.25rem',
              fontWeight: '700',
              background:
                loading || otp.length !== 4
                  ? '#9ca3af'
                  : 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              cursor: loading || otp.length !== 4 ? 'not-allowed' : 'pointer',
              transition: 'all 0.35s ease',
              boxShadow:
                loading || otp.length !== 4 ? 'none' : '0 10px 30px rgba(22,163,74,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
            onMouseEnter={(e) => {
              if (!loading && otp.length === 4) e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              if (!loading && otp.length === 4) e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {loading ? (
              <>
                <svg
                  style={{ animation: 'spin 1s linear infinite' }}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="4" strokeLinecap="round" />
                </svg>
                جاري التحقق...
              </>
            ) : (
              'تأكيد الكود'
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowOtp(false);
              setOtp('');
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#6b7280',
              fontSize: '1rem',
              marginTop: '24px',
              cursor: 'pointer',
              padding: '10px 20px',
              borderRadius: '12px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#374151')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#6b7280')}
          >
            ← تغيير رقم الهاتف
          </button>
        </form>
      )}

      {/* نص الأمان */}
      <div
        style={{
          marginTop: '48px',
          paddingTop: '28px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          color: '#9ca3af',
          fontSize: '0.95rem',
          fontWeight: '500',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            stroke="#15803d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>بياناتك محمية بأعلى معايير الأمان</span>
      </div>
    </div>

    {/* Keyframes */}
    <style>{`
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

}
