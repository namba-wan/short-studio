"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

function CompleteContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold mb-4">주문이 완료되었습니다!</h1>

        <p className="text-muted-foreground mb-8">
          주문이 성공적으로 접수되었습니다.
          <br />
          <span className="text-foreground font-medium">
            3~6시간 내
          </span>
          에 입력하신 이메일로 결과물을 보내드립니다.
        </p>

        {orderId && (
          <div className="bg-muted/50 rounded-xl p-4 mb-8">
            <p className="text-sm text-muted-foreground mb-1">주문 번호</p>
            <p className="font-mono text-sm">{orderId}</p>
          </div>
        )}

        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-medium mb-4">다음 단계</h2>
            <ul className="text-left space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-xs text-primary font-medium">
                  1
                </span>
                <span>저희 팀이 PDF를 검토하고 작업을 시작합니다.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-xs text-primary font-medium">
                  2
                </span>
                <span>숏폼 영상으로 변환 작업을 진행합니다.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-xs text-primary font-medium">
                  3
                </span>
                <span>완성된 영상을 이메일로 전송해드립니다.</span>
              </li>
            </ul>
          </div>

          <Button asChild className="w-full">
            <Link href="/">홈으로 돌아가기</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

export default function CompletePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center">
        <p>로딩 중...</p>
      </main>
    }>
      <CompleteContent />
    </Suspense>
  );
}
