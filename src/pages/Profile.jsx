// src/pages/Profile.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../utils/toast';

export default function Profile({ user, setUser }) {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.location || !formData.whatsapp) {
      showToast('يرجى ملء الاسم والموقع ورقم الواتساب', 'error');
      return;
    }

    localStorage.setItem(`damlive_profile_${user.phone || 'guest'}`, JSON.stringify(formData));
    localStorage.setItem('damlive_user', JSON.stringify(formData));
    setUser(formData);

    showToast('تم حفظ التعديلات بنجاح!', 'success');
    setEditing(false);
  };

  const InfoCard = ({ label, value }) => (
    <div
      style={{
        background: '#ffffff',                    // الكروت بيضا عشان تبقى بارزة على الخلفية الرمادية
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
        background: '#f1f5f9',                    // ← الخلفية الرمادية الجديدة للصفحة كلها
        padding: '80px 16px 60px',
        direction: 'rtl',
        fontFamily: 'Tajawal, sans-serif',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* العنوان المدور */}
        <div style={{ textAlign: 'center', margin: '0 auto 2.5rem', maxWidth: '100%' }}>
          <h1
            style={{
              background: '#ffffff',
              color: '#9b2c2c',
              fontSize: 'clamp(1.9rem, 5.5vw, 2.4rem)',
              fontWeight: '900',
              padding: 'clamp(14px, 4vw, 18px) clamp(32px, 8vw, 48px)',
              borderRadius: '999px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              margin: '0',
              border: '4px solid #e5e7eb',
              letterSpacing: '1.2px',
            }}
          >
            الملف الشخصي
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
          {editing ? (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginBottom: '32px',
                }}
              >
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1.05rem',
                      background: '#f9fafb',          // ← خلفية الحقول رمادي فاتح
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    فصيلة الدم
                  </label>
                  <select
                    name="bloodType"
                    value={formData.bloodType || ''}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1.05rem',
                      background: '#f9fafb',
                    }}
                  >
                    <option value="">اختر فصيلة</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    الموقع
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location || ''}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1.05rem',
                      background: '#f9fafb',
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    رقم الواتساب
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp || ''}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: '1px solid #d1d5db',
                      fontSize: '1.05rem',
                      background: '#f9fafb',
                    }}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '14px',
                    fontSize: '1.15rem',
                    background: '#9b2c2c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#7f1d1d')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#9b2c2c')}
                >
                  حفظ التعديلات
                </button>

                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  style={{
                    flex: 1,
                    padding: '14px',
                    fontSize: '1.15rem',
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#4b5563')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#6b7280')}
                >
                  إلغاء
                </button>
              </div>
            </form>
          ) : (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '20px',
                  marginBottom: '40px',
                }}
              >
                <InfoCard label="الاسم" value={user.name} />
                <InfoCard label="العمر" value={user.age ? `${user.age} سنة` : null} />
                <InfoCard label="الوزن" value={user.weight ? `${user.weight} كجم` : null} />
                <InfoCard label="الطول" value={user.height ? `${user.height} سم` : null} />
                <InfoCard label="فصيلة الدم" value={user.bloodType} />
                <InfoCard label="آخر تبرع" value={user.lastDonation} />
                <InfoCard label="الموقع" value={user.location} />
                <InfoCard label="واتساب" value={user.whatsapp} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <button
                  onClick={() => setEditing(true)}
                  style={{
                    width: '100%',
                    padding: '16px',
                    fontSize: '1.2rem',
                    background: '#9b2c2c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#7f1d1d')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#9b2c2c')}
                >
                  تعديل البيانات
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}