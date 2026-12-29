// Web yapılandırması gizli değildir; güvenliği firestore.rules sağlar.
export const firebaseConfig = {
  apiKey: "AIzaSyAS5hthaWH5aLArqh4pRsvFMooNJy2Iuf8",
  authDomain: "ildem-pilavliyo.firebaseapp.com",
  projectId: "ildem-pilavliyo",
  storageBucket: "ildem-pilavliyo.firebasestorage.app",
  messagingSenderId: "470843203309",
  appId: "1:470843203309:web:87ec066ab932e591ea36e4",
};
export const ADMIN_EMAILS = [
  "osmanenes902@gmail.com",
  "caglidabakgilmetehan@gmail.com",
] as const;
export const ADMIN_UIDS = [
  "cCxBiefBTgdj7xGQFOsVwaUq9St2",
  "dnjGbHBqVTf3NgNq1VLINnegEbD3",
] as const;
export const EMULATOR = process.env.NEXT_PUBLIC_EMULATOR === "1";
