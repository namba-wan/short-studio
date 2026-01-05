import { Package } from "@/types";

export const packages: Package[] = [
  {
    id: "demo",
    name: "무료 체험",
    price: 0,
    videoCount: "1개",
    revisionLimit: 0,
    features: ["기본 템플릿", "자막 포함", "워터마크 포함", "24시간 내 전송"],
    isDemo: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 59000,
    videoCount: "20개",
    revisionLimit: 3,
    features: ["프리미엄 템플릿", "자막 포함", "BGM 포함", "수정 3회", "3~6시간 내 전송"],
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 99000,
    videoCount: "무제한",
    revisionLimit: "unlimited",
    features: [
      "커스텀 디자인",
      "자막 포함",
      "BGM 포함",
      "효과 추가",
      "수정 무제한",
      "우선 처리",
      "100% 커버리지",
    ],
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ko-KR").format(price);
}
