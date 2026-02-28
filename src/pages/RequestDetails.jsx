

import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function RequestDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('damlive_requests');
    if (saved) {
      const parsed = JSON.parse(saved);
      const found = parsed.find((req) => req.id === Number(id));
      if (found) {
        setRequest({
          ...found,
          expiry: new Date(found.expiry),
        });
      }
    }
    setLoading(false);
  }, [id]);


  const handleDonate = () => {
  if (!request.whatsapp) {
    alert('رقم واتساب صاحب الطلب غير متوفر حالياً.');
    return;
  }

  // تنظيف الرقم (إزالة أي مسافات، +، -، إلخ)
  const cleanNumber = request.whatsapp.replace(/\D/g, '');

  // نص الرسالة الجاهز (يمكنك تعديله حسب احتياجك)
  const message = encodeURIComponent(
    `مرحبا، أنا متاح للتبرع بالدم للحالة اللي نشرتها.\n` +
    `فصيلتي: ${user?.bloodType || 'غير محددة'}\n` +
    `اسمي: ${user?.name || 'غير محدد'}\n` +
    `رقمي: ${user?.whatsapp || 'غير محدد'}\n` +
    `جاهز أتواصل معاك فوراً إن شاء الله.`
  );

  // رابط الواتساب
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${message}`;

  // فتح الرابط
  window.open(whatsappUrl, '_blank');

  // رسالة تأكيد للمستخدم (اختياري)
  alert('تم فتح واتساب مع صاحب الطلب. يرجى إكمال التواصل هناك.');
};

 

  if (!request) {
    return (
      <div
        style={{
          minHeight: '100vh',
          paddingTop: '120px',
          textAlign: 'center',
          background: '#f1f5f9',
          color: '#374151',
          direction: 'rtl',
        }}
      >
        <h1 style={{ color: '#9b2c2c', fontSize: '2.5rem' }}>الطلب غير موجود</h1>
        <p style={{ fontSize: '1.3rem', margin: '1.5rem 0' }}>
          ربما انتهت صلاحيته أو تم حذفه
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '14px 40px',
            fontSize: '1.2rem',
            background: '#9b2c2c',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'background 0.3s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#7f1d1d')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#9b2c2c')}
        >
          العودة للداشبورد
        </button>
      </div>
    );
  }

  const InfoCard = ({ label, value }) => (
    <div
      style={{
        background: '#ffffff',
        padding: '16px 20px',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <div style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '6px' }}>
        {label}
      </div>
      <div style={{ fontSize: '1.15rem', fontWeight: '600', color: '#1f2937' }}>
        {value || 'غير محدد'}
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f1f5f9',           // نفس خلفية البروفايل
        padding: '80px 16px 60px',
        direction: 'rtl',
        fontFamily: 'Tajawal, sans-serif',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* العنوان المدور */}
        <div style={{ textAlign: 'center', margin: '0 auto 2.5rem' }}>
          <h1
            style={{
              background: '#ffffff',
              color: request.urgent ? '#9b2c2c' : '#374151',
              fontSize: 'clamp(1.9rem, 5.5vw, 2.4rem)',
              fontWeight: '900',
              padding: 'clamp(14px, 4vw, 18px) clamp(32px, 8vw, 48px)',
              borderRadius: '999px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              margin: '0',
              border: '4px solid #e5e7eb',
              letterSpacing: '1.2px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            {request.bloodType}
            {request.urgent && (
              <span
                style={{
                  background: '#fee2e2',
                  color: '#9b2c2c',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                }}
              >
                عاجل
              </span>
            )}
          </h1>
        </div>

        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
            padding: '32px',
            border: '1px solid #e5e7eb',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '20px',
              marginBottom: '40px',
            }}
          >
            <InfoCard label="الوحدات المطلوبة" value={request.units} />
            <InfoCard label="المستشفى" value={request.hospital} />
            <InfoCard label="الموقع / المنطقة" value={request.location} />
            <InfoCard label="وصف الحالة" value={request.description || 'لا يوجد وصف إضافي'} />
            <InfoCard label="مدة الطلب" value={request.duration} />
            <InfoCard
              label="ينتهي في"
              value={request.expiry.toLocaleString('ar-EG', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button
              onClick={handleDonate}
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '1.2rem',
                background: '#16a34a',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background 0.3s',
                boxShadow: '0 4px 12px rgba(22,163,74,0.2)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#15803d')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#16a34a')}
            >
              أنا متاح للتبرع
            </button>

            <button
              onClick={() => navigate('/')}
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '1.15rem',
                background: 'transparent',
                border: '2px solid #3b82f6',
                color: '#3b82f6',
                borderRadius: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#3b82f6';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#3b82f6';
              }}
            >
              العودة للداشبورد
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}