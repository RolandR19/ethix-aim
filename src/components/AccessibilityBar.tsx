import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Eye, Palette, RotateCcw, SlidersHorizontal, Type, X } from 'lucide-react';

export type SiteThemeId = 'expedition' | 'cream' | 'ocean' | 'forest';
export type TextScaleId = 'normal' | 'large';

export interface AccessibilitySettings {
  theme: SiteThemeId;
  dyslexiaMode: boolean;
  textScale: TextScaleId;
}

interface AccessibilityBarProps {
  lang: 'en' | 'fr';
  settings: AccessibilitySettings;
  onChange: (next: AccessibilitySettings) => void;
}

export const SITE_THEMES: {
  id: SiteThemeId;
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
  swatchBg: string;
  swatchAccent: string;
}[] = [
  {
    id: 'expedition',
    labelFr: 'Expédition',
    labelEn: 'Expedition',
    descFr: 'Obsidienne & Or',
    descEn: 'Obsidian & Gold',
    swatchBg: '#0E100F',
    swatchAccent: '#F5B700'
  },
  {
    id: 'cream',
    labelFr: 'Papier Crème',
    labelEn: 'Warm Cream',
    descFr: 'Doux dyslexie',
    descEn: 'Low-glare paper',
    swatchBg: '#F5EFE6',
    swatchAccent: '#9A4D12'
  },
  {
    id: 'ocean',
    labelFr: 'Ardoise Océan',
    labelEn: 'Ocean Slate',
    descFr: 'Bleu calme',
    descEn: 'Calm navy',
    swatchBg: '#0F1722',
    swatchAccent: '#E8C468'
  },
  {
    id: 'forest',
    labelFr: 'Forêt',
    labelEn: 'Forest',
    descFr: 'Vert apaisant',
    descEn: 'Deep pine',
    swatchBg: '#0E1713',
    swatchAccent: '#E5B84B'
  }
];

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  lang,
  settings,
  onChange
}) => {
  const isFr = lang === 'fr';
  const [open, setOpen] = useState(false);

  const handleReset = () => {
    onChange({
      theme: 'expedition',
      dyslexiaMode: false,
      textScale: 'normal'
    });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={isFr ? 'Confort de lecture et couleurs du site' : 'Reading comfort and site colors'}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-[350px] bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-2xl p-5"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-[var(--accent)]" />
                <h2 className="text-sm font-bold text-[var(--text-strong)]">
                  {isFr ? 'Confort & Couleurs du site' : 'Reading & Color Controls'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isFr ? 'Fermer le panneau' : 'Close panel'}
                className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-strong)] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

          {/* 1. Dyslexia-Friendly Typography Toggle */}
          <div className="pb-4 mb-4 border-b border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] inline-flex items-center gap-1.5">
                <Type size={13} className="text-[var(--accent)]" />
                {isFr ? 'Écriture Dyslexique' : 'Dyslexia-Friendly Font'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.dyslexiaMode}
                onClick={() =>
                  onChange({ ...settings, dyslexiaMode: !settings.dyslexiaMode })
                }
                className={`px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  settings.dyslexiaMode
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                {settings.dyslexiaMode
                  ? isFr
                    ? 'Activée'
                    : 'On'
                  : isFr
                    ? 'Activer'
                    : 'Enable'}
              </button>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {isFr
                ? 'Active la police Atkinson Hyperlegible / Lexend sur tout le site, sans italique et avec espacements aérés.'
                : 'Switches the entire site to Atkinson Hyperlegible / Lexend with generous spacing and no slanted italics.'}
            </p>
          </div>

          {/* 2. Text Scale */}
          <div className="pb-4 mb-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              {isFr ? 'Taille du texte' : 'Text Size'}
            </span>
            <div className="flex items-center gap-1.5">
              {(['normal', 'large'] as TextScaleId[]).map((scale) => {
                const active = settings.textScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => onChange({ ...settings, textScale: scale })}
                    className={`px-3 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {scale === 'normal'
                      ? isFr
                        ? 'Normal'
                        : 'Normal'
                      : isFr
                        ? 'Grand (A+)'
                        : 'Large (A+)'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Site-Wide Color Theme Selector */}
          <div className="mb-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5 inline-flex items-center gap-1.5">
              <Palette size={13} className="text-[var(--accent)]" />
              {isFr ? 'Couleurs du site' : 'Site Color Theme'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SITE_THEMES.map((theme) => {
                const active = settings.theme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onChange({ ...settings, theme: theme.id })}
                    className={`p-2.5 text-left border transition-colors cursor-pointer flex items-center gap-2.5 ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className="w-6 h-6 shrink-0 border border-white/20 flex items-center justify-center"
                      style={{ backgroundColor: theme.swatchBg }}
                      aria-hidden="true"
                    >
                      <span
                        className="w-2.5 h-2.5"
                        style={{ backgroundColor: theme.swatchAccent }}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[var(--text-strong)] truncate">
                        {isFr ? theme.labelFr : theme.labelEn}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] truncate">
                        {isFr ? theme.descFr : theme.descEn}
                      </p>
                    </div>
                    {active && <Check size={13} className="text-[var(--accent)] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

            <button
              type="button"
              onClick={handleReset}
              className="w-full py-2.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-strong)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={12} />
              {isFr ? 'Réinitialiser par défaut' : 'Reset to Default'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-elevated)] text-[var(--text-strong)] border border-[var(--accent)] shadow-lg hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors text-xs font-mono font-semibold cursor-pointer whitespace-nowrap"
      >
        <SlidersHorizontal size={14} />
        <span>
          {isFr ? 'Dyslexie & Couleurs' : 'Dyslexia & Colors'}
        </span>
        {settings.dyslexiaMode && (
          <span className="text-[10px] uppercase opacity-90">· ON</span>
        )}
      </button>
    </div>
  );
};
