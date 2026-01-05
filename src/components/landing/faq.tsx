"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "어떤 형식의 PDF도 가능한가요?",
    answer: "네, 대부분의 PDF 문서를 처리할 수 있습니다. 강의자료, 보고서, 전자책, 프레젠테이션 등 텍스트와 이미지가 포함된 문서라면 모두 가능합니다.",
  },
  {
    question: "영상 길이는 어떻게 되나요?",
    answer: "숏폼 플랫폼에 최적화된 15초~60초 길이의 영상으로 제작됩니다. 요청에 따라 길이 조절도 가능합니다.",
  },
  {
    question: "수정 요청은 어떻게 하나요?",
    answer: "이메일로 전달된 영상을 확인 후, 동일한 이메일로 수정 요청을 보내주시면 됩니다. 패키지별 수정 횟수 내에서 무료로 수정해드립니다.",
  },
  {
    question: "무료 체험의 워터마크는 어떤 건가요?",
    answer: "무료 체험 영상에는 Short Studio 로고가 작게 포함됩니다. 유료 패키지에서는 워터마크 없이 깔끔한 영상을 받으실 수 있습니다.",
  },
  {
    question: "결제는 어떻게 하나요?",
    answer: "현재는 주문 확인 후 계좌이체로 결제를 진행하고 있습니다. 입금 확인 후 작업이 시작됩니다.",
  },
  {
    question: "대량 주문도 가능한가요?",
    answer: "네, Premium 패키지를 이용하시면 무제한으로 영상을 제작받으실 수 있습니다. 대량 주문의 경우 별도 문의 주시면 할인을 적용해드립니다.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            자주 묻는 질문
          </h2>
          <p className="text-muted-foreground text-lg">
            궁금한 점이 있으신가요?
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium">{faq.question}</span>
                <svg
                  className={cn(
                    "w-5 h-5 text-muted-foreground transition-transform",
                    openIndex === index && "rotate-180"
                  )}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={cn(
                  "px-6 overflow-hidden transition-all",
                  openIndex === index ? "pb-4 max-h-96" : "max-h-0"
                )}
              >
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
