// วางค่าจาก Firebase Console > Project settings > Your apps > Web app (SDK setup and configuration > Config)
// ค่าเหล่านี้ไม่ใช่รหัสลับ ใส่ในเว็บได้ ความปลอดภัยมาจาก Firestore Rules
window.FIREBASE_CONFIG = {
  apiKey: "ใส่ apiKey",
  authDomain: "ใส่ authDomain",
  projectId: "ใส่ projectId",
  storageBucket: "ใส่ storageBucket",
  messagingSenderId: "ใส่ messagingSenderId",
  appId: "ใส่ appId"
};
