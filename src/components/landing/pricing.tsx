"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { packages, formatPrice } from "@/lib/packages";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            심플한 가격 정책
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            숨겨진 비용 없이, 필요한 만큼만 선택하세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.id}
              className={cn(
                "relative overflow-hidden transition-all hover:shadow-lg",
                pkg.popular && "border-primary shadow-lg scale-105",
                pkg.isDemo && "border-dashed"
              )}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  인기
                </div>
              )}
              {pkg.isDemo && (
                <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  FREE
                </div>
              )}

              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold mb-2">
                    {pkg.price === 0 ? (
                      "무료"
                    ) : (
                      <>
                        ₩{formatPrice(pkg.price)}
                      </>
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    영상 {pkg.videoCount}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0"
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
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className="w-full"
                  variant={pkg.popular ? "default" : "outline"}
                  size="lg"
                >
                  <Link href="/order">
                    {pkg.isDemo ? "무료로 체험하기" : "시작하기"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Elements */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            결제 전 무료 체험으로 품질을 확인해보세요
          </p>
        </div>
      </div>
    </section>
  );
}
