'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { QRTypeSelector, QRType } from "@/components/qr-type-selector";
import { QRTextInput, QRInputData, formatQRData, isQRDataValid } from "@/components/qr-text-input";
import { QRStyleSelector, QRStyle, qrStyles } from "@/components/qr-style-selector";
import { ColorPicker, colors } from "@/components/color-picker";
import { IconPicker, icons } from "@/components/icon-picker";
import { QRCodePreview } from "@/components/qr-code-preview";
import { useQRGenerator } from "@/components/use-qr-generator";
import { trackQRGenerate, trackQRDownload, trackQRShare, trackQRCopy } from "@/lib/analytics";

interface QRGeneratorProps {
  onGenerate?: () => void;
}

export function QRGenerator({ onGenerate }: QRGeneratorProps) {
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
    onGenerate?.();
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
    <>
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* Form Section */}
        <div className="bg-card rounded-xl border border-border p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="space-y-5 sm:space-y-6">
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

        {/* Preview Section */}
        <div>
          <QRCodePreview
            qrCodeUrl={qrCodeUrl}
            onDownload={handleDownload}
            onShare={handleShare}
            onCopy={handleCopy}
            isMobile={isMobile}
            canvasRef={canvasRef}
          />
        </div>
      </div>

      {/* Hidden icon renderer */}
      {selectedIcon && (
        <div ref={iconRef} className="hidden">
          <selectedIcon.component />
        </div>
      )}
    </>
  );
}
