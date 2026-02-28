// src/pages/CompleteProfile.jsx


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CompleteProfile({ setUser }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    bloodType: 'O+',
    lastDonation: '',
    healthInfo: '',
    location: '',
    whatsapp: '',
    isSmoker: 'no',
    substanceType: '',
    substanceFrequency: '',
  });

  const [showWarning, setShowWarning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };
      if (name === 'substanceType' && value === 'غير ذلك') {
        setShowWarning(true);
      } else if (name === 'isSmoker' && value === 'no') {
        setShowWarning(false);
        newData.substanceType = '';
        newData.substanceFrequency = '';
      }
      return newData;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'الاسم مطلوب';
    if (!formData.age || isNaN(formData.age) || formData.age < 18 || formData.age > 65) {
      newErrors.age = 'العمر بين 18 و65 سنة';
    }
    if (!formData.weight || isNaN(formData.weight) || formData.weight < 50) {
      newErrors.weight = 'الوزن 50 كجم أو أكثر';
    }
    if (!formData.location.trim()) newErrors.location = 'الموقع مطلوب';
    if (!formData.whatsapp.trim()) newErrors.whatsapp = 'رقم الواتساب مطلوب';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      alert('يرجى ملء جميع الحقول المطلوبة بشكل صحيح');
      return;
    }

    if (formData.isSmoker === 'yes' && formData.substanceType === 'غير ذلك') {
      alert('للأسف، لا يمكن التسجيل حاليًا بسبب استخدام مواد محظورة');
      return;
    }

    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1200));

    const tempUser = JSON.parse(localStorage.getItem('damlive_user') || '{}');
    const fullUser = {
      ...tempUser,
      ...formData,
      age: Number(formData.age),
      weight: Number(formData.weight),
      height: formData.height ? Number(formData.height) : undefined,
    };

    localStorage.setItem(`damlive_profile_${tempUser.phone}`, JSON.stringify(fullUser));
    localStorage.setItem('damlive_user', JSON.stringify(fullUser));
    setUser(fullUser);

    setLoading(false);
    alert('تم حفظ بياناتك بنجاح!');
    navigate('/');
  };

  const canSubmit = formData.isSmoker === 'no' ||
    (formData.isSmoker === 'yes' && formData.substanceType && formData.substanceType !== 'غير ذلك');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f9fafb',
      fontFamily: "'Tajawal', system-ui, sans-serif",
      color: '#1f2937',
    }}>
      {/* Background subtle */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(155,44,44,0.03) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        padding: '20px 0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              background: '#9b2c2c',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(155,44,44,0.15)',
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="white"/>
              </svg>
            </div>
            <div>
              <h1 style={{ fontSize: '1.9rem', fontWeight: '700', margin: 0 }}>
                نظام إدارة التبرع بالدم
              </h1>
              <p style={{ fontSize: '0.95rem', color: '#6b7280', marginTop: '4px' }}>
                Blood Donation Management System
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Card */}
      <main style={{
        maxWidth: '720px',
        margin: '60px auto',
        padding: '0 20px',
      }}>
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
          padding: '48px 56px',
          border: '1px solid #f1f1f1',
        }}>
          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '700',
            color: '#9b2c2c',
            textAlign: 'center',
            marginBottom: '40px',
          }}>
            إكمال بياناتك الشخصية
          </h2>

          <p style={{
            color: '#4b5563',
            fontSize: '1.1rem',
            textAlign: 'center',
            marginBottom: '48px',
            lineHeight: '1.6',
          }}>
            برجاء إدخال بياناتك بدقة للاستفادة من خدمات التبرع بالدم
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {/* القسم الأول */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: '700',
                color: '#9b2c2c',
                marginBottom: '16px',
              }}>
                المعلومات الأساسية
              </h3>

              {/* الاسم */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  الاسم الكامل <span style={{ color: '#9b2c2c' }}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="أدخل اسمك الثلاثي"
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: `2px solid ${errors.name ? '#9b2c2c' : '#d1d5db'}`,
                    borderRadius: '12px',
                    outline: 'none',
                    transition: 'all 0.3s',
                  }}
                />
                {errors.name && <small style={{ color: '#9b2c2c', marginTop: '6px', display: 'block' }}>{errors.name}</small>}
              </div>

              {/* العمر + الوزن */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    العمر <span style={{ color: '#9b2c2c' }}>*</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder="18 - 65 سنة"
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      fontSize: '1.1rem',
                      border: `2px solid ${errors.age ? '#9b2c2c' : '#d1d5db'}`,
                      borderRadius: '12px',
                      outline: 'none',
                    }}
                  />
                  {errors.age && <small style={{ color: '#9b2c2c', marginTop: '6px', display: 'block' }}>{errors.age}</small>}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                    الوزن (كجم) <span style={{ color: '#9b2c2c' }}>*</span>
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                    placeholder="50 كجم أو أكثر"
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      fontSize: '1.1rem',
                      border: `2px solid ${errors.weight ? '#9b2c2c' : '#d1d5db'}`,
                      borderRadius: '12px',
                      outline: 'none',
                    }}
                  />
                  {errors.weight && <small style={{ color: '#9b2c2c', marginTop: '6px', display: 'block' }}>{errors.weight}</small>}
                </div>
              </div>

              {/* الطول */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  الطول (سم) <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>(اختياري)</span>
                </label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="175"
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: '2px solid #d1d5db',
                    borderRadius: '12px',
                    outline: 'none',
                  }}
                />
              </div>

              {/* فصيلة الدم */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  فصيلة الدم
                </label>
                <select
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: '2px solid #d1d5db',
                    borderRadius: '12px',
                    background: '#ffffff',
                    color: '#1f2937',
                    outline: 'none',
                  }}
                >
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              {/* آخر تبرع */}
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  تاريخ آخر تبرع <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>(اختياري)</span>
                </label>
                <input
                  type="date"
                  name="lastDonation"
                  value={formData.lastDonation}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: '2px solid #d1d5db',
                    borderRadius: '12px',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* القسم الثاني */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: '700',
                color: '#9b2c2c',
                marginBottom: '16px',
              }}>
                المعلومات الصحية
              </h3>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  معلومات صحية إضافية <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>(اختياري)</span>
                </label>
                <textarea
                  name="healthInfo"
                  value={formData.healthInfo}
                  onChange={handleChange}
                  placeholder="أمراض مزمنة، أدوية تتناولها، حساسية، عمليات سابقة..."
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: '2px solid #d1d5db',
                    borderRadius: '12px',
                    resize: 'vertical',
                    minHeight: '120px',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* القسم الثالث */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: '700',
                color: '#9b2c2c',
                marginBottom: '16px',
              }}>
                موقعك ومعلومات التواصل
              </h3>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  المحافظة / المدينة / المنطقة <span style={{ color: '#9b2c2c' }}>*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="مثال: القاهرة - مدينة نصر"
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: `2px solid ${errors.location ? '#9b2c2c' : '#d1d5db'}`,
                    borderRadius: '12px',
                    outline: 'none',
                  }}
                />
                {errors.location && <small style={{ color: '#9b2c2c', marginTop: '6px', display: 'block' }}>{errors.location}</small>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#374151' }}>
                  رقم الواتساب <span style={{ color: '#9b2c2c' }}>*</span>
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  placeholder="01012345678"
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    fontSize: '1.1rem',
                    border: `2px solid ${errors.whatsapp ? '#9b2c2c' : '#d1d5db'}`,
                    borderRadius: '12px',
                    outline: 'none',
                  }}
                />
                {errors.whatsapp && <small style={{ color: '#9b2c2c', marginTop: '6px', display: 'block' }}>{errors.whatsapp}</small>}
              </div>
            </div>

            {/* القسم الرابع: التدخين */}
            <div style={{
              background: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '16px',
              padding: '32px',
              marginTop: '40px',
            }}>
              <h3 style={{
                fontSize: '1.6rem',
                fontWeight: '700',
                color: '#9b2c2c',
                marginBottom: '16px',
              }}>
                هل تدخن أو تستخدم أي مواد أخرى؟
              </h3>

              <p style={{ color: '#4b5563', marginBottom: '24px' }}>
                سجائر، شيشة، فيب، مخدرات، إلخ...
              </p>

              <div style={{ display: 'flex', gap: '48px', marginBottom: '32px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="isSmoker"
                    value="no"
                    checked={formData.isSmoker === 'no'}
                    onChange={handleChange}
                    style={{ width: '20px', height: '20px', accentColor: '#9b2c2c' }}
                  />
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>لا</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="isSmoker"
                    value="yes"
                    checked={formData.isSmoker === 'yes'}
                    onChange={handleChange}
                    style={{ width: '20px', height: '20px', accentColor: '#9b2c2c' }}
                  />
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>نعم</span>
                </label>
              </div>

              {formData.isSmoker === 'yes' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: '#374151' }}>
                      نوع المادة <span style={{ color: '#9b2c2c' }}>*</span>
                    </label>
                    <select
                      name="substanceType"
                      value={formData.substanceType}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        fontSize: '1.1rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '12px',
                        background: '#ffffff',
                      }}
                    >
                      <option value="">اختر...</option>
                      <option value="سجائر">سجائر</option>
                      <option value="شيشة">شيشة</option>
                      <option value="فيب / فيبو">فيب / فيبو</option>
                      <option value="غير ذلك">غير ذلك (مواد محظورة)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: '#374151' }}>
                      التكرار / الكمية
                    </label>
                    <input
                      type="text"
                      name="substanceFrequency"
                      value={formData.substanceFrequency}
                      onChange={handleChange}
                      placeholder="مثال: علبة يوميًا، مرة أسبوعيًا..."
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        fontSize: '1.1rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '12px',
                        background: '#ffffff',
                      }}
                    />
                  </div>

                  {showWarning && (
                    <div style={{
                      background: '#fee2e2',
                      border: '1px solid #9b2c2c',
                      borderRadius: '12px',
                      padding: '20px',
                      marginTop: '24px',
                    }}>
                      <p style={{ color: '#991b1b', fontWeight: 600, fontSize: '1.1rem', marginBottom: '8px' }}>
                        تنبيه هام
                      </p>
                      <p style={{ color: '#7f1d1d', lineHeight: '1.6' }}>
                        للأسف، بسبب استخدام مواد مخدرة أو غيرها من المواد المحظورة، لا يمكنك التسجيل أو التبرع في الوقت الحالي وفقًا لمعايير السلامة الصحية والقانونية.
                      </p>
                      <p style={{ color: '#9b2c2c', fontSize: '0.95rem', marginTop: '12px', fontStyle: 'italic' }}>
                        شكرًا لاهتمامك بإنقاذ الحياة.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* زر الحفظ */}
            <button
              type="submit"
              disabled={!canSubmit || loading}
              style={{
                width: '100%',
                padding: '18px',
                fontSize: '1.3rem',
                fontWeight: '700',
                background: canSubmit && !loading ? '#9b2c2c' : '#d1d5db',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: canSubmit && !loading ? 'pointer' : 'not-allowed',
                marginTop: '48px',
                boxShadow: canSubmit && !loading ? '0 6px 20px rgba(155,44,44,0.25)' : 'none',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                if (canSubmit && !loading) e.currentTarget.style.background = '#881f1f';
              }}
              onMouseLeave={(e) => {
                if (canSubmit && !loading) e.currentTarget.style.background = '#9b2c2c';
              }}
            >
              {loading ? 'جاري الحفظ...' : canSubmit ? 'حفظ البيانات ومتابعة' : 'لا يمكن التسجيل'}
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '32px 20px',
        color: '#6b7280',
        fontSize: '0.95rem',
        borderTop: '1px solid #e5e7eb',
        background: '#ffffff',
      }}>
        © {new Date().getFullYear()} نظام إدارة التبرع بالدم | جميع الحقوق محفوظة
      </footer>
    </div>
  );
}