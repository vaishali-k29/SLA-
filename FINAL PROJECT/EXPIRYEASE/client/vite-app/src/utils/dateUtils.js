// src/utils/dateUtils.js
export const checkExpiryStatus = (expiryDate) => {
  if (!expiryDate) return "SAFE";

  const today = new Date();
  today.setHours(0, 0, 0, 0); // 🔴 IMPORTANT

  const expDate = new Date(expiryDate);
  expDate.setHours(0, 0, 0, 0); // 🔴 IMPORTANT

  const diffTime = expDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "EXPIRED";
  if (diffDays === 0) return "EXPIRES_TODAY";
  if (diffDays <= 5) return "5_DAYS_LEFT";
  if (diffDays <= 10) return "10_DAYS_LEFT";

  return "SAFE";
};
