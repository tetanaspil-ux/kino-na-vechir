import {
  buildGroupedWatchLinks,
  type FullLangPack,
  type MediaItem,
  resolveMediaDisplay,
  UI_PACKS,
  type WatchLink,
} from '../data/kinoData';
import { CinematicBanner } from './CinematicBanner';

interface MediaCardProps {
  item: MediaItem;
  pack?: FullLangPack;
}

const LINK_STYLES: Record<WatchLink['variant'], string> = {
  amber:
    'bg-amber-500/15 text-amber-300 border-amber-500/35 hover:bg-amber-500/25',
  emerald:
    'bg-emerald-500/15 text-emerald-300 border-emerald-500/35 hover:bg-emerald-500/25',
  indigo:
    'bg-indigo-500/15 text-indigo-300 border-indigo-500/35 hover:bg-indigo-500/25',
  neutral:
    'bg-[#0e121d] text-slate-300 border-slate-700 hover:border-slate-500 hover:text-white',
};

export function WatchLinksBar({
  title,
  pack = UI_PACKS.uk,
}: {
  title: string;
  pack?: FullLangPack;
}) {
  const groups = buildGroupedWatchLinks(title, pack);

  return (
    <div className="pt-3 border-t border-slate-800/90 space-y-2">
      {groups.map((group) => (
        <div key={group.tone} className="flex flex-col gap-1.5">
          <span
            className={`text-xs font-semibold ${
              group.tone === 'legal' ? 'text-emerald-300' : 'text-amber-300'
            }`}
          >
            {group.groupLabel}
          </span>
          <div className="flex flex-wrap gap-1.5 min-w-0">
            {group.links.map((link) => (
              <a
                key={`${group.tone}-${link.label}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${LINK_STYLES[link.variant]}`}
              >
                <span aria-hidden="true">{link.emoji}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MediaCard({ item, pack = UI_PACKS.uk }: MediaCardProps) {
  const resolved = resolveMediaDisplay(item, pack);
  const shortDesc = resolved.desc
    ? `${resolved.desc.slice(0, 120)}${resolved.desc.length > 120 ? '…' : ''}`
    : '';

  return (
    <article className="soft-panel rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        <CinematicBanner
          title={item.title}
          type={resolved.type}
          genre={resolved.genre}
          year={item.year}
          artwork={item.artwork}
          mediaKind={resolved.kind}
        />
        <div className="px-4 pt-3 pb-3">
          <h3 className="text-base sm:text-[17px] font-bold text-white leading-snug text-balance">
            {item.title}
          </h3>
          {shortDesc && (
            <p className="text-[13px] text-slate-300/90 mt-1.5 line-clamp-2 leading-relaxed">
              {shortDesc}
            </p>
          )}
        </div>
      </div>

      <div className="px-4 pb-4">
        <WatchLinksBar title={item.title} pack={pack} />
      </div>
    </article>
  );
}
