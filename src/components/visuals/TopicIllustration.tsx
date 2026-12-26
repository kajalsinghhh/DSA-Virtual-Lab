import React from 'react';
import { TopicId } from '../../types/dsa';

interface Props {
  topicId: TopicId;
  className?: string;
}

/**
 * Custom crisp 3D-inspired glowing SVG illustrations for all 10 DSA categories.
 * Matches the dark navy/purple/cyan aesthetic while staying razor-sharp at every DPI.
 */
export const TopicIllustration: React.FC<Props> = ({ topicId, className = 'w-full h-24' }) => {
  switch (topicId) {
    case 'arrays':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="arr1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="arr2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient id="arr3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="70" rx="68" ry="11" fill="rgba(99,102,241,0.22)" />
          {[
            { x: 24, y: 40, label: '1', fill: 'url(#arr1)' },
            { x: 58, y: 34, label: '2', fill: 'url(#arr1)' },
            { x: 92, y: 28, label: '3', fill: 'url(#arr2)' },
            { x: 126, y: 22, label: '4', fill: 'url(#arr3)' },
          ].map((c) => (
            <g key={c.label}>
              <rect x={c.x} y={c.y} width="28" height="28" rx="7" fill={c.fill} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
              <text x={c.x + 14} y={c.y + 19} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'strings':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="strTile" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="72" rx="45" ry="9" fill="rgba(59,130,246,0.28)" />
          <g transform="rotate(-10 90 44)">
            <rect x="52" y="18" width="76" height="48" rx="12" fill="url(#strTile)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" />
            <text x="90" y="51" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Aa
            </text>
          </g>
          <circle cx="42" cy="24" r="3" fill="#93C5FD" />
          <circle cx="138" cy="58" r="3.5" fill="#A78BFA" />
        </svg>
      );

    case 'searching-sorting':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="ssRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="72" rx="48" ry="8" fill="rgba(56,189,248,0.22)" />
          <rect x="34" y="48" width="10" height="18" rx="3" fill="#3B82F6" opacity="0.55" />
          <rect x="49" y="38" width="10" height="28" rx="3" fill="#6366F1" opacity="0.7" />
          <rect x="64" y="28" width="10" height="38" rx="3" fill="#8B5CF6" opacity="0.85" />
          <circle cx="104" cy="36" r="20" fill="rgba(56,189,248,0.16)" stroke="url(#ssRing)" strokeWidth="6" />
          <circle cx="104" cy="36" r="11" fill="rgba(255,255,255,0.08)" />
          <line x1="119" y1="51" x2="136" y2="66" stroke="#60A5FA" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'linked-lists':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="llNode" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="llMid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="70" rx="64" ry="9" fill="rgba(245,158,11,0.18)" />
          <line x1="56" y1="45" x2="76" y2="45" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="75,40 84,45 75,50" fill="#FBBF24" />
          <line x1="108" y1="45" x2="128" y2="45" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="127,40 136,45 127,50" fill="#38BDF8" />
          <rect x="26" y="31" width="30" height="28" rx="8" fill="url(#llNode)" stroke="rgba(255,255,255,0.4)" />
          <rect x="78" y="31" width="30" height="28" rx="8" fill="url(#llMid)" stroke="rgba(255,255,255,0.4)" />
          <rect x="130" y="31" width="26" height="28" rx="8" fill="url(#llNode)" stroke="rgba(255,255,255,0.4)" />
          <circle cx="41" cy="45" r="5" fill="white" opacity="0.9" />
          <circle cx="93" cy="45" r="5" fill="white" opacity="0.9" />
          <circle cx="143" cy="45" r="5" fill="white" opacity="0.9" />
        </svg>
      );

    case 'stacks-queues':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="sqTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
            <linearGradient id="sqMid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="sqBot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="72" rx="50" ry="8" fill="rgba(244,63,94,0.22)" />
          <rect x="48" y="48" width="38" height="20" rx="6" fill="url(#sqBot)" stroke="rgba(255,255,255,0.35)" />
          <rect x="94" y="48" width="38" height="20" rx="6" fill="url(#sqTop)" stroke="rgba(255,255,255,0.35)" />
          <rect x="71" y="24" width="38" height="20" rx="6" fill="url(#sqMid)" stroke="rgba(255,255,255,0.45)" />
          <path d="M90 8v11m0 0-5-5m5 5 5-5" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'recursion':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <ellipse cx="90" cy="72" rx="52" ry="8" fill="rgba(56,189,248,0.2)" />
          <line x1="90" y1="22" x2="58" y2="48" stroke="#60A5FA" strokeWidth="2.5" />
          <line x1="90" y1="22" x2="122" y2="48" stroke="#60A5FA" strokeWidth="2.5" />
          <line x1="58" y1="48" x2="40" y2="66" stroke="#818CF8" strokeWidth="2" />
          <line x1="58" y1="48" x2="76" y2="66" stroke="#818CF8" strokeWidth="2" />
          <line x1="122" y1="48" x2="104" y2="66" stroke="#818CF8" strokeWidth="2" />
          <line x1="122" y1="48" x2="140" y2="66" stroke="#818CF8" strokeWidth="2" />
          <circle cx="90" cy="22" r="10" fill="#38BDF8" stroke="#fff" strokeWidth="1.2" />
          <circle cx="58" cy="48" r="8" fill="#6366F1" stroke="#fff" strokeWidth="1" />
          <circle cx="122" cy="48" r="8" fill="#6366F1" stroke="#fff" strokeWidth="1" />
          {[40, 76, 104, 140].map((cx) => (
            <circle key={cx} cx={cx} cy="66" r="5.5" fill="#A78BFA" />
          ))}
        </svg>
      );

    case 'trees':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <ellipse cx="90" cy="73" rx="52" ry="8" fill="rgba(16,185,129,0.22)" />
          <line x1="90" y1="20" x2="54" y2="46" stroke="#34D399" strokeWidth="2.5" />
          <line x1="90" y1="20" x2="126" y2="46" stroke="#34D399" strokeWidth="2.5" />
          <line x1="54" y1="46" x2="36" y2="67" stroke="#10B981" strokeWidth="2" />
          <line x1="54" y1="46" x2="72" y2="67" stroke="#10B981" strokeWidth="2" />
          <line x1="126" y1="46" x2="108" y2="67" stroke="#10B981" strokeWidth="2" />
          <line x1="126" y1="46" x2="144" y2="67" stroke="#10B981" strokeWidth="2" />
          <circle cx="90" cy="20" r="10" fill="#10B981" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" />
          <circle cx="54" cy="46" r="8" fill="#34D399" />
          <circle cx="126" cy="46" r="8" fill="#06B6D4" />
          {[36, 72, 108, 144].map((cx) => (
            <circle key={cx} cx={cx} cy="67" r="6" fill="#6EE7B7" />
          ))}
        </svg>
      );

    case 'graphs':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <ellipse cx="90" cy="72" rx="58" ry="8" fill="rgba(6,182,212,0.22)" />
          <path d="M44 48 L78 22 L126 28 L142 56 L92 62 Z M78 22 L92 62 M44 48 L126 28" stroke="#38BDF8" strokeWidth="2" opacity="0.8" />
          {[
            { x: 44, y: 48, c: '#38BDF8' },
            { x: 78, y: 22, c: '#818CF8' },
            { x: 126, y: 28, c: '#06B6D4' },
            { x: 142, y: 56, c: '#6366F1' },
            { x: 92, y: 62, c: '#22D3EE' },
          ].map((n, idx) => (
            <circle key={idx} cx={n.x} cy={n.y} r="7.5" fill={n.c} stroke="#fff" strokeWidth="1.2" />
          ))}
        </svg>
      );

    case 'dynamic-programming':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="dpCell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E879F9" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="72" rx="58" ry="8" fill="rgba(168,85,247,0.24)" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const hot = r + c >= 3;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={42 + c * 25}
                  y={16 + r * 18}
                  width="20"
                  height="14"
                  rx="4"
                  fill={hot ? 'url(#dpCell)' : 'rgba(139,92,246,0.25)'}
                  stroke={hot ? 'rgba(255,255,255,0.45)' : 'rgba(167,139,250,0.35)'}
                />
              );
            })
          )}
        </svg>
      );

    case 'hashing':
      return (
        <svg viewBox="0 0 180 90" className={className} fill="none">
          <defs>
            <linearGradient id="hashCyl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="72" rx="58" ry="8" fill="rgba(99,102,241,0.24)" />
          {[42, 78, 114].map((x, idx) => (
            <g key={x}>
              <rect x={x} y={28} width="24" height="36" rx="6" fill="url(#hashCyl)" stroke="rgba(255,255,255,0.4)" />
              <ellipse cx={x + 12} cy="28" rx="12" ry="5" fill="#93C5FD" opacity="0.8" />
              <text x={x + 12} y="51" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
                #{idx}
              </text>
            </g>
          ))}
        </svg>
      );
  }
};
