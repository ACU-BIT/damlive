// src/pages/Dashboard.jsx


import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function Dashboard({ user }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAndCleanRequests = () => {
      const saved = localStorage.getItem('damlive_requests');
      let parsed = saved ? JSON.parse(saved) : [];
      parsed = parsed.map(req => ({ ...req, expiry: new Date(req.expiry) }));
      const now = new Date();
      const active = parsed.filter(req => req.expiry > now);
      localStorage.setItem('damlive_requests', JSON.stringify(active));
      setRequests(active);
      setLoading(false);

      if (user?.bloodType) {
        const urgentMatch = active.some(req => req.urgent && req.bloodType === user.bloodType);
        if (urgentMatch) alert('فيه طلب دم عاجل يناسب فصيلتك!');
      }
    };

    loadAndCleanRequests();
    const interval = setInterval(loadAndCleanRequests, 30000);
    return () => clearInterval(interval);
  }, [user]);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#fdfdfd',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#9b2c2c',
        fontSize: '1.6rem',
        direction: 'rtl',
      }}>
        جاري تحميل الطلبات...
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fdfdfd',
      direction: 'rtl',
      fontFamily: "'Tajawal', system-ui, sans-serif",
    }}>
      {/* Header غير ثابت (مش fixed) */}
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#9b2c2c',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(155,44,44,0.15)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="white"/>
            </svg>
          </div>
          <span style={{ fontSize: '1.9rem', fontWeight: '700', color: '#1f2937' }}>
            Damlive
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* اسم المستخدم داخل مربع كلاسيكي */}
          <div style={{
            background: '#f9fafb',
            padding: '8px 18px',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            fontSize: '1.1rem',
            color: '#374151',
            fontWeight: '500',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}>
            {user?.name || `مرحباً ${user?.phone?.slice(-4) || ''}`}
          </div>

          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '10px 20px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#2563eb'}
            onMouseLeave={e => e.currentTarget.style.background = '#3b82f6'}
            >
              الملف الشخصي
            </button>
          </Link>

          <button
            onClick={() => {
              if (window.confirm('هل تريد تسجيل الخروج؟')) {
                localStorage.removeItem('damlive_user');
                window.location.href = '/login';
              }
            }}
            style={{
              padding: '10px 20px',
              background: 'transparent',
              border: '1px solid #9b2c2c',
              color: '#9b2c2c',
              borderRadius: '10px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#9b2c2c';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#9b2c2c';
            }}
          >
            خروج
          </button>
        </div>
      </header>

      <main style={{ padding: '100px 32px 60px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* زر أطلب دم */}
        <Link to="/create-request" style={{ textDecoration: 'none' }}>
          <button style={{
            width: '100%',
            maxWidth: '420px',
            margin: '0 auto 48px',
            display: 'block',
            padding: '20px',
            fontSize: '1.5rem',
            fontWeight: '700',
            background: '#9b2c2c',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            boxShadow: '0 6px 20px rgba(155,44,44,0.2)',
            cursor: 'pointer',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            أطلب دم الآن
          </button>
        </Link>

        {/* الخريطة */}
       <MapContainer 
  center={[26.559482, 31.700766]} // مركز سوهاج تقريبًا (غيّره لو عايز)
  zoom={10}
  style={{ height: '420px', borderRadius: '16px', marginBottom: '48px' }}
>
  <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  />

  {/* لو عندك طلبات، هتظهر علامات عليها */}
  {requests.map(req => (
    <Marker 
      key={req.id}
      position={[req.lat || 26.559482, req.lng || 31.700766]} // غيّر الإحداثيات لاحقًا
    >
      <Popup>
        <strong>فصيلة: {req.bloodType}</strong><br />
        الوحدات: {req.units}<br />
        المستشفى: {req.hospital}<br />
        الموقع: {req.location}<br />
        {req.whatsapp && (
          <a 
            href={`https://wa.me/${req.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            style={{ color: '#25D366', fontWeight: 'bold' }}
          >
            تواصل عبر واتساب
          </a>
        )}
      </Popup>
    </Marker>
  ))}
</MapContainer>
        {/* عنوان الطلبات */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          marginBottom: '40px',
        }}>
          <h2 style={{
            fontSize: '1.9rem',
            fontWeight: '700',
            color: '#9b2c2c',
            margin: 0,
          }}>
            طلبات الدم القريبة
          </h2>
          {requests.length > 0 && (
            <span style={{
              background: '#9b2c2c',
              color: 'white',
              fontSize: '1.15rem',
              fontWeight: 'bold',
              padding: '8px 16px',
              borderRadius: '999px',
              minWidth: '44px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(155,44,44,0.25)',
            }}>
              {requests.length}
            </span>
          )}
        </div>

        {requests.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: '#f9fafb',
            borderRadius: '16px',
            border: '1px dashed #d1d5db',
          }}>
            <p style={{ fontSize: '1.5rem', color: '#4b5563', marginBottom: '24px' }}>
              لا توجد طلبات دم نشطة حاليًا
            </p>
            <Link to="/create-request" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 48px',
                fontSize: '1.3rem',
                background: '#9b2c2c',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(155,44,44,0.15)',
              }}>
                أنشئ طلب جديد
              </button>
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            gap: '32px',
          }}>
            {requests.map(req => (
              <div
                key={req.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                  padding: '32px',
                  border: '1px solid #e5e7eb',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)';
                }}
              >
                {/* الفصيلة داخل مربع رمادي فاتح */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  position: 'relative',
                }}>
                  <div style={{
                    width: '120px',
                    height: '120px',
                    background: '#f9fafb',          // نفس لون المربعات التانية
                    color: '#9b2c2c',               // نص أحمر خمري غامق
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3.8rem',
                    fontWeight: '900',
                    boxShadow: '0 4px 12px rgba(155,44,44,0.12)',
                    border: '1px solid #e5e7eb',
                    lineHeight: '1',
                  }}>
                    {req.bloodType}
                  </div>

                  {req.urgent && (
                    <span style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '-10px',
                      background: '#9b2c2c',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '999px',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    }}>
                      عاجل
                    </span>
                  )}
                </div>

                {/* باقي المعلومات */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginBottom: '32px',
                }}>
                  <div style={{
                    background: '#f9fafb',
                    padding: '16px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
                      الوحدات المطلوبة
                    </div>
                    <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#1f2937' }}>
                      {req.units}
                    </div>
                  </div>

                  <div style={{
                    background: '#f9fafb',
                    padding: '16px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
                      المستشفى
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>
                      {req.hospital}
                    </div>
                  </div>

                  <div style={{
                    background: '#f9fafb',
                    padding: '16px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
                      الموقع
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>
                      {req.location}
                    </div>
                  </div>

                  <div style={{
                    background: '#f9fafb',
                    padding: '16px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb',
                  }}>
                    <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
                      المسافة التقريبية
                    </div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#9b2c2c' }}>
                      {Math.floor(Math.random() * 15 + 1)} كم
                    </div>
                  </div>

                  {/* رقم الواتساب */}
                  {req.whatsapp && (
                    <div style={{
                      gridColumn: '1 / -1',
                      background: '#f9fafb',
                      padding: '16px',
                      borderRadius: '12px',
                      textAlign: 'center',
                      border: '1px solid #e5e7eb',
                    }}>
                      <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
                        رقم الواتساب للتواصل
                      </div>
                      <a
                        href={`https://wa.me/${req.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '1.2rem',
                          fontWeight: '700',
                          color: '#25D366',
                          textDecoration: 'none',
                        }}
                      >
                        {req.whatsapp}
                      </a>
                    </div>
                  )}
                </div>

                {/* الأزرار */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Link to={`/request/${req.id}`} style={{ textDecoration: 'none' }}>
                    <button style={{
                      width: '100%',
                      padding: '16px',
                      fontSize: '1.15rem',
                      background: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background 0.3s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#2563eb'}
                    onMouseLeave={e => e.currentTarget.style.background = '#3b82f6'}
                    >
                      عرض التفاصيل
                    </button>
                  </Link>

                  <button
  onClick={() => {
    const whatsappNumber = req.whatsapp ? req.whatsapp.replace(/\D/g, '') : '';
    const shareText = `طلب دم عاجل!\nفصيلة: ${req.bloodType}\nالوحدات: ${req.units}\nالمستشفى: ${req.hospital}\nالموقع: ${req.location}\nالمسافة: ~${Math.floor(Math.random() * 15 + 1)} كم${
      whatsappNumber ? `\nتواصل: wa.me/${whatsappNumber}` : ''
    }\n\nساعد في إنقاذ حياة\n#تبرع_بالدم #Damlive`;

    // المحاولة الأولى: Web Share API (أفضل تجربة على الموبايل)
    if (navigator.share) {
      navigator.share({
        title: 'طلب دم عاجل - Damlive',
        text: shareText,
        url: window.location.origin + `/request/${req.id}`,
      }).catch(err => {
        console.log('خطأ في المشاركة:', err);
        // fallback للنسخ
        navigator.clipboard.writeText(shareText)
          .then(() => alert('تم نسخ نص المشاركة! افتح واتساب أو فيسبوك ولصقه'))
          .catch(() => alert('حدث خطأ أثناء النسخ'));
      });
    } 
    // fallback للأجهزة اللي مش بتدعم share (كمبيوتر أو متصفحات قديمة)
    else {
      if (whatsappNumber) {
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(shareText)}`, '_blank');
      } else {
        navigator.clipboard.writeText(shareText)
          .then(() => alert('تم نسخ نص المشاركة!'))
          .catch(() => alert('حدث خطأ أثناء النسخ'));
      }
    }
  }}
  style={{
    width: '100%',
    padding: '16px',
    fontSize: '1.15rem',
    background: '#6b7280',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.3s',
  }}
  onMouseEnter={e => {
    e.currentTarget.style.background = '#4b5563';
  }}
  onMouseLeave={e => {
    e.currentTarget.style.background = '#6b7280';
  }}
>
  مشاركة الطلب
</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}