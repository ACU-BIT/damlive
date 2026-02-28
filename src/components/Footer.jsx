// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer style={{
      background: '#f9fafb',
      padding: '20px',
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '0.95rem',
      borderTop: '1px solid #e5e7eb',
      marginTop: 'auto',
    }}>
      <p>© {new Date().getFullYear()} Damlive - منصة تبرع بالدم</p>
      <p style={{ marginTop: '8px' }}>
        جميع الحقوق محفوظة | فريق Damlive
      </p>
    </footer>
  );
}