'use client';

import { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Loader2, Save, Check } from 'lucide-react';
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
import { useAuth } from "@/lib/auth-context";
import { saveQRCode, SavedQRCode } from "@/lib/saved-qr";

interface QRGeneratorProps {
  onGenerate?: () => void;
  onSave?: () => void;
  savedQRToLoad?: SavedQRCode | null;
  onLoadComplete?: () => void;
}

export function QRGenerator({ onGenerate, onSave, savedQRToLoad, onLoadComplete }: QRGeneratorProps) {
  const [qrType, setQrType] = useState<QRType>('url');
  const [inputData, setInputData] = useState<QRInputData>({ type: 'url' });
  const [selectedStyle, setSelectedStyle] = useState<QRStyle>(qrStyles[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedIcon, setSelectedIcon] = useState<typeof icons[0] | null>(null);
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipAction, setTipAction] = useState<TipJarAction>('download');
  const [lastTipModalTime, setLastTipModalTime] = useState<number>(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const { user } = useAuth();

  // Track if we need to auto-generate after loading
  const [shouldAutoGenerate, setShouldAutoGenerate] = useState(false);

  // Load saved QR code when savedQRToLoad changes
  useEffect(() => {
    if (savedQRToLoad) {
      // Set the QR type
      setQrType(savedQRToLoad.qrType as QRType);

      // Set the input data
      setInputData(savedQRToLoad.inputData);

      // Find and set the style
      const style = qrStyles.find(s => s.id === savedQRToLoad.styleId);
      if (style) setSelectedStyle(style);

      // Find and set the color
      const color = colors.find(c => c.name === savedQRToLoad.colorName);
      if (color) setSelectedColor(color);

      // Find and set the icon (iconId is actually the icon name)
      if (savedQRToLoad.iconId) {
        const icon = icons.find(i => i.name === savedQRToLoad.iconId);
        if (icon) setSelectedIcon(icon);
      } else {
        setSelectedIcon(null);
      }

      // Reset save state since this is a loaded QR
      setSaveSuccess(true);

      // Trigger auto-generate
      setShouldAutoGenerate(true);

      onLoadComplete?.();
    }
  }, [savedQRToLoad, onLoadComplete]);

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

  // Auto-generate QR after loading saved data
  useEffect(() => {
    if (shouldAutoGenerate && inputData) {
      const formattedData = formatQRData(inputData);
      if (formattedData) {
        generateQRCode(formattedData, selectedColor, selectedIcon, selectedStyle);
      }
      setShouldAutoGenerate(false);
    }
  }, [shouldAutoGenerate, inputData, selectedColor, selectedIcon, selectedStyle, generateQRCode]);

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
    setSaveSuccess(false);
    onGenerate?.();
  };

  const handleSaveQR = async () => {
    if (!user || !qrCodeUrl) return;

    setIsSaving(true);
    try {
      // Generate a name based on QR type and content
      let name = "";
      switch (qrType) {
        case "url":
          name = inputData.url?.slice(0, 30) || "Website QR";
          break;
        case "phone":
          name = `Call ${inputData.phone}`;
          break;
        case "email":
          name = `Email ${inputData.email}`;
          break;
        case "wifi":
          name = `WiFi: ${inputData.wifiName}`;
          break;
        case "text":
          name = inputData.text?.slice(0, 30) || "Text QR";
          break;
        default:
          name = "QR Code";
      }

      await saveQRCode(user.uid, {
        name,
        qrType,
        inputData,
        styleId: selectedStyle.id,
        colorName: selectedColor.name,
        colorHex: selectedColor.value,
        iconId: selectedIcon?.name || null,
      });
      setSaveSuccess(true);
      onSave?.();
    } catch (err) {
      console.error("Failed to save QR code:", err);
    } finally {
      setIsSaving(false);
    }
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

            {/* Save Button - only show when logged in and QR is generated */}
            {user && qrCodeUrl && (
              <Button
                onClick={handleSaveQR}
                disabled={isSaving || saveSuccess}
                variant="outline"
                className="w-full"
                size="lg"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : saveSuccess ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save QR Code
                  </>
                )}
              </Button>
            )}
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
