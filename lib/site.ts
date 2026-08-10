export const siteConfig = {
  nameAr: "مجموعة عوائد الراقية",
  nameEn: "Awaed Al-Raqiya Group",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://awaed-alraqiya.com",
  phone: "8002440414",
  phoneDisplay: "800 244 0414",
  email: "info@almusanda.com",
  alaoulaUrl: "https://www.a-alaoula.com",
  musandaUrl: "https://www.almusanda.com",
  address: {
    ar: "جدة — ص.ب 25160، الرمز البريدي 21466، المملكة العربية السعودية",
    en: "Jeddah — P.O. Box 25160, Postal Code 21466, Kingdom of Saudi Arabia",
  },
  cities: ["جدة", "الرياض", "الدمام", "مكة المكرمة", "المدينة المنورة", "جيزان"] as const,
  citiesEn: [
    "Jeddah",
    "Riyadh",
    "Dammam",
    "Makkah",
    "Madinah",
    "Jazan",
  ] as const,
};
