'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { QRTextInput } from "@/components/qr-text-input";
import { QRTextLabel } from "@/components/qr-text-label";
import { ColorPicker, colors } from "@/components/color-picker";
import { IconPicker, icons } from "@/components/icon-picker";
import { QRCodePreview } from "@/components/qr-code-preview";
import { QRIdeas } from "@/components/qr-ideas";
import { useQRGenerator } from "@/components/use-qr-generator";

export default function GeneratePage() {
  const [text, setText] = useState('');
  const [labelText, setLabelText] = useState('');
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedIcon, setSelectedIcon] = useState<typeof icons[0] | null>(null);
  
  const {
    qrCodeUrl,
    isGenerating,
    canvasRef,
    iconRef,
    generateQRCode,
    downloadQRCode
  } = useQRGenerator();

  const handleGenerateQRCode = () => {
    generateQRCode(text, selectedColor, selectedIcon, labelText);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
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
              <div className="space-y-8">
                <QRTextInput value={text} onChange={setText} />
                <QRTextLabel value={labelText} onChange={setLabelText} />
                <ColorPicker selectedColor={selectedColor} onColorSelect={setSelectedColor} />
                <IconPicker selectedIcon={selectedIcon} onIconSelect={setSelectedIcon} />

                {/* Generate Button */}
                <Button
                  onClick={handleGenerateQRCode}
                  disabled={!text.trim() || isGenerating}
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

            <QRCodePreview qrCodeUrl={qrCodeUrl} onDownload={downloadQRCode} canvasRef={canvasRef} />
          </div>

          <QRIdeas />
        </div>
      </section>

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