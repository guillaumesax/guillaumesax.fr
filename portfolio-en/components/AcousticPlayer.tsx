/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  Headphones,
  Music2,
  Radio,
  Sparkles,
  Waves,
} from "lucide-react";

type Playlist = {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  mood: string;
  icon: typeof Music2;
};

const PLAYLISTS: Playlist[] = [
  {
    id: "jazz",
    title: "Jazz Chill Lounge",
    shortTitle: "Jazz",
    subtitle: "Elegant & mellow",
    description:
      "A mellow, refined selection to welcome your guests and set the tone for your drinks reception.",
    mood: "Drinks reception · Dinner · Sunset",
    icon: Music2,
  },
  {
    id: "pop",
    title: "Pop",
    shortTitle: "Pop",
    subtitle: "Familiar & feel-good",
    description:
      "Much-loved songs reimagined on saxophone to bring every generation together.",
    mood: "Drinks reception · Entrance · Special moments",
    icon: Sparkles,
  },
  {
    id: "house",
    title: "House",
    shortTitle: "House",
    subtitle: "Uplifting & energetic",
    description:
      "Uplifting rhythms to build the energy and move naturally into your evening party.",
    mood: "Sunset · DJ set · Dancefloor",
    icon: Waves,
  },
];

export default function AcousticPlayer() {
  const [activePlaylistId, setActivePlaylistId] = useState(PLAYLISTS[0].id);

  const activePlaylist =
    PLAYLISTS.find((playlist) => playlist.id === activePlaylistId) ?? PLAYLISTS[0];
  const ActiveIcon = activePlaylist.icon;

  const selectPlaylist = (playlist: Playlist) => {
    setActivePlaylistId(playlist.id);
  };

  return (
    <div
      id="acoustic-player-root"
      className="relative overflow-hidden border border-white/10 bg-[#161513] p-5 shadow-2xl md:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold-500/5 blur-3xl" />

      <div className="relative z-10 mb-7 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Music Selection
            </span>
          </div>
          <h3 className="font-serif text-2xl font-light text-white md:text-3xl">
            Find your musical atmosphere
          </h3>
        </div>

        <div className="flex items-center gap-2 text-white/45">
          <Headphones className="h-4 w-4 text-gold-400/70" />
          <p className="font-serif text-sm font-light italic">
            Three moods, one live signature
          </p>
        </div>
      </div>

      <div className="relative z-10 mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {PLAYLISTS.map((playlist, index) => {
          const Icon = playlist.icon;
          const isActive = playlist.id === activePlaylist.id;
          return (
            <button
              key={playlist.id}
              type="button"
              onClick={() => selectPlaylist(playlist)}
              className={`group flex items-center gap-4 border p-4 text-left transition-all duration-300 ${
                isActive
                  ? "border-gold-400/60 bg-gold-400/10 shadow-lg"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
              }`}
              aria-pressed={isActive}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors ${
                  isActive
                    ? "border-gold-400/40 bg-gold-400/10 text-gold-300"
                    : "border-white/10 text-white/40 group-hover:text-white/70"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-gold-400/80">
                    0{index + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </span>
                <span className="block font-serif text-lg text-white">
                  {playlist.shortTitle}
                </span>
                <span className="block truncate text-[10px] font-light text-white/40">
                  {playlist.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 border border-gold-400/25 bg-gold-400/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-gold-300">
              <ActiveIcon className="h-3.5 w-3.5" />
              Selected atmosphere
            </span>
            <div>
              <h4 className="font-serif text-3xl font-light text-white">
                {activePlaylist.title}
              </h4>
              <p className="mt-1 font-serif text-sm italic text-gold-300/70">
                {activePlaylist.subtitle}
              </p>
            </div>
            <p className="text-sm font-light leading-relaxed text-white/60">
              {activePlaylist.description}
            </p>
          </div>

          <div className="border-y border-white/10 py-4">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
              Perfect for
            </p>
            <p className="text-xs font-light text-white/65">
              {activePlaylist.mood}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <p className="font-serif text-sm font-light italic leading-relaxed text-gold-200/75">
              Each atmosphere is a starting point. Your final repertoire will be tailored to your tastes.
            </p>
          </div>
        </div>

        <div className="w-full max-w-xl lg:col-span-7 lg:justify-self-end">
          <div className="relative border border-gold-400/25 bg-[#100F0D] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-3">
            <div className="pointer-events-none absolute -left-px -top-px h-10 w-10 border-l border-t border-gold-300/70" />
            <div className="pointer-events-none absolute -bottom-px -right-px h-10 w-10 border-b border-r border-gold-300/70" />

            <div className="relative h-[210px] w-full overflow-hidden bg-black sm:h-[245px]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_center,rgba(168,133,72,0.12),transparent_55%)] px-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center border border-gold-400/30 bg-gold-400/5 text-gold-300">
                  <Radio className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-xl font-light text-white sm:text-2xl">
                    Playlist coming soon
                  </p>
                  <p className="mx-auto mt-1.5 max-w-sm text-xs font-light leading-relaxed text-white/45">
                    A curated YouTube playlist will be available here soon.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 sm:px-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center border border-gold-400/30 text-gold-300">
                  <Radio className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                    Selection {activePlaylist.shortTitle}
                  </p>
                  <p className="text-xs text-white/70">
                    Link coming soon
                  </p>
                </div>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-gold-400/70 sm:block">
                Coming soon
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
