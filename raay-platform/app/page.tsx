"use client";

import { useLanguage } from "../context/LanguageContext";
import Link from "next/link";

const categories = [
  { id: "entrepreneurs", title_en: "Entrepreneurs", title_ar: "رواد الأعمال", intro_en: "Support small business challenges with surveys and partnerships.", intro_ar: "دعم تحديات المشاريع الصغيرة من خلال الاستبيانات والشراكات." },
  { id: "health", title_en: "Health & Fitness", title_ar: "الصحة واللياقة", intro_en: "Understand physical activity habits and develop personalized health services.", intro_ar: "فهم عادات النشاط البدني وتطوير خدمات صحية مخصصة." },
  { id: "job_seekers", title_en: "Job Seekers", title_ar: "الباحثون عن عمل", intro_en: "Identify skills and needs, connect to training and employment opportunities.", intro_ar: "تحديد المهارات والاحتياجات وربط بفرص التدريب والتوظيف." },
];

export default function Home() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <main className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <header className="w-full max-w-6xl flex justify-between items-center mb-8">
        <h1 className="text-5xl font-bold text-primaryGreen font-cairo">
          {language === "en" ? "Ra'y Platform" : "منصة رأي"}
        </h1>
        <button onClick={toggleLanguage} className="bg-primaryGreen text-white px-4 py-2 rounded hover:bg-primaryBlue">
          {language === "en" ? "العربية" : "English"}
        </button>
      </header>
      <section className="max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/surveys/${cat.id}`} className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition-shadow flex flex-col justify-between">
            <h2 className="text-xl font-semibold mb-3 text-primaryGreen font-tajawal">
              {language === "en" ? cat.title_en : cat.title_ar}
            </h2>
            <p className="text-gray-700 mb-3 font-inter">
              {language === "en" ? cat.intro_en : cat.intro_ar}
            </p>
            <div className="text-primaryGreen font-semibold font-poppins">
              {language === "en" ? "Start Survey →" : "ابدأ الاستبيان →"}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
