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

// หลายร้านใช้เว็บเดียวกัน: เลือกร้านด้วย ?site=… ในลิงก์ (เครื่องจะจำร้านล่าสุดไว้)
// ร้านแรกในรายการ = ค่าเริ่มต้น · แต่ละร้านมี Firebase ของตัวเอง ข้อมูลแยกกันทั้งหมด
window.POS_SITES = {
  soulnsib: { config: window.FIREBASE_CONFIG, owners: window.POS_OWNERS },
  gcc: {
    config: {
      apiKey: "AIzaSyCtW9Uk39MnG7tpb5VvSu0TNSS23bGFu-g",
      authDomain: "gcc-drink-bar.firebaseapp.com",
      projectId: "gcc-drink-bar",
      storageBucket: "gcc-drink-bar.firebasestorage.app",
      messagingSenderId: "290482346308",
      appId: "1:290482346308:web:c3bb7350c0df95096d9f11"
    },
    owners: ["kunpojgct@gmail.com"]
  }
};
