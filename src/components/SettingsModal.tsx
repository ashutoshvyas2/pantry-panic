'use client';

import React, { useState, useEffect } from 'react';
import { X, KeyRound, Check, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';
import { getStoredApiKey, setStoredApiKey } from '../services/spoonacular';
import { soundManager } from '../utils/audio';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeySaved: (key: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onKeySaved,
}) => {
  const [apiKey, setApiKey] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (isOpen) {
      setApiKey(getStoredApiKey());
      setIsSaved(false);
      setTestStatus('idle');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playTick();
    setStoredApiKey(apiKey.trim());
    setIsSaved(true);
    onKeySaved(apiKey.trim());
    setTimeout(() => {
      onClose();
    }, 600);
  };

  const handleTestKey = async () => {
    if (!apiKey.trim()) return;
    setTestStatus('testing');
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=spinach&number=1&apiKey=${apiKey.trim()}`
      );
      if (res.ok) {
        setTestStatus('success');
      } else {
        setTestStatus('error');
      }
    } catch {
      setTestStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-graveyard-900 border border-graveyard-700 rounded-2xl p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-graveyard-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-slime-500/10 text-slime-400 border border-slime-500/30">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              Spoonacular Recipe API
            </h3>
            <p className="text-xs text-slate-400">
              Optional live recipe search engine
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="p-3.5 rounded-xl bg-graveyard-950 border border-graveyard-800 text-xs text-slate-300 space-y-2 mb-5">
          <p className="flex items-center gap-1.5 text-slime-400 font-semibold">
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            <span>100% Works Without an API Key!</span>
          </p>
          <p className="text-slate-400 leading-relaxed">
            PantryPanic includes a built-in offline <strong>Emergency Rescue Cookbook</strong> that works instantly without any API key or internet access.
          </p>
          <p className="text-slate-400 leading-relaxed">
            If you want access to millions of additional live recipes from Spoonacular, paste your free API key below.
          </p>
          <a
            href="https://spoonacular.com/food-api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slime-400 hover:underline pt-1"
          >
            <span>Get a free Spoonacular API key</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Key Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              API Key (Saved locally in your browser)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setTestStatus('idle');
              }}
              placeholder="e.g. 8a9b7c6d5e4f..."
              className="w-full bg-graveyard-950 border border-graveyard-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-slime-500 font-mono"
            />
          </div>

          {/* Test Status feedback */}
          {testStatus === 'success' && (
            <div className="flex items-center gap-1.5 text-xs text-slime-400 bg-slime-950/60 p-2 rounded-lg border border-slime-500/30">
              <Check className="w-3.5 h-3.5" /> Spoonacular API key verified and active!
            </div>
          )}
          {testStatus === 'error' && (
            <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-950/60 p-2 rounded-lg border border-red-500/30">
              <AlertCircle className="w-3.5 h-3.5" /> Invalid API key or quota exceeded.
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleTestKey}
              disabled={!apiKey.trim() || testStatus === 'testing'}
              className="px-3.5 py-2 rounded-xl bg-graveyard-800 hover:bg-graveyard-750 disabled:opacity-40 text-xs text-slate-300 font-medium transition-colors"
            >
              {testStatus === 'testing' ? 'Testing...' : 'Test Key'}
            </button>

            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-slime-500 hover:bg-slime-400 text-graveyard-950 font-bold text-sm transition-all shadow slime-glow"
            >
              {isSaved ? <Check className="w-4 h-4" /> : null}
              <span>{isSaved ? 'Saved!' : 'Save & Close'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
