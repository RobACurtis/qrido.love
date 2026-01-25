'use client';

const colors = [
  { name: 'Gold', value: '#d4af37', bg: 'bg-yellow-600' },
  { name: 'Silver', value: '#c0c0c0', bg: 'bg-gray-400' },
  { name: 'Navy', value: '#1e3a8a', bg: 'bg-blue-800' },
  { name: 'Burgundy', value: '#991b1b', bg: 'bg-red-800' },
  { name: 'Forest', value: '#166534', bg: 'bg-green-800' },
  { name: 'Mauve', value: '#a855f7', bg: 'bg-purple-500' },
  { name: 'Rose Gold', value: '#e8b4b8', bg: 'bg-pink-300' },
  { name: 'Sage', value: '#84a98c', bg: 'bg-green-400' },
  { name: 'Charcoal', value: '#374151', bg: 'bg-gray-700' },
  { name: 'Dusty Blue', value: '#6b9dc2', bg: 'bg-blue-400' },
  { name: 'Champagne', value: '#f7e7ce', bg: 'bg-yellow-100' },
  { name: 'Black', value: '#000000', bg: 'bg-black' }
];

interface ColorPickerProps {
  selectedColor: typeof colors[0];
  onColorSelect: (color: typeof colors[0]) => void;
}

export function ColorPicker({ selectedColor, onColorSelect }: ColorPickerProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        Choose QR Code Color
      </label>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onColorSelect(color)}
            className={`w-10 h-10 rounded-full transition-all ${color.bg} ${
              selectedColor.name === color.name 
                ? 'ring-2 ring-ring ring-offset-2 ring-offset-background scale-110' 
                : 'hover:scale-105 shadow-sm'
            }`}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
}

export { colors };