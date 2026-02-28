// src/utils/toast.js
export function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.top = '20px';
  toast.style.right = '20px';
  toast.style.padding = '16px 24px';
  toast.style.borderRadius = '12px';
  toast.style.color = 'white';
  toast.style.fontSize = '1.1rem';
  toast.style.fontWeight = 'bold';
  toast.style.zIndex = '2000';
  toast.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
  toast.style.transition = 'all 0.4s ease';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(-20px)';

  if (type === 'success') toast.style.background = '#16a34a';
  else if (type === 'error') toast.style.background = '#b91c1c';
  else toast.style.background = '#374151';

  document.body.appendChild(toast);

  // ظهور
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  }, 100);

  // اختفاء
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}