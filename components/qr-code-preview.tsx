'use client';

import { useRef } from 'react';
import { Heart, Download } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface QRCodePreviewProps {
  qrCodeUrl: string;
  onDownload: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export function QRCodePreview({ qrCodeUrl, onDownload, canvasRef }: QRCodePreviewProps) {

  return (
    <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm flex flex-col">
      <div className="space-y-6 flex-1 flex flex-col">
        <h3 className="text-lg font-medium text-foreground text-center">
          Your QR Code
        </h3>
        
        <div className="flex justify-center flex-1 items-center">
          <div className="relative">
            <div 
              className="bg-secondary rounded-xl p-6 border-2 border-dashed border-border flex items-center justify-center"
              style={{ minHeight: '300px', minWidth: '300px' }}
            >
              <canvas 
                ref={canvasRef} 
                className="max-w-full h-auto rounded-lg shadow-sm" 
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

        {qrCodeUrl && (
          <div className="space-y-4">
            <Button
              onClick={onDownload}
              variant="outline"
              className="w-full"
              size="lg"
            >
              <Download className="mr-2 h-4 w-4" />
              Download QR Code
            </Button>
            
            <div className="bg-accent/50 rounded-lg p-4">
              <p className="text-xs text-muted-foreground text-center">
                💡 <span className="font-medium">Tip:</span> Right-click and "Save image as..." to save directly
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}