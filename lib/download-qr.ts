import React, { createElement } from 'react';
import QRCodeStyling from 'qr-code-styling';
import ReactDOMServer from 'react-dom/server';
import { qrStyles } from '@/components/qr-style-selector';
import { formatQRData, QRInputData } from '@/components/qr-text-input';
import { icons } from '@/components/icon-picker';

export async function downloadSavedQRCode(
  inputData: QRInputData,
  colorHex: string,
  styleId: string,
  iconId: string | null,
  name: string
): Promise<void> {
  const text = formatQRData(inputData);
  if (!text) return;

  const style = qrStyles.find(s => s.id === styleId) || qrStyles[0];

  // Get icon as data URL if specified
  let imageDataUrl: string | undefined;
  if (iconId) {
    const icon = icons.find(i => i.name === iconId);
    if (icon) {
      const IconComponent = icon.component as React.ComponentType<Record<string, unknown>>;
      const svgString = ReactDOMServer.renderToStaticMarkup(
        createElement(IconComponent)
      );
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgString, 'image/svg+xml');
      const svgElement = doc.querySelector('svg');
      if (svgElement) {
        svgElement.setAttribute('fill', colorHex);
        svgElement.setAttribute('stroke', colorHex);
        svgElement.setAttribute('width', '48');
        svgElement.setAttribute('height', '48');
        let svgData = new XMLSerializer().serializeToString(svgElement);
        svgData = svgData.replace(/currentColor/g, colorHex);
        imageDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`;
      }
    }
  }

  const qrCode = new QRCodeStyling({
    width: 300,
    height: 300,
    type: 'canvas',
    data: text,
    margin: 10,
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
      margin: 5,
      imageSize: 0.4,
      hideBackgroundDots: true,
    },
    ...(imageDataUrl && { image: imageDataUrl }),
  });

  // Generate filename from name
  const filename = name.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'qr-code';

  await qrCode.download({
    name: filename,
    extension: 'png',
  });
}
