'use client';

import { useState, useRef } from 'react';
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const generateQRCode = async (
    text: string, 
    selectedColor: Color, 
    selectedIcon: Icon | null,
    labelText?: string
  ) => {
    if (!text.trim()) return;
    
    setIsGenerating(true);
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Calculate canvas size based on whether we have label text
      const qrSize = 300;
      const labelHeight = labelText && labelText.trim() ? 60 : 0;
      const totalHeight = qrSize + labelHeight + (labelHeight > 0 ? 20 : 0); // Add padding if label exists
      
      // Set canvas size
      canvas.width = qrSize;
      canvas.height = totalHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Fill with white background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create a temporary canvas for QR code generation
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = qrSize;
      tempCanvas.height = qrSize;

      // Generate QR code on temp canvas
      await QRCode.toCanvas(tempCanvas, text, {
        width: qrSize,
        margin: 2,
        color: {
          dark: selectedColor.value,
          light: '#FFFFFF'
        }
      });

      // Draw QR code onto main canvas
      ctx.drawImage(tempCanvas, 0, 0);

      // If icon selected, overlay it
      if (selectedIcon && iconRef.current) {
        // Create white circle background (center on QR code, not entire canvas)
        const centerX = qrSize / 2;
        const centerY = qrSize / 2;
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

      // Add label text if provided
      if (labelText && labelText.trim()) {
        ctx.fillStyle = selectedColor.value;
        ctx.font = '18px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const labelY = qrSize + (labelHeight / 2) + 10; // Center vertically in label area
        ctx.fillText(labelText.trim(), canvas.width / 2, labelY);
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

  return {
    qrCodeUrl,
    isGenerating,
    canvasRef,
    iconRef,
    generateQRCode,
    downloadQRCode
  };
}