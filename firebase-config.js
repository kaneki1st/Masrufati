/**
 * إعدادات الربط مع Firebase Realtime Database
 * --------------------------------------------
 * للربط بقاعدة بياناتك الخاصة:
 * 1. أنشئ مشروعاً في Firebase Console (https://console.firebase.google.com)
 * 2. فعّل خدمة Realtime Database من القائمة الجانبية
 * 3. أضف تطبيق ويب (Web App) وانسخ قيم firebaseConfig أدناه
 * 4. استبدل القيم الافتراضية بقيم مشروعك الحقيقية
 *
 * ملاحظة: في حال ترك هذه القيم كما هي، سيعمل التطبيق تلقائياً
 * بوضع التخزين المحلي (localStorage Fallback) حتى لا يتعطل عند التجربة.
 */

export const firebaseConfig = {
  apiKey: "AIzaSyAxjzihXj4k31U_ypSSg7egx_R5Yb13szA",
  authDomain: "masrufati-f95db.firebaseapp.com",
  databaseURL: "https://masrufati-f95db-default-rtdb.firebaseio.com",
  projectId: "masrufati-f95db",
  storageBucket: "masrufati-f95db.firebasestorage.app",
  messagingSenderId: "755696739176",
  appId: "1:755696739176:web:919fe2f3b4ee615212ecdd"
};

/**
 * التحقق مما إذا كان المستخدم قد أدخل إعدادات Firebase حقيقية
 * @returns {boolean}
 */
export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig &&
    firebaseConfig.apiKey &&
    firebaseConfig.databaseURL &&
    !firebaseConfig.apiKey.includes("YOUR_") &&
    !firebaseConfig.databaseURL.includes("YOUR_")
  );
}
