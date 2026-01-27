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
import { TipJarModal, TipJarAction } from "@/components/tip-jar-modal";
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
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipAction, setTipAction] = useState<TipJarAction>('download');
  const [lastTipModalTime, setLastTipModalTime] = useState<number>(0);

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

  const FIVE_MINUTES = 5 * 60 * 1000;

  const showTipModalWithCooldown = (action: TipJarAction) => {
    const now = Date.now();
    if (now - lastTipModalTime > FIVE_MINUTES) {
      setTipAction(action);
      setShowTipModal(true);
      setLastTipModalTime(now);
    }
  };

  const handleDownload = () => {
    downloadQRCode();
    trackQRDownload();
    showTipModalWithCooldown('download');
  };

  const handleShare = async () => {
    const success = await shareQRCode();
    trackQRShare(success);
    return success;
  };

  const handleCopy = async () => {
    const success = await copyQRCode();
    trackQRCopy(success);
    if (success) {
      showTipModalWithCooldown('copy');
    }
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
            onTip={() => {
              setTipAction('tip');
              setShowTipModal(true);
            }}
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

      {/* Tip jar modal - shows after download/copy/share (once per session) */}
      <TipJarModal
        isOpen={showTipModal}
        onClose={() => setShowTipModal(false)}
        action={tipAction}
      />
    </>
  );
}
