'use client';

import { useEffect, useRef, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import QRCodeStyling from 'qr-code-styling';
import { qrStyles } from './qr-style-selector';
import { formatQRData, QRInputData } from './qr-text-input';
import { icons } from './icon-picker';

interface QRThumbnailProps {
  inputData: QRInputData;
  colorHex: string;
  styleId: string;
  iconId?: string | null;
  size?: number;
}

export function QRThumbnail({ inputData, colorHex, styleId, iconId, size = 60 }: QRThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const generateThumbnail = async () => {
      if (!containerRef.current) return;

      const text = formatQRData(inputData);
      if (!text) return;

      const style = qrStyles.find(s => s.id === styleId) || qrStyles[0];

      // Get icon as data URL if specified
      let imageDataUrl: string | undefined;
      if (iconId) {
        const icon = icons.find(i => i.name === iconId);
        if (icon) {
          const IconComponent = icon.component;
          // Render icon to string
          const svgString = ReactDOMServer.renderToStaticMarkup(
            <IconComponent className="" />
          );
          // Parse and modify SVG
          const parser = new DOMParser();
          const doc = parser.parseFromString(svgString, 'image/svg+xml');
          const svgElement = doc.querySelector('svg');
          if (svgElement) {
            svgElement.setAttribute('fill', colorHex);
            svgElement.setAttribute('stroke', colorHex);
            svgElement.setAttribute('width', '24');
            svgElement.setAttribute('height', '24');
            let svgData = new XMLSerializer().serializeToString(svgElement);
            svgData = svgData.replace(/currentColor/g, colorHex);
            imageDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`;
          }
        }
      }

      const qrCode = new QRCodeStyling({
        width: size,
        height: size,
        type: 'canvas',
        data: text,
        margin: 2,
        dotsOptions: {
          color: colorHex,
          type: style.dotType,
        },
        cornersSquareOptions: {
          color: colorHex,
          type: style.cornerSquareType,
        },
        cornersDotOptions: {
          color: colorHex,
          type: style.cornerDotType,
        },
        backgroundOptions: {
          color: '#FFFFFF',
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 1,
          imageSize: 0.4,
          hideBackgroundDots: true,
        },
        ...(imageDataUrl && { image: imageDataUrl }),
      });

      // Clear container
      containerRef.current.innerHTML = '';
      qrCode.append(containerRef.current);

      // Get as data URL for crisper display
      try {
        const rawData = await qrCode.getRawData('png');
        if (rawData instanceof Blob) {
          const url = URL.createObjectURL(rawData);
          setImageUrl(url);
        }
      } catch (err) {
        console.error('Error generating thumbnail:', err);
      }
    };

    generateThumbnail();

    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [inputData, colorHex, styleId, iconId, size]);

  return (
    <div
      className="rounded-lg overflow-hidden bg-white flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {imageUrl ? (
        <img src={imageUrl} alt="QR Code" width={size} height={size} />
      ) : (
        <div ref={containerRef} style={{ width: size, height: size }} />
      )}
    </div>
  );
}
