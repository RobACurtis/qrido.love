'use client';

interface QRTextLabelProps {
  value: string;
  onChange: (value: string) => void;
}

export function QRTextLabel({ value, onChange }: QRTextLabelProps) {
  return (
    <div className="space-y-3">
      <label htmlFor="qr-label" className="text-sm font-medium text-foreground">
        Optional Label (Optional)
      </label>
      <input
        id="qr-label"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="John & Jane • June 15, 2024"
        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
        maxLength={50}
      />
      <p className="text-xs text-muted-foreground">
        Text will appear below your QR code (e.g., names and date)
      </p>
    </div>
  );
}