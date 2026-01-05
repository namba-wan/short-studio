"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface InfoFormProps {
  email: string;
  requirements: string;
  purpose: string;
  onEmailChange: (email: string) => void;
  onRequirementsChange: (requirements: string) => void;
  onPurposeChange: (purpose: string) => void;
}

export function InfoForm({
  email,
  requirements,
  purpose,
  onEmailChange,
  onRequirementsChange,
  onPurposeChange,
}: InfoFormProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">정보 입력</h2>
        <p className="text-muted-foreground">
          결과물 수령을 위한 정보를 입력해주세요
        </p>
      </div>

      <div className="max-w-lg mx-auto space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">이메일 *</Label>
          <Input
            id="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            required
          />
          <p className="text-xs text-muted-foreground">
            결과물을 이 이메일로 보내드립니다
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="purpose">결과물 용도</Label>
          <Input
            id="purpose"
            placeholder="예: 유튜브 쇼츠, 인스타그램 릴스, 마케팅 등"
            value={purpose}
            onChange={(e) => onPurposeChange(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="requirements">요구사항 (선택)</Label>
          <Textarea
            id="requirements"
            placeholder="특별히 원하시는 스타일이나 요청사항이 있다면 적어주세요"
            value={requirements}
            onChange={(e) => onRequirementsChange(e.target.value)}
            rows={4}
          />
        </div>
      </div>
    </div>
  );
}
