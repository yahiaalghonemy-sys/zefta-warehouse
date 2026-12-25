// عدّل القيم دي من إعدادات مشروع Firebase (Project settings > Your apps > Web app)
// ملحوظة: القيم دي مش أسرار، الحماية الحقيقية في قواعد Firestore وتسجيل الدخول.
window.APP_CONFIG = {
  ownerEmail: "PUT_OWNER_GMAIL_HERE",
  warehouse: "zefta",
  firebase: {
    apiKey: "PUT_API_KEY_HERE",
    authDomain: "PUT_PROJECT_ID_HERE.firebaseapp.com",
    projectId: "PUT_PROJECT_ID_HERE",
    storageBucket: "PUT_PROJECT_ID_HERE.appspot.com",
    messagingSenderId: "PUT_SENDER_ID_HERE",
    appId: "PUT_APP_ID_HERE"
  }
};
