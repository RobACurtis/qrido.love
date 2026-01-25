'use client';

import { 
  Heart, 
  Star,
  Crown,
  Sun,
  Church,
  Gift,
  Music,
  Camera
} from 'lucide-react';

export function QRIdeas() {
  const ideas = [
    { icon: Heart, label: 'Wedding website', color: 'text-muted-foreground' },
    { icon: Gift, label: 'Gift registry', color: 'text-muted-foreground' },
    { icon: Camera, label: 'Photo sharing', color: 'text-muted-foreground' },
    { icon: Music, label: 'Wedding playlist', color: 'text-muted-foreground' },
    { icon: Church, label: 'Venue directions', color: 'text-muted-foreground' },
    { icon: Crown, label: 'RSVP form', color: 'text-muted-foreground' },
    { icon: Star, label: 'Thank you message', color: 'text-muted-foreground' },
    { icon: Sun, label: 'Contact info', color: 'text-muted-foreground' }
  ];

  return (
    <div className="mt-16">
      <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
        <h3 className="font-serif text-2xl font-medium text-foreground mb-6 text-center">
          Ideas for your wedding QR codes
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ideas.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <IconComponent className={`w-5 h-5 ${item.color}`} />
                <span className="text-sm text-foreground font-medium">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}