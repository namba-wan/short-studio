"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PdfUploader } from "@/components/order/pdf-uploader";
import { PackageSelector } from "@/components/order/package-selector";
import { InfoForm } from "@/components/order/info-form";
import { packages, formatPrice } from "@/lib/packages";
import { PackageType } from "@/types";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const steps = ["PDF 업로드", "패키지 선택", "정보 입력"];

export default function OrderPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [files, setFiles] = useState<File[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<PackageType | null>(null);
  const [email, setEmail] = useState("");
  const [requirements, setRequirements] = useState("");
  const [purpose, setPurpose] = useState("");

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return files.length > 0;
      case 1:
        return selectedPackage !== null;
      case 2:
        return email.trim() !== "" && email.includes("@");
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!selectedPackage) return;

    setIsSubmitting(true);

    try {
      const pkg = packages.find((p) => p.id === selectedPackage);
      if (!pkg) throw new Error("Package not found");

      // If Supabase is not configured, redirect with demo ID
      if (!supabase) {
        router.push(`/order/complete?id=demo-${Date.now()}`);
        return;
      }

      // Upload PDFs to Supabase Storage
      const pdfUrls: string[] = [];
      for (const file of files) {
        const fileName = `${Date.now()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from("pdfs")
          .upload(fileName, file);

        if (uploadError) {
          console.error("Upload error:", uploadError);
        } else {
          const { data: urlData } = supabase.storage
            .from("pdfs")
            .getPublicUrl(fileName);
          pdfUrls.push(urlData.publicUrl);
        }
      }

      // Create order in database
      const { data: order, error } = await supabase
        .from("orders")
        .insert({
          email,
          package: selectedPackage,
          requirements: requirements || null,
          purpose: purpose || null,
          total_price: pkg.price,
          pdf_urls: pdfUrls,
          status: "pending",
        })
        .select()
        .single();

      if (error) throw error;

      // Redirect to complete page
      router.push(`/order/complete?id=${order.id}`);
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("주문 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPkg = packages.find((p) => p.id === selectedPackage);

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            홈으로
          </Link>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      index <= currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index < currentStep ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className="mt-2 text-sm text-muted-foreground hidden sm:block">
                    {step}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 sm:w-24 h-0.5 mx-2 ${
                      index < currentStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          {currentStep === 0 && (
            <PdfUploader files={files} onFilesChange={setFiles} />
          )}
          {currentStep === 1 && (
            <PackageSelector
              selectedPackage={selectedPackage}
              onPackageSelect={setSelectedPackage}
            />
          )}
          {currentStep === 2 && (
            <InfoForm
              email={email}
              requirements={requirements}
              purpose={purpose}
              onEmailChange={setEmail}
              onRequirementsChange={setRequirements}
              onPurposeChange={setPurpose}
            />
          )}
        </div>

        {/* Summary (visible on last step) */}
        {currentStep === 2 && selectedPkg && (
          <div className="bg-muted/50 rounded-xl p-6 mb-8">
            <h3 className="font-medium mb-4">주문 요약</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">PDF 파일</span>
                <span>{files.length}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">패키지</span>
                <span>{selectedPkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">영상 개수</span>
                <span>{selectedPkg.videoCount}</span>
              </div>
              <div className="border-t border-border my-3" />
              <div className="flex justify-between text-lg font-bold">
                <span>총 금액</span>
                <span>₩{formatPrice(selectedPkg.price)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            이전
          </Button>

          {currentStep < steps.length - 1 ? (
            <Button onClick={handleNext} disabled={!canProceed()}>
              다음
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
            >
              {isSubmitting ? "처리 중..." : "주문하기"}
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}
