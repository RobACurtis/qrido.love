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
    { icon: Heart, label: 'Wedding website', color: 'text-rose-500' },
    { icon: Gift, label: 'Gift registry', color: 'text-purple-500' },
    { icon: Camera, label: 'Photo sharing', color: 'text-blue-500' },
    { icon: Music, label: 'Wedding playlist', color: 'text-green-500' },
    { icon: Church, label: 'Venue directions', color: 'text-orange-500' },
    { icon: Crown, label: 'RSVP form', color: 'text-pink-500' },
    { icon: Star, label: 'Thank you message', color: 'text-yellow-500' },
    { icon: Sun, label: 'Contact info', color: 'text-teal-500' }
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
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-accent/30">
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