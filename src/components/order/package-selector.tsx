"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { packages, formatPrice } from "@/lib/packages";
import { PackageType } from "@/types";
import { cn } from "@/lib/utils";

interface PackageSelectorProps {
  selectedPackage: PackageType | null;
  onPackageSelect: (pkg: PackageType) => void;
}

export function PackageSelector({
  selectedPackage,
  onPackageSelect,
}: PackageSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">패키지 선택</h2>
        <p className="text-muted-foreground">
          필요에 맞는 패키지를 선택하세요
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <Card
            key={pkg.id}
            onClick={() => onPackageSelect(pkg.id)}
            className={cn(
              "cursor-pointer transition-all hover:border-primary/50 relative",
              selectedPackage === pkg.id && "border-primary ring-2 ring-primary/20",
              pkg.isDemo && "border-dashed"
            )}
          >
            {pkg.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                인기
              </Badge>
            )}
            {pkg.isDemo && (
              <Badge variant="secondary" className="absolute -top-3 left-1/2 -translate-x-1/2">
                FREE
              </Badge>
            )}
            <CardContent className="pt-8 pb-6">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">{pkg.name}</h3>
                <div className="text-3xl font-bold">
                  {pkg.price === 0 ? "무료" : `₩${formatPrice(pkg.price)}`}
                </div>
                <p className="text-muted-foreground text-sm mt-1">
                  영상 {pkg.videoCount}
                </p>
              </div>

              <ul className="space-y-3">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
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
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
