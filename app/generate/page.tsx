'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { QRTypeSelector, QRType } from "@/components/qr-type-selector";
import { QRTextInput, QRInputData, formatQRData, isQRDataValid } from "@/components/qr-text-input";
import { QRStyleSelector, QRStyle, qrStyles } from "@/components/qr-style-selector";
import { ColorPicker, colors } from "@/components/color-picker";
import { IconPicker, icons } from "@/components/icon-picker";
import { QRCodePreview } from "@/components/qr-code-preview";
import { QRIdeas } from "@/components/qr-ideas";
import { EmailSignupSection } from "@/components/email-signup-section";
import { useQRGenerator } from "@/components/use-qr-generator";
import { trackQRGenerate, trackQRDownload, trackQRShare, trackQRCopy } from "@/lib/analytics";

export default function GeneratePage() {
  const [qrType, setQrType] = useState<QRType>('url');
  const [inputData, setInputData] = useState<QRInputData>({ type: 'url' });
  const [selectedStyle, setSelectedStyle] = useState<QRStyle>(qrStyles[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedIcon, setSelectedIcon] = useState<typeof icons[0] | null>(null);

  const {
    qrCodeUrl,
    isGenerating,
    isMobile,
    canvasRef,
    iconRef,
    generateQRCode,
    downloadQRCode,
    shareQRCode,
    copyQRCode
  } = useQRGenerator();

  const handleTypeChange = (type: QRType) => {
    setQrType(type);
    setInputData({ type });
  };

  const handleInputChange = (data: QRInputData) => {
    setInputData({ ...data, type: qrType });
  };

  const handleGenerateQRCode = () => {
    const formattedData = formatQRData(inputData);
    generateQRCode(formattedData, selectedColor, selectedIcon, selectedStyle);
    trackQRGenerate(qrType, !!selectedIcon, selectedStyle.id, selectedColor.name);
  };

  const handleDownload = () => {
    downloadQRCode();
    trackQRDownload();
  };

  const handleShare = async () => {
    const success = await shareQRCode();
    trackQRShare(success);
    return success;
  };

  const handleCopy = async () => {
    const success = await copyQRCode();
    trackQRCopy(success);
    return success;
  };

  const isValid = isQRDataValid(inputData);

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Back Link */}
          <div className="mb-8">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4">
              Create Your QR Code
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Design beautiful, custom QR codes that match your wedding style. Choose colors, add icons, and create something special.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Form Section */}
            <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
              <div className="space-y-6">
                <QRTypeSelector selectedType={qrType} onTypeSelect={handleTypeChange} />
                <QRTextInput type={qrType} data={inputData} onChange={handleInputChange} />
                <QRStyleSelector selectedStyle={selectedStyle} onStyleSelect={setSelectedStyle} />
                <ColorPicker selectedColor={selectedColor} onColorSelect={setSelectedColor} />
                <IconPicker selectedIcon={selectedIcon} onIconSelect={setSelectedIcon} />

                {/* Generate Button */}
                <Button
                  onClick={handleGenerateQRCode}
                  disabled={!isValid || isGenerating}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Generate QR Code'
                  )}
                </Button>
              </div>
            </div>

            <QRCodePreview
              qrCodeUrl={qrCodeUrl}
              onDownload={handleDownload}
              onShare={handleShare}
              onCopy={handleCopy}
              isMobile={isMobile}
              canvasRef={canvasRef}
            />
          </div>

          <QRIdeas />
        </div>
      </section>

      <EmailSignupSection />
      <Footer />

      {/* Hidden icon renderer - used to get SVG markup */}
      {selectedIcon && (
        <div ref={iconRef} className="hidden">
          <selectedIcon.component />
        </div>
      )}
    </main>
  );
}
