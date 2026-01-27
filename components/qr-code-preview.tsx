'use client';

import { useState } from 'react';
import { Heart, Download, Copy, Check, Share2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface QRCodePreviewProps {
  qrCodeUrl: string;
  onDownload: () => void;
  onShare: () => Promise<boolean>;
  onCopy: () => Promise<boolean>;
  onTip?: () => void;
  isMobile: boolean;
  canvasRef: React.RefObject<HTMLDivElement | null>;
}

export function QRCodePreview({ qrCodeUrl, onDownload, onShare, onCopy, onTip, isMobile, canvasRef }: QRCodePreviewProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const success = await onShare();
    if (success) {
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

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
              className="bg-secondary rounded-xl p-3 sm:p-6 border-2 border-dashed border-border flex items-center justify-center h-[200px] sm:h-[280px] md:h-[320px] overflow-hidden"
            >
              <div
                ref={canvasRef}
                className="max-w-full max-h-full rounded-lg shadow-sm [&>canvas]:max-w-[160px] [&>canvas]:sm:max-w-[220px] [&>canvas]:md:max-w-[260px] [&>canvas]:h-auto [&>canvas]:rounded-lg"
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
                onClick={handleShare}
                variant="outline"
                className="w-full"
                size="lg"
                disabled={!qrCodeUrl}
              >
                {shared ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Shared!
                  </>
                ) : (
                  <>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share QR Code
                  </>
                )}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={onDownload}
                  variant="outline"
                  size="lg"
                  disabled={!qrCodeUrl}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button
                  onClick={onTip}
                  variant="outline"
                  size="lg"
                  disabled={!qrCodeUrl}
                >
                  <Heart className="mr-2 h-4 w-4" />
                  Tip
                </Button>
              </div>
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