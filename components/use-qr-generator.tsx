'use client';

import { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';

interface Color {
  name: string;
  value: string;
  bg: string;
}

interface Icon {
  name: string;
  component: any;
}

export function useQRGenerator() {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const generateQRCode = async (
    text: string, 
    selectedColor: Color, 
    selectedIcon: Icon | null
  ) => {
    if (!text.trim()) return;
    
    setIsGenerating(true);
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Generate QR code directly on canvas
      await QRCode.toCanvas(canvas, text, {
        width: 300,
        margin: 2,
        color: {
          dark: selectedColor.value,
          light: '#FFFFFF'
        }
      });

      // Ensure canvas maintains square aspect ratio
      canvas.style.width = 'auto';
      canvas.style.height = 'auto';
      canvas.style.maxWidth = '100%';
      canvas.style.maxHeight = '100%';

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // If icon selected, overlay it
      if (selectedIcon && iconRef.current) {
        // Create white circle background (center on QR code)
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 30;
        
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.strokeStyle = selectedColor.value;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Convert React icon to image
        let iconMarkup = iconRef.current.innerHTML;
        
        // Handle different icon types and ensure proper coloring
        if (iconMarkup.includes('currentColor')) {
          // Replace currentColor with the selected color
          iconMarkup = iconMarkup.replace(/currentColor/g, selectedColor.value);
        }
        
        // Extract viewBox from the existing SVG if available
        const existingSvg = iconRef.current.querySelector('svg');
        const viewBox = existingSvg ? existingSvg.getAttribute('viewBox') || '0 0 24 24' : '0 0 24 24';
        
        // Remove any existing stroke/fill attributes and replace with our color
        iconMarkup = iconMarkup
          .replace(/stroke="[^"]*"/g, '')
          .replace(/fill="(?!none)[^"]*"/g, `fill="${selectedColor.value}"`)
          .replace(/<svg[^>]*>|<\/svg>/g, ''); // Remove outer svg tags
        
        const iconSvg = `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="${viewBox}" fill="${selectedColor.value}">
            ${iconMarkup}
          </svg>
        `;
        
        const img = new Image();
        const blob = new Blob([iconSvg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        
        await new Promise((resolve) => {
          img.onload = () => {
            // Center the icon properly
            const iconSize = 24;
            const iconX = centerX - iconSize / 2;
            const iconY = centerY - iconSize / 2;
            
            ctx.drawImage(img, iconX, iconY, iconSize, iconSize);
            URL.revokeObjectURL(url);
            resolve(null);
          };
          img.src = url;
        });
      }

      
      setQrCodeUrl(canvas.toDataURL());
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = () => {
    if (!qrCodeUrl) return;
    
    const link = document.createElement('a');
    link.download = 'wedding-qr-code.png';
    link.href = qrCodeUrl;
    link.click();
  };

  const copyQRCode = async (): Promise<boolean> => {
    if (!qrCodeUrl) return false;
    
    try {
      // Convert data URL to blob
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      
      // Check if the modern Clipboard API is supported
      if (navigator.clipboard && window.ClipboardItem) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': blob
            })
          ]);
          return true;
        } catch (clipboardError) {
          console.warn('Modern clipboard failed, trying legacy method:', clipboardError);
        }
      }
      
      // Legacy method for browsers that don't support ClipboardItem
      // Convert blob to File and try copy
      const file = new File([blob], 'qr-code.png', { type: 'image/png' });
      
      if (navigator.clipboard && navigator.clipboard.write) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': file
            })
          ]);
          return true;
        } catch (legacyError) {
          console.warn('Legacy clipboard method failed:', legacyError);
        }
      }
      
      // Final attempt: use execCommand for older browsers
      if (document.queryCommandSupported && document.queryCommandSupported('copy')) {
        // Create a temporary canvas to copy from
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        const canvas = canvasRef.current;
        
        if (canvas && tempCtx) {
          tempCanvas.width = canvas.width;
          tempCanvas.height = canvas.height;
          tempCtx.drawImage(canvas, 0, 0);
          
          // Try to select and copy canvas content
          tempCanvas.toBlob((blob) => {
            if (blob) {
              const item = new ClipboardItem({ 'image/png': blob });
              navigator.clipboard.write([item]).catch(() => false);
            }
          });
          return true;
        }
      }
      
    } catch (error) {
      console.error('All copy methods failed:', error);
      return false;
    }
    
    return false;
  };

  return {
    qrCodeUrl,
    isGenerating,
    isMobile,
    canvasRef,
    iconRef,
    generateQRCode,
    downloadQRCode,
    copyQRCode
  };
}