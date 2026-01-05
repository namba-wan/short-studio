"use client";

import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    content: "강의 자료를 숏폼으로 만들어서 학생들 반응이 엄청 좋아졌어요. 직접 만들었으면 며칠 걸렸을 작업을 몇 시간 만에 받았습니다.",
    author: "김OO",
    role: "대학 강사",
  },
  {
    content: "마케팅 보고서를 숏폼 콘텐츠로 바꿔서 SNS에 올렸더니 도달률이 3배 이상 늘었어요. 가성비 최고입니다.",
    author: "이OO",
    role: "마케터",
  },
  {
    content: "전자책 홍보용 숏폼 영상이 필요했는데, 퀄리티가 기대 이상이었어요. 수정 요청도 빠르게 반영해주셨습니다.",
    author: "박OO",
    role: "작가",
  },
];

const stats = [
  { value: "100+", label: "제작된 영상" },
  { value: "3시간", label: "평균 전송 시간" },
  { value: "98%", label: "고객 만족도" },
];

export function SocialProof() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            고객들의 이야기
          </h2>
          <p className="text-muted-foreground text-lg">
            실제 사용자들의 후기입니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card/50">
              <CardContent className="pt-6">
                {/* Quote Icon */}
                <svg
                  className="w-8 h-8 text-primary/20 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {testimonial.content}
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{testimonial.author}</div>
                    <div className="text-muted-foreground text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
