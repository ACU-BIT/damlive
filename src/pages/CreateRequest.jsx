

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateRequest() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bloodType: 'O+',
    units: '',
    hospital: '',
    location: '',
    whatsapp: '',
    description: '',
    urgent: false,
    duration: '1 يوم',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.bloodType) newErrors.bloodType = 'فصيلة الدم مطلوبة';
    if (!form.units || form.units < 1 || form.units > 10 || isNaN(form.units)) {
      newErrors.units = 'عدد الوحدات بين 1 و 10';
    }
    if (!form.hospital.trim()) newErrors.hospital = 'اسم المستشفى مطلوب';
    if (!form.location.trim()) newErrors.location = 'الموقع مطلوب';
    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = 'رقم الواتساب مطلوب';
    } else if (!/^\d{10,14}$/.test(form.whatsapp.replace(/\D/g, ''))) {
      newErrors.whatsapp = 'رقم الواتساب غير صحيح (10-14 رقم)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const savedRequests = JSON.parse(localStorage.getItem('damlive_requests') || '[]');

    const newRequest = {
      id: Date.now(),
      ...form,
      units: Number(form.units),
      createdAt: new Date().toISOString(),
      expiry: new Date(
        Date.now() +
          (form.duration === '1 يوم' ? 86400000 :
           form.duration === '2 يوم' ? 172800000 :
           604800000)
      ).toISOString(),
    };

    localStorage.setItem('damlive_requests', JSON.stringify([...savedRequests, newRequest]));

    alert('تم نشر الطلب بنجاح!');
    navigate('/');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f3f4f6',          // ← خلفية الصفحة رمادي فاتح
        padding: '80px 16px 60px',
        direction: 'rtl',
        fontFamily: 'Tajawal, sans-serif',
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* العنوان المدور */}
        <div style={{ textAlign: 'center', margin: '0 auto 2.5rem' }}>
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
            إنشاء طلب دم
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
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                marginBottom: '32px',
              }}
            >
              {/* فصيلة الدم */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  فصيلة الدم المطلوبة *
                </label>
                <select
                  name="bloodType"
                  value={form.bloodType}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: `1px solid ${errors.bloodType ? '#9b2c2c' : '#d1d5db'}`,
                    fontSize: '1.05rem',
                    background: '#f9fafb',          // ← خلفية الحقول رمادي فاتح جدًا
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#9b2c2c';
                    e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.bloodType ? '#9b2c2c' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                >
                  <option value="">اختر الفصيلة</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                {errors.bloodType && <small style={{ color: '#9b2c2c', marginTop: '4px', display: 'block' }}>{errors.bloodType}</small>}
              </div>

              {/* باقي الحقول بنفس الستايل */}
              {/* عدد الوحدات */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  عدد الوحدات المطلوبة *
                </label>
                <input
                  type="number"
                  name="units"
                  min="1"
                  max="10"
                  value={form.units}
                  onChange={handleChange}
                  placeholder="مثال: 2"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: `1px solid ${errors.units ? '#9b2c2c' : '#d1d5db'}`,
                    fontSize: '1.05rem',
                    background: '#f9fafb',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#9b2c2c';
                    e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.units ? '#9b2c2c' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
                {errors.units && <small style={{ color: '#9b2c2c', marginTop: '4px', display: 'block' }}>{errors.units}</small>}
              </div>

              {/* اسم المستشفى */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  اسم المستشفى *
                </label>
                <input
                  type="text"
                  name="hospital"
                  value={form.hospital}
                  onChange={handleChange}
                  placeholder="مثال: مستشفى سوهاج العام"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: `1px solid ${errors.hospital ? '#9b2c2c' : '#d1d5db'}`,
                    fontSize: '1.05rem',
                    background: '#f9fafb',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#9b2c2c';
                    e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.hospital ? '#9b2c2c' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
                {errors.hospital && <small style={{ color: '#9b2c2c', marginTop: '4px', display: 'block' }}>{errors.hospital}</small>}
              </div>

              {/* الموقع */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  الموقع / المنطقة *
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="مثال: سوهاج - طما"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: `1px solid ${errors.location ? '#9b2c2c' : '#d1d5db'}`,
                    fontSize: '1.05rem',
                    background: '#f9fafb',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#9b2c2c';
                    e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.location ? '#9b2c2c' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
                {errors.location && <small style={{ color: '#9b2c2c', marginTop: '4px', display: 'block' }}>{errors.location}</small>}
              </div>

              {/* رقم الواتساب - بعرض كامل */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  رقم الواتساب للتواصل *
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="010xxxxxxxx"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: `1px solid ${errors.whatsapp ? '#9b2c2c' : '#d1d5db'}`,
                    fontSize: '1.05rem',
                    background: '#f9fafb',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#9b2c2c';
                    e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.whatsapp ? '#9b2c2c' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
                {errors.whatsapp && <small style={{ color: '#9b2c2c', marginTop: '4px', display: 'block' }}>{errors.whatsapp}</small>}
              </div>
            </div>

            {/* وصف الحالة */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                وصف الحالة (اختياري)
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="مثال: حالة طارئة بعد حادث مروري..."
                rows={4}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1px solid #d1d5db',
                  fontSize: '1.05rem',
                  background: '#f9fafb',
                  resize: 'vertical',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#9b2c2c';
                  e.target.style.boxShadow = '0 0 0 3px rgba(155,44,44,0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#d1d5db';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* الخيارات الإضافية */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  name="urgent"
                  checked={form.urgent}
                  onChange={handleChange}
                  style={{ width: '20px', height: '20px', accentColor: '#9b2c2c' }}
                />
                <span>الطلب عاجل (يظهر بعلامة عاجل حمراء)</span>
              </label>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  مدة صلاحية الطلب
                </label>
                <select
                  name="duration"
                  value={form.duration}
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
                  <option value="1 يوم">1 يوم</option>
                  <option value="2 يوم">2 يوم</option>
                  <option value="أسبوع">أسبوع</option>
                </select>
              </div>
            </div>

            {/* زر النشر */}
            <button
              type="submit"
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
                boxShadow: '0 4px 12px rgba(155,44,44,0.2)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#7f1d1d')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#9b2c2c')}
            >
              نشر الطلب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}