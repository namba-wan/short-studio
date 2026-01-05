"use client";

export function DemoSection() {
  return (
    <section id="demo" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            이렇게 변환됩니다
          </h2>
          <p className="text-muted-foreground text-lg">
            PDF 문서가 어떻게 숏폼 영상으로 바뀌는지 확인하세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* PDF Preview */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-sm text-muted-foreground mb-3">원본 PDF</div>
            <div className="aspect-[3/4] bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p>PDF 문서 미리보기</p>
              </div>
            </div>
          </div>

          {/* Video Preview */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-sm text-muted-foreground mb-3">변환된 영상</div>
            <div className="aspect-[9/16] bg-muted rounded-lg flex items-center justify-center max-w-[280px] mx-auto">
              <div className="text-center text-muted-foreground">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p>숏폼 영상 미리보기</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
