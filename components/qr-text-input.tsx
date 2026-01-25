'use client';

interface QRTextInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function QRTextInput({ value, onChange }: QRTextInputProps) {
  return (
    <div className="space-y-3">
      <label htmlFor="qr-text" className="text-sm font-medium text-foreground">
        Enter text or URL
      </label>
      <textarea
        id="qr-text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://your-wedding-website.com or any text message..."
        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none transition-colors"
        rows={4}
      />
    </div>
  );
}