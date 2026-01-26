'use client';

import { useState } from 'react';
import { Heart, Download, Copy, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface QRCodePreviewProps {
  qrCodeUrl: string;
  onDownload: () => void;
  onCopy: () => Promise<boolean>;
  isMobile: boolean;
  canvasRef: React.RefObject<HTMLDivElement | null>;
}

export function QRCodePreview({ qrCodeUrl, onDownload, onCopy, isMobile, canvasRef }: QRCodePreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await onCopy();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm flex flex-col">
      <div className="space-y-6 flex-1 flex flex-col">
        <h3 className="text-lg font-medium text-foreground text-center">
          Your QR Code
        </h3>
        
        <div className="flex justify-center flex-1 items-center">
          <div className="relative w-full">
            <div
              className="bg-secondary rounded-xl p-4 sm:p-6 border-2 border-dashed border-border flex items-center justify-center min-h-[250px] sm:min-h-[300px] overflow-hidden"
            >
              <div
                ref={canvasRef}
                className="max-w-full rounded-lg shadow-sm [&>canvas]:max-w-full [&>canvas]:h-auto [&>canvas]:rounded-lg"
                style={{ display: qrCodeUrl ? 'block' : 'none' }}
              />
              {!qrCodeUrl && (
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-muted rounded-lg flex items-center justify-center">
                    <Heart className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Your QR code will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {isMobile ? (
            <>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="w-full"
                size="lg"
                disabled={!qrCodeUrl}
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy QR Code
                  </>
                )}
              </Button>
              <Button
                onClick={onDownload}
                variant="ghost"
                className="w-full"
                size="sm"
                disabled={!qrCodeUrl}
              >
                <Download className="mr-2 h-3 w-3" />
                Download
              </Button>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleCopy}
                variant="outline"
                size="lg"
                disabled={!qrCodeUrl}
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
              <Button
                onClick={onDownload}
                variant="outline"
                size="lg"
                disabled={!qrCodeUrl}
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}