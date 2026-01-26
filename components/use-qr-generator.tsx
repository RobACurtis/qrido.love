'use client';

import { useState, useRef, useEffect } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { QRStyle } from './qr-style-selector';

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
  const [supportsShare, setSupportsShare] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth <= 768
      );
    };

    checkMobile();
    
    // Check if Web Share API is supported
    setSupportsShare(typeof navigator.share === 'function');
    
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      if (qrCodeUrl) {
        URL.revokeObjectURL(qrCodeUrl);
      }
    };
  }, [qrCodeUrl]);

  const generateQRCode = async (
    text: string,
    selectedColor: Color,
    selectedIcon: Icon | null,
    selectedStyle: QRStyle
  ) => {
    if (!text.trim()) return;

    setIsGenerating(true);
    try {
      const container = canvasRef.current;
      if (!container) return;

      // Clear previous QR code
      container.innerHTML = '';

      // Revoke old blob URL to prevent memory leak
      if (qrCodeUrl) {
        URL.revokeObjectURL(qrCodeUrl);
        setQrCodeUrl('');
      }

      // Get icon as data URL if selected
      let imageDataUrl: string | undefined;
      if (selectedIcon && iconRef.current) {
        const svgElement = iconRef.current.querySelector('svg');
        if (svgElement) {
          // Clone and modify the SVG
          const clonedSvg = svgElement.cloneNode(true) as SVGElement;
          clonedSvg.setAttribute('fill', selectedColor.value);
          clonedSvg.setAttribute('stroke', selectedColor.value);
          clonedSvg.setAttribute('width', '48');
          clonedSvg.setAttribute('height', '48');

          // Convert SVG to data URL (proper UTF-8 encoding)
          let svgData = new XMLSerializer().serializeToString(clonedSvg);

          // Replace currentColor with the actual color value
          svgData = svgData.replace(/currentColor/g, selectedColor.value);

          imageDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`;
        }
      }

      // Create new QR code instance
      const qrCode = new QRCodeStyling({
        width: 300,
        height: 300,
        type: 'canvas',
        data: text,
        margin: 10,
        dotsOptions: {
          color: selectedColor.value,
          type: selectedStyle.dotType,
        },
        cornersSquareOptions: {
          color: selectedColor.value,
          type: selectedStyle.cornerSquareType,
        },
        cornersDotOptions: {
          color: selectedColor.value,
          type: selectedStyle.cornerDotType,
        },
        backgroundOptions: {
          color: '#FFFFFF',
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 5,
          imageSize: 0.4,
          hideBackgroundDots: true,
        },
        ...(imageDataUrl && { image: imageDataUrl }),
      });

      qrCodeRef.current = qrCode;

      // Append to container
      qrCode.append(container);

      // Wait for rendering to complete
      await new Promise(resolve => setTimeout(resolve, 150));

      const rawData = await qrCode.getRawData('png');
      if (rawData && rawData instanceof Blob) {
        const url = URL.createObjectURL(rawData);
        setQrCodeUrl(url);
      }
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = async () => {
    if (!qrCodeRef.current) return;

    try {
      await qrCodeRef.current.download({
        name: 'wedding-qr-code',
        extension: 'png',
      });
    } catch (error) {
      console.error('Error downloading QR code:', error);
    }
  };

  const shareQRCode = async (): Promise<boolean> => {
    if (!qrCodeRef.current) return false;

    try {
      const rawData = await qrCodeRef.current.getRawData('png');
      if (!(rawData instanceof Blob)) return false;

      const file = new File([rawData], 'qr-code.png', { type: 'image/png' });

      // Just try to share - let it fail if not supported
      await navigator.share({ files: [file] });
      return true;
    } catch (error: unknown) {
      // User cancelled
      if (error instanceof Error && error.name === 'AbortError') {
        return false;
      }
      console.error('Error sharing QR code:', error);
      return false;
    }
  };


  const copyQRCode = async (): Promise<boolean> => {
    if (!qrCodeRef.current) return false;

    try {
      const rawData = await qrCodeRef.current.getRawData('png');
      if (!rawData || !(rawData instanceof Blob)) return false;

      const blob = rawData;

      // Try Clipboard API (works on desktop and some Android browsers)
      if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        try {
          const clipboardItem = new ClipboardItem({
            'image/png': blob
          });
          await navigator.clipboard.write([clipboardItem]);
          return true;
        } catch (clipboardError) {
          console.log('Clipboard API failed:', clipboardError);
          return false;
        }
      }

      return false;
    } catch (error) {
      console.error('Error copying QR code:', error);
      return false;
    }
  };

  return {
    qrCodeUrl,
    isGenerating,
    isMobile,
    supportsShare,
    canvasRef,
    iconRef,
    generateQRCode,
    downloadQRCode,
    shareQRCode,
    copyQRCode
  };
}