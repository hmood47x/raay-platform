"use client";

import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "../../../context/LanguageContext";
import { useState } from "react";

const categoryDetails = {
  entrepreneurs: {
    en: "Support small business challenges with surveys and partnerships.",
    ar: "دعم تحديات المشاريع الصغيرة من خلال الاستبيانات والشراكات.",
    title_en: "Entrepreneurs",
    title_ar: "رواد الأعمال"
  },
  health: {
    en: "Understand physical activity habits and develop personalized health services.",
    ar: "فهم عادات النشاط البدني وتطوير خدمات صحية مخصصة.",
    title_en: "Health & Fitness",
    title_ar: "الصحة واللياقة"
  },
  job_seekers: {
    en: "Identify skills and needs, connect to training and employment opportunities.",
    ar: "تحديد المهارات والاحتياجات وربط بفرص التدريب والتوظيف.",
    title_en: "Job Seekers",
    title_ar: "الباحثون عن عمل"
  },
  // أضف باقي الفئات بالتنسيق نفسه
};

export default function SurveyCategory() {
  const params = useParams();
  const router = useRouter();
  const { language } = useLanguage();
  const categoryId = params.category;

  const details = categoryDetails[categoryId as keyof typeof categoryDetails];

  const [surveyType, setSurveyType] = useState<"simple" | "intensive">("simple");

  if (!details) return <p className="p-4 text-center">Category not found</p>;

  const handleStart = () => {
    router.push(`/surveys/${categoryId}/take?type=${surveyType}`);
  };

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 font-tajawal">
        {language === "en" ? details.title_en : details.title_ar}
      </h1>
      <p className="mb-6 font-inter">{language === "en" ? details.en : details.ar}</p>

      <div className="mb-6">
        <label className="mr-4 font-semibold font-poppins">
          {language === "en" ? "Choose Survey Type:" : "اختر نوع الاستبيان:"}
        </label>
        <select
          value={surveyType}
          onChange={(e) => setSurveyType(e.target.value as "simple" | "intensive")}
          className="border rounded px-3 py-2"
        >
          <option value="simple">{language === "en" ? "Quick (2-4 min)" : "سريع (2-4 دقائق)"}</option>
          <option value="intensive">{language === "en" ? "Detailed (8-12 min)" : "متعمق (8-12 دقيقة)"}</option>
        </select>
      </div>

      <button
        onClick={handleStart}
        className="bg-primaryGreen text-white px-6 py-3 rounded hover:bg-primaryBlue font-poppins"
      >
        {language === "en" ? "Start Survey" : "ابدأ الاستبيان"}
      </button>
    </main>
  );
}
