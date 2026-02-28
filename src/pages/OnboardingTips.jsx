

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OnboardingTips() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  useEffect(() => {
    console.log("صفحة الإرشادات تحمّلت فعلاً ✅");
  }, []);

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      const currentUser = JSON.parse(localStorage.getItem('damlive_user') || '{}');
      const phone = currentUser.phone?.replace(/\D/g, '');

      if (phone) {
        localStorage.setItem(`hasSeenOnboarding_${phone}`, 'true');
      }

      if (phone && localStorage.getItem(`damlive_profile_${phone}`)) {
        navigate('/');
      } else {
        navigate('/complete-profile');
      }
    }
  };

  const handleSkip = () => {
    const currentUser = JSON.parse(localStorage.getItem('damlive_user') || '{}');
    const phone = currentUser.phone?.replace(/\D/g, '');

    if (phone) {
      localStorage.setItem(`hasSeenOnboarding_${phone}`, 'true');
    }

    navigate('/');
  };

  const slides = [
    {
      title: 'الحالات التي تمنع التبرع بالدم',
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9b2c2c" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
      content: (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          maxWidth: '680px',
          margin: '0 auto',
        }}>
          {[
            'الإصابة بفيروس نقص المناعة (HIV) أو التهاب الكبد B أو C',
            'تاريخ استخدام مخدرات بالحقن',
            'بعض أنواع السرطان (خاصة سرطان الدم)',
            'وشم أو ثقب جديد (انتظر 6–12 شهر)',
            'حمل أو ولادة حديثة (انتظر 6–9 أشهر)',
            'سفر لمناطق ملاريا أو أمراض معدية (قد يصل لسنة)',
          ].map((text, idx) => (
            <div
              key={idx}
              style={{
                padding: '18px 24px',
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #fecaca',
                boxShadow: '0 4px 12px rgba(155,44,44,0.08)',
                textAlign: 'center',
                fontSize: '1.15rem',
                fontWeight: '600',
                color: '#1f2937',
                lineHeight: 1.6,
              }}
            >
              {text}
            </div>
          ))}

          <div
            style={{
              marginTop: '24px',
              padding: '20px 28px',
              background: '#fee2e2',
              borderRadius: '16px',
              fontWeight: 'bold',
              color: '#991b1b',
              fontSize: '1.25rem',
              textAlign: 'center',
              border: '2px solid #fecaca',
              boxShadow: '0 6px 16px rgba(155,44,44,0.12)',
            }}
          >
            لو عندك أي حالة من دول → لا تتبرع واستشر طبيب
          </div>
        </div>
      ),
    },
    {
      title: 'قبل التبرع بالدم',
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      ),
      content: (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          maxWidth: '680px',
          margin: '0 auto',
        }}>
          {[
            'وزنك لا يقل عن 50 كجم',
            'عمرك بين 18 و65 سنة',
            'نمت جيدًا ليلة التبرع',
            'كُلت وجبة خفيفة متوازنة قبلها بساعتين (لا تصوم)',
            'اشرب كمية جيدة من الماء أو العصير',
            'تجنب الأكل الدسم والكافيين قبلها مباشرة',
            'ممنوع الكحوليات قبل 24 ساعة',
          ].map((text, idx) => (
            <div
              key={idx}
              style={{
                padding: '18px 24px',
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #d1fae5',
                boxShadow: '0 4px 12px rgba(22,163,74,0.08)',
                textAlign: 'center',
                fontSize: '1.15rem',
                fontWeight: '600',
                color: '#1f2937',
                lineHeight: 1.6,
              }}
            >
              {text}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'بعد التبرع بالدم',
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9b2c2c" strokeWidth="2.5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
      content: (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          maxWidth: '680px',
          margin: '0 auto',
        }}>
          {[
            'اشرب سوائل كتير جدًا في أول 4 ساعات',
            'كُل وجبة خفيفة مغذية بعد التبرع فورًا',
            'اترك الضمادة 4–6 ساعات',
            'تجنب رفع أشياء ثقيلة أو رياضة عنيفة 24 ساعة',
            'ممنوع التدخين لمدة ساعتين على الأقل',
            'لو حسيت بدوخة شديدة → استلقي وارفع رجليك',
          ].map((text, idx) => (
            <div
              key={idx}
              style={{
                padding: '18px 24px',
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #fecaca',
                boxShadow: '0 4px 12px rgba(155,44,44,0.08)',
                textAlign: 'center',
                fontSize: '1.15rem',
                fontWeight: '600',
                color: '#1f2937',
                lineHeight: 1.6,
              }}
            >
              {text}
            </div>
          ))}

          <div
            style={{
              marginTop: '1.8rem',
              padding: '20px 28px',
              background: '#fee2e2',
              borderRadius: '16px',
              fontWeight: '700',
              color: '#991b1b',
              fontSize: '1.25rem',
              textAlign: 'center',
              border: '2px solid #fecaca',
              boxShadow: '0 6px 16px rgba(155,44,44,0.15)',
            }}
          >
            يمكنك التبرع مرة تانية بعد 3–6 أشهر
          </div>
        </div>
      ),
    },
  ];

  const current = slides[step];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
        padding: '80px 24px 60px',
        direction: 'rtl',
        fontFamily: "'Tajawal', system-ui, sans-serif",
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      {/* زر التخطي */}
      <button
        onClick={handleSkip}
        style={{
          position: 'absolute',
          top: '40px',
          right: '48px',
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          color: '#9b2c2c',
          fontSize: '1.2rem',
          fontWeight: '600',
          padding: '12px 28px',
          borderRadius: '14px',
          cursor: 'pointer',
          transition: 'all 0.35s ease',
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#fee2e2';
          e.currentTarget.style.borderColor = '#9b2c2c';
          e.currentTarget.style.transform = 'translateY(-3px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#ffffff';
          e.currentTarget.style.borderColor = '#e5e7eb';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        تخطي
      </button>

      {/* الكارت الرئيسي */}
      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          background: '#ffffff',
          borderRadius: '28px',
          padding: '64px 72px',
          boxShadow: '0 16px 48px rgba(0,0,0,0.09)',
          border: '1px solid #f1f1f1',
          textAlign: 'center',
        }}
      >
        {/* الأيقونة */}
        <div
          style={{
            width: '140px',
            height: '140px',
            margin: '0 auto 48px',
            background: current.bgColor || '#fee2e2',
            borderRadius: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 24px rgba(155,44,44,0.18)',
          }}
        >
          {current.icon}
        </div>

        {/* العنوان */}
        <h2
          style={{
            fontSize: '2.8rem',
            fontWeight: '900',
            color: '#9b2c2c',
            marginBottom: '3rem',
            lineHeight: 1.2,
          }}
        >
          {current.title}
        </h2>

        {/* المحتوى */}
        <div style={{ marginBottom: '4rem' }}>
          {current.content}
        </div>

        {/* مؤشرات الخطوات */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          margin: '3.5rem 0 4rem',
        }}>
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setStep(i)}
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: i === step ? '#9b2c2c' : '#e5e7eb',
                transition: 'all 0.4s ease',
                cursor: 'pointer',
                boxShadow: i === step ? '0 0 0 8px rgba(155,44,44,0.2)' : 'none',
              }}
            />
          ))}
        </div>

        {/* الأزرار */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <button
            onClick={handleNext}
            style={{
              width: '100%',
              padding: '22px',
              fontSize: '1.5rem',
              fontWeight: '800',
              background: '#9b2c2c',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(155,44,44,0.3)',
              transition: 'all 0.4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#7f1d1d';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 16px 40px rgba(155,44,44,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#9b2c2c';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(155,44,44,0.3)';
            }}
          >
            {step < slides.length - 1 ? 'التالي' : 'فهمت، ابدأ الآن'}
          </button>

          {step < slides.length - 1 && (
            <button
              onClick={handleSkip}
              style={{
                width: '100%',
                padding: '20px',
                fontSize: '1.35rem',
                fontWeight: '700',
                background: 'transparent',
                border: '2px solid #9b2c2c',
                color: '#9b2c2c',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#9b2c2c';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#9b2c2c';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              تخطي الإرشادات
            </button>
          )}
        </div>
      </div>
    </div>
  );
}