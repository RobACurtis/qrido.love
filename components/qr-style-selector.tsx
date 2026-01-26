'use client';

import { Square, Circle } from 'lucide-react';

export type DotStyle = 'square' | 'dots' | 'rounded' | 'extra-rounded' | 'classy' | 'classy-rounded';
export type CornerSquareStyle = 'square' | 'dot' | 'extra-rounded';
export type CornerDotStyle = 'square' | 'dot';

export interface QRStyle {
  id: string;
  name: string;
  dotType: DotStyle;
  cornerSquareType: CornerSquareStyle;
  cornerDotType: CornerDotStyle;
}

export const qrStyles: QRStyle[] = [
  {
    id: 'classic',
    name: 'Classic',
    dotType: 'square',
    cornerSquareType: 'square',
    cornerDotType: 'square',
  },
  {
    id: 'rounded',
    name: 'Rounded',
    dotType: 'rounded',
    cornerSquareType: 'extra-rounded',
    cornerDotType: 'dot',
  },
  {
    id: 'dots',
    name: 'Dots',
    dotType: 'dots',
    cornerSquareType: 'dot',
    cornerDotType: 'dot',
  },
  {
    id: 'classy',
    name: 'Classy',
    dotType: 'classy',
    cornerSquareType: 'extra-rounded',
    cornerDotType: 'square',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    dotType: 'classy-rounded',
    cornerSquareType: 'extra-rounded',
    cornerDotType: 'dot',
  },
];

interface QRStyleSelectorProps {
  selectedStyle: QRStyle;
  onStyleSelect: (style: QRStyle) => void;
}

// Mini preview components for each style
function StylePreview({ style }: { style: QRStyle }) {
  const getDotClass = () => {
    switch (style.dotType) {
      case 'dots':
        return 'rounded-full';
      case 'rounded':
      case 'extra-rounded':
        return 'rounded-sm';
      case 'classy':
      case 'classy-rounded':
        return 'rounded-sm';
      default:
        return '';
    }
  };

  const dotClass = getDotClass();
  const isRound = style.dotType === 'dots';

  return (
    <div className="grid grid-cols-3 gap-0.5 w-6 h-6">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className={`w-full h-full bg-current ${dotClass} ${
            isRound ? 'rounded-full' : ''
          }`}
        />
      ))}
    </div>
  );
}

export function QRStyleSelector({ selectedStyle, onStyleSelect }: QRStyleSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        QR Style
      </label>
      <div className="grid grid-cols-5 gap-2">
        {qrStyles.map((style) => {
          const isSelected = selectedStyle.id === style.id;
          return (
            <button
              key={style.id}
              onClick={() => onStyleSelect(style)}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              <StylePreview style={style} />
              <span className="text-xs font-medium">{style.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
