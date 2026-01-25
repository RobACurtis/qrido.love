'use client';

import { Square, Circle, Diamond, Shapes } from 'lucide-react';

const qrStyles = [
  { name: 'Square', value: 'square', icon: Square, description: 'Classic square dots' },
  { name: 'Rounded', value: 'rounded', icon: Shapes, description: 'Rounded corner squares' },
  { name: 'Circles', value: 'circles', icon: Circle, description: 'Circular dots' },
  { name: 'Diamond', value: 'diamond', icon: Diamond, description: 'Diamond shaped dots' },
];

interface QRStylePickerProps {
  selectedStyle: typeof qrStyles[0];
  onStyleSelect: (style: typeof qrStyles[0]) => void;
}

export function QRStylePicker({ 
  selectedStyle, 
  onStyleSelect
}: QRStylePickerProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        QR Code Style
      </label>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {qrStyles.map((style) => {
          const IconComponent = style.icon;
          return (
            <button
              key={style.name}
              onClick={() => onStyleSelect(style)}
              className={`p-3 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${
                selectedStyle.name === style.name
                  ? 'border-ring bg-accent scale-105'
                  : 'border-border hover:border-ring/50 hover:scale-102'
              }`}
              title={style.description}
            >
              <IconComponent size={20} className="text-foreground" />
              <span className="text-xs font-medium text-foreground">{style.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { qrStyles };