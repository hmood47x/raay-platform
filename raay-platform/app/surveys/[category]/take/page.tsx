"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useLanguage } from "../../../../context/LanguageContext";
import { useState } from "react";

// استيراد بيانات الاستبيانات JSON
import entrepreneurs from "../../../../entrepreneurs.json";
import health from "../../../../health_fitness.json";
import job_seekers from "../../../../job_seekers.json";
// استمر بإضافة باقي JSON حسب الحاجة

const surveyDataMap: Record<string, any> = {
  entrepreneurs,
  health,
  job_seekers,
  // أكثر إذا أردت
};

export default function TakeSurvey() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { language } = useLanguage();

  const categoryId = params.category;
  const surveyType = searchParams.get("type") || "simple";

  const data = surveyDataMap[categoryId] || null;
  if (!data) return <p className="p-4 text-center">Category data not found</p>;

  const questions = surveyType === "simple" ? data.simple_survey : data.intensive_survey;

  const [answers, setAnswers] = useState<Record<string, any>>({});

  const handleChange = (id: string, value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(language === "en" ? "Survey submitted!" : "تم إرسال الاستبيان!");
    // تقدر تضيف هنا اتصال لقاعدة بيانات أو API 
  };

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 font-tajawal">
        {language === "en" ? data.category.split(" | ")[1] : data.category.split(" | ")[0]}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q: any) => (
          <div key={q.id} className="border p-4 rounded bg-white shadow-sm font-inter">
            <label className="block mb-2 font-semibold">
              {language === "en" ? q.text_en : q.text_ar}
            </label>

            {q.type === "yes_no" && (
              <div className="flex space-x-6 rtl:space-x-reverse font-poppins">
                <label>
                  <input
                    required
                    type="radio"
                    name={q.id}
                    value="yes"
                    onChange={() => handleChange(q.id, "yes")}
                    className="mr-1"
                  />
                  {language === "en" ? "Yes" : "نعم"}
                </label>
                <label>
                  <input
                    required
                    type="radio"
                    name={q.id}
                    value="no"
                    onChange={() => handleChange(q.id, "no")}
                    className="mr-1"
                  />
                  {language === "en" ? "No" : "لا"}
                </label>
              </div>
            )}

            {q.type === "single_choice" && q.options && (
              <select
                required
                className="border rounded p-2 w-full"
                onChange={(e) => handleChange(q.id, e.target.value)}
              >
                <option value="" disabled selected>
                  {language === "en" ? "Choose..." : "اختر..."}
                </option>
                {q.options.map((opt: string) => (
                  <option key={opt} value={opt}>
                    {language === "en" ? opt : opt}
                  </option>
                ))}
              </select>
            )}

            {q.type === "likert_1_5" && (
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                required
                onChange={(e) => handleChange(q.id, e.target.value)}
              />
            )}

            {(q.type === "short_text" || q.type === "long_text") && (
              <textarea
                required
                rows={q.type === "short_text" ? 2 : 5}
                className="w-full border rounded p-2"
                onChange={(e) => handleChange(q.id, e.target.value)}
              />
            )}
          </div>
        ))}

        <button type="submit" className="bg-primaryGreen text-white px-6 py-3 rounded hover:bg-primaryBlue font-poppins">
          {language === "en" ? "Submit Survey" : "إرسال الاستبيان"}
        </button>
      </form>
    </main>
  );
}
