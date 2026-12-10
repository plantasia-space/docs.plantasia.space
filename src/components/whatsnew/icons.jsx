import React from 'react';
import {
  AudioWaveform,
  CirclePlay,
  Coins,
  MessagesSquare,
  Monitor,
  Piano,
  Users,
} from 'lucide-react';

// One icon per What's new entry, keyed by the entry's `slug`. A new entry gets its icon here.
const ICONS = {
  'collections-comments-and-reactions': MessagesSquare,
  'worlds-and-clips-play-in-the-feed': CirclePlay,
  'a-new-sound-engine-and-open-source': AudioWaveform,
  'play-with-someone-else': Users,
  'instruments-effects-and-your-own-files': Piano,
  'one-kind-of-ai-credit': Coins,
  'desktop-app': Monitor,
};

// The icon for a What's new permalink (EN or ES), or null for anything else (blog posts).
export function whatsNewIcon(permalink, size = '1em') {
  const match = String(permalink).match(/^(?:\/es)?\/whats-new\/([^/]+)\/?$/);
  const Icon = match && ICONS[match[1]];
  return Icon ? <Icon className="wn-icon" size={size} aria-hidden="true" /> : null;
}

// The title with its icon in front, or the plain title when the entry has none.
export function withWhatsNewIcon(permalink, title, size) {
  const icon = whatsNewIcon(permalink, size);
  return icon ? (
    <span className="wn-titled">
      {icon}
      <span>{title}</span>
    </span>
  ) : (
    title
  );
}
