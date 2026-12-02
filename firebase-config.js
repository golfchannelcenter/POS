// ค่าจาก Firebase Console > Project settings > Your apps > pos-web
// ค่าเหล่านี้ไม่ใช่รหัสลับ ใส่ในเว็บได้ ความปลอดภัยมาจาก Firestore Rules
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAZ_3-ve0YOurH0ceGXEwcZVKRppK7hpKU",
  authDomain: "pos-shop-93ae8.firebaseapp.com",
  projectId: "pos-shop-93ae8",
  storageBucket: "pos-shop-93ae8.firebasestorage.app",
  messagingSenderId: "595696906273",
  appId: "1:595696906273:web:0c509765556e9b1fcfb360"
};

// อีเมลเจ้าของร้าน (สิทธิ์สูงสุด ถอนไม่ได้จากในแอป) — ต้องตรงกับรายการ isOwner() ใน firestore.rules
window.POS_OWNERS = ["kunpojgct@gmail.com"];
