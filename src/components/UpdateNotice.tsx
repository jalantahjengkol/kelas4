import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { APK_ASSET_NAME } from '../config/grade';

interface ReleaseInfo {
  version: string;
  apkUrl: string;
}

function parseSemverParts(versionStr: string): number[] {
  return versionStr
    .replace(/^v/i, '')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
}

function isNewerVersion(remote: string, current: string): boolean {
  const r = parseSemverParts(remote);
  const c = parseSemverParts(current);
  const len = Math.max(r.length, c.length);
  for (let i = 0; i < len; i++) {
    const rv = r[i] ?? 0;
    const cv = c[i] ?? 0;
    if (rv > cv) return true;
    if (rv < cv) return false;
  }
  return false;
}

export function UpdateNotice({
  manualCheckTick,
  onStatusMessage,
}: {
  manualCheckTick: number;
  onStatusMessage?: (msg: string) => void;
}) {
  const currentVersion = import.meta.env.VITE_APP_VERSION || '';
  const [release, setRelease] = useState<ReleaseInfo | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Only auto-check when running a versioned production build, or when user manually clicked Cek Update
    if (!currentVersion && manualCheckTick === 0) return;

    let cancelled = false;
    const checkLatest = async () => {
      try {
        const res = await fetch(
          'https://api.github.com/repos/jalantahjengkol/kelas4/releases/latest',
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          tag_name?: string;
          assets?: { name?: string; browser_download_url?: string }[];
        };
        const latestTag = data.tag_name || '';
        const apkAsset =
          data.assets?.find((a) => a.name === APK_ASSET_NAME) ||
          data.assets?.find((a) => a.name?.endsWith('.apk'));
        if (!latestTag || !apkAsset?.browser_download_url || cancelled) return;

        const baseCompare = currentVersion || 'v1.0.0';
        if (isNewerVersion(latestTag, baseCompare)) {
          setRelease({ version: latestTag, apkUrl: apkAsset.browser_download_url });
          setDismissed(false);
          onStatusMessage?.(`Versi baru ${latestTag} tersedia untuk diunduh.`);
        } else if (manualCheckTick > 0) {
          onStatusMessage?.(`Aplikasi sudah versi terbaru (${currentVersion || latestTag}).`);
        }
      } catch {
        if (manualCheckTick > 0) {
          onStatusMessage?.('Gagal memeriksa update. Pastikan perangkat terhubung internet.');
        }
      }
    };

    checkLatest();
    return () => {
      cancelled = true;
    };
  }, [currentVersion, manualCheckTick, onStatusMessage]);

  if (!release || dismissed) return null;

  return (
    <div className="bg-blue-50 border-b border-blue-200 px-4 sm:px-6 py-2.5">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <p className="text-blue-950 font-medium">
          Pembaruan tersedia: <strong className="font-mono">{release.version}</strong>. Pasang langsung untuk mendapatkan materi dan game terbaru.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={release.apkUrl}
            download={APK_ASSET_NAME}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Unduh Update APK</span>
          </a>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Tutup pemberitahuan pembaruan"
            className="p-1 text-blue-700 hover:text-blue-950 rounded-md"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
