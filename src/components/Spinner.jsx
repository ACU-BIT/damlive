// src/components/Spinner.jsx
export default function Spinner() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#fef2f2',
      direction: 'rtl',
    }}>
      <div style={{
        width: '80px',
        height: '80px',
        border: '8px solid #fef2f2',
        borderTop: '8px solid #b91c1c',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      }} />
      <p style={{ marginTop: '20px', fontSize: '1.4rem', color: '#b91c1c' }}>
        جاري التحميل...
      </p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}