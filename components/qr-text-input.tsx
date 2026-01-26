'use client';

import { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { QRType, qrTypes } from './qr-type-selector';

export interface QRInputData {
  type: QRType;
  url?: string;
  phone?: string;
  email?: string;
  emailSubject?: string;
  emailBody?: string;
  wifiName?: string;
  wifiPassword?: string;
  wifiSecurity?: 'WPA' | 'WEP' | 'nopass';
  text?: string;
}

interface QRTextInputProps {
  type: QRType;
  data: QRInputData;
  onChange: (data: QRInputData) => void;
}

export function QRTextInput({ type, data, onChange }: QRTextInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const typeConfig = qrTypes.find((t) => t.id === type);

  const updateData = (updates: Partial<QRInputData>) => {
    onChange({ ...data, ...updates });
  };

  const inputClassName = "w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors";

  if (type === 'url') {
    return (
      <div className="space-y-3">
        <label htmlFor="qr-url" className="text-sm font-medium text-foreground mb-3">
          Website URL
        </label>
        <input
          id="qr-url"
          type="url"
          value={data.url || ''}
          onChange={(e) => updateData({ url: e.target.value })}
          placeholder={typeConfig?.placeholder}
          className={inputClassName}
        />
        <p className="text-xs text-muted-foreground">{typeConfig?.description}</p>
      </div>
    );
  }

  if (type === 'phone') {
    return (
      <div className="space-y-3">
        <label htmlFor="qr-phone" className="text-sm font-medium text-foreground">
          Phone Number
        </label>
        <input
          id="qr-phone"
          type="tel"
          value={data.phone || ''}
          onChange={(e) => updateData({ phone: e.target.value })}
          placeholder={typeConfig?.placeholder}
          className={inputClassName}
        />
        <p className="text-xs text-muted-foreground">{typeConfig?.description}</p>
      </div>
    );
  }

  if (type === 'email') {
    return (
      <div className="space-y-4">
        <div className="space-y-3">
          <label htmlFor="qr-email" className="text-sm font-medium text-foreground">
            Email Address
          </label>
          <input
            id="qr-email"
            type="email"
            value={data.email || ''}
            onChange={(e) => updateData({ email: e.target.value })}
            placeholder={typeConfig?.placeholder}
            className={inputClassName}
          />
        </div>
        <div className="space-y-3">
          <label htmlFor="qr-email-subject" className="text-sm font-medium text-foreground">
            Subject <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <input
            id="qr-email-subject"
            type="text"
            value={data.emailSubject || ''}
            onChange={(e) => updateData({ emailSubject: e.target.value })}
            placeholder="Wedding RSVP"
            className={inputClassName}
          />
        </div>
        <div className="space-y-3">
          <label htmlFor="qr-email-body" className="text-sm font-medium text-foreground">
            Message <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <textarea
            id="qr-email-body"
            value={data.emailBody || ''}
            onChange={(e) => updateData({ emailBody: e.target.value })}
            placeholder="Hi! I would like to..."
            className={`${inputClassName} resize-none`}
            rows={2}
          />
        </div>
        <p className="text-xs text-muted-foreground">{typeConfig?.description}</p>
      </div>
    );
  }

  if (type === 'wifi') {
    return (
      <div className="space-y-4">
        <div className="space-y-3">
          <label htmlFor="qr-wifi-name" className="text-sm font-medium text-foreground">
            Network Name (SSID)
          </label>
          <input
            id="qr-wifi-name"
            type="text"
            value={data.wifiName || ''}
            onChange={(e) => updateData({ wifiName: e.target.value })}
            placeholder={typeConfig?.placeholder}
            className={inputClassName}
          />
        </div>
        <div className="space-y-3">
          <label htmlFor="qr-wifi-password" className="text-sm font-medium text-foreground">
            Password <span className="text-muted-foreground font-normal">(leave empty if open network)</span>
          </label>
          <div className="relative">
            <input
              id="qr-wifi-password"
              type={showPassword ? 'text' : 'password'}
              value={data.wifiPassword || ''}
              onChange={(e) => updateData({ wifiPassword: e.target.value })}
              placeholder="WiFi password"
              className={`${inputClassName} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <div className="space-y-3">
          <label htmlFor="qr-wifi-security" className="text-sm font-medium text-foreground">
            Security Type
          </label>
          <select
            id="qr-wifi-security"
            value={data.wifiSecurity || 'WPA'}
            onChange={(e) => updateData({ wifiSecurity: e.target.value as 'WPA' | 'WEP' | 'nopass' })}
            className={`${inputClassName} cursor-pointer`}
          >
            <option value="WPA">WPA/WPA2/WPA3</option>
            <option value="WEP">WEP</option>
            <option value="nopass">No Password</option>
          </select>
        </div>
        <p className="text-xs text-muted-foreground">{typeConfig?.description}</p>
      </div>
    );
  }

  // Default: text
  return (
    <div className="space-y-3">
      <label htmlFor="qr-text" className="text-sm font-medium text-foreground">
        Text Message
      </label>
      <textarea
        id="qr-text"
        value={data.text || ''}
        onChange={(e) => updateData({ text: e.target.value })}
        placeholder={typeConfig?.placeholder}
        className={`${inputClassName} resize-none`}
        rows={4}
      />
      <p className="text-xs text-muted-foreground">{typeConfig?.description}</p>
    </div>
  );
}

// Helper function to format QR data based on type
export function formatQRData(data: QRInputData): string {
  switch (data.type) {
    case 'url':
      return data.url || '';

    case 'phone':
      // Clean phone number and format as tel: URI
      const cleanPhone = (data.phone || '').replace(/[^\d+]/g, '');
      return cleanPhone ? `tel:${cleanPhone}` : '';

    case 'email':
      if (!data.email) return '';
      let mailto = `mailto:${data.email}`;
      const params: string[] = [];
      if (data.emailSubject) params.push(`subject=${encodeURIComponent(data.emailSubject)}`);
      if (data.emailBody) params.push(`body=${encodeURIComponent(data.emailBody)}`);
      if (params.length > 0) mailto += `?${params.join('&')}`;
      return mailto;

    case 'wifi':
      if (!data.wifiName) return '';
      const security = data.wifiSecurity || 'WPA';
      const password = data.wifiPassword || '';
      // WiFi QR code format: WIFI:T:<security>;S:<ssid>;P:<password>;;
      return `WIFI:T:${security};S:${escapeWifiString(data.wifiName)};P:${escapeWifiString(password)};;`;

    case 'text':
    default:
      return data.text || '';
  }
}

// Helper to escape special characters in WiFi strings
function escapeWifiString(str: string): string {
  return str.replace(/[\\;,:]/g, (match) => `\\${match}`);
}

// Helper to check if input data is valid
export function isQRDataValid(data: QRInputData): boolean {
  switch (data.type) {
    case 'url':
      return Boolean(data.url?.trim());
    case 'phone':
      return Boolean(data.phone?.trim());
    case 'email':
      return Boolean(data.email?.trim());
    case 'wifi':
      return Boolean(data.wifiName?.trim());
    case 'text':
    default:
      return Boolean(data.text?.trim());
  }
}
