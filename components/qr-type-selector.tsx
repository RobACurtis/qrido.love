'use client';

import { Link, Phone, Mail, Wifi, FileText } from 'lucide-react';

export type QRType = 'url' | 'phone' | 'email' | 'wifi' | 'text';

export interface QRTypeOption {
  id: QRType;
  name: string;
  icon: any;
  placeholder: string;
  description: string;
}

export const qrTypes: QRTypeOption[] = [
  {
    id: 'url',
    name: 'Link',
    icon: Link,
    placeholder: 'https://your-wedding-website.com',
    description: 'Website, RSVP form, or any URL',
  },
  {
    id: 'phone',
    name: 'Phone',
    icon: Phone,
    placeholder: '+1 (555) 123-4567',
    description: 'Phone number for calls',
  },
  {
    id: 'email',
    name: 'Email',
    icon: Mail,
    placeholder: 'couple@wedding.com',
    description: 'Email address with optional subject',
  },
  {
    id: 'wifi',
    name: 'WiFi',
    icon: Wifi,
    placeholder: 'Network name',
    description: 'Share WiFi with guests',
  },
  {
    id: 'text',
    name: 'Text',
    icon: FileText,
    placeholder: 'Any message or information...',
    description: 'Plain text message',
  },
];

interface QRTypeSelectorProps {
  selectedType: QRType;
  onTypeSelect: (type: QRType) => void;
}

export function QRTypeSelector({ selectedType, onTypeSelect }: QRTypeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground mb-3">
        QR Code Type
      </label>
      <div className="grid grid-cols-5 gap-2">
        {qrTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => onTypeSelect(type.id)}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{type.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
