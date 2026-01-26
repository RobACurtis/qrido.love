'use client';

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

export function QRStyleSelector({ selectedStyle, onStyleSelect }: QRStyleSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        QR Style
      </label>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-5">
        {qrStyles.map((style) => {
          const isSelected = selectedStyle.id === style.id;
          return (
            <button
              key={style.id}
              onClick={() => onStyleSelect(style)}
              className={`px-3 py-2 rounded-lg border transition-all cursor-pointer text-xs font-medium ${
                isSelected
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {style.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
