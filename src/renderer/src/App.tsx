import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import { useDevices } from "./hooks/useDevices";
import { useDeviceProfile } from "./hooks/useDeviceProfile";
import { useFolderDrop } from "./hooks/useFolderDrop";
import { useLibrary } from "./hooks/useLibrary";
import { useSpotifyAuth } from "./hooks/useSpotifyAuth";
import { useSpotifyMatch } from "./hooks/useSpotifyMatch";
import { useSupportLine } from "./hooks/useSupportLine";
import { useSync } from "./hooks/useSync";
import { useUpdater } from "./hooks/useUpdater";
import { BrandMark } from "./components/BrandMark";
import { LibraryDropOverlay } from "./components/LibraryDropOverlay";
import { LibrarySection } from "./components/LibrarySection";
import { SpotifyMatchDialog } from "./components/SpotifyMatchDialog";
import { SyncDialog } from "./components/SyncDialog";
import { UpdateBanner } from "./components/UpdateBanner";
import type { Device } from "../../shared/devices";
import type { Library } from "../../shared/library";
import { PROFILES } from "../../shared/profiles";

const FLASH_DURATION_MS = 4000;

export function App(): JSX.Element {
  const { devices, loading, error } = useDevices();
  const lib = useLibrary();
  const sync = useSync();
  const supportLine = useSupportLine();
  const updater = useUpdater();
  const spotifyAuth = useSpotifyAuth();
  const spotifyMatch = useSpotifyMatch();
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showFlash = useCallback((message: string): void => {
    setFlash(message);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), FLASH_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, []);

  const onFolderDrop = useCallback(
    (path: string) => {
      void lib.add(path).then((added) => {
        if (added) showFlash("Library updated.");
      });
    },
    [lib, showFlash],
  );

  const { isDragOver } = useFolderDrop({ onFolder: onFolderDrop, onReject: showFlash });

  return (
    <main className="app">
      <header className="app__header">
        <div className="app__brand">
          <BrandMark size={28} />
          <span className="app__brand-text">TrackPort</span>
        </div>
        <div className="app__version">v{window.api.appVersion}</div>
      </header>

      <section className="app__hero">
        <h1 className="app__title">
          Your music. Your device.
          <br />
          <span className="app__title--accent">Three taps.</span>
        </h1>
        <p className="app__subtitle">
          Get your library onto swim headphones, USB MP3 players, and other offline devices —
          without the 90s file-management ritual.
        </p>
      </section>

      <section className="app__board">
        <LibrarySection
          library={lib.library}
          loading={lib.loading}
          busy={lib.busy}
          onAdd={lib.add}
          onRescan={lib.rescan}
          onRemove={lib.remove}
          onMatchSpotify={spotifyMatch.open}
        />

        <div className="app__devices" aria-live="polite">
          {error ? (
            <div className="app__device-status app__device-status--error">
              Couldn’t read connected devices: {error}
            </div>
          ) : loading ? (
            <div className="app__device-status">Looking for connected devices…</div>
          ) : devices.length === 0 ? (
            <div className="app__device-status">
              <span className="app__pulse" aria-hidden="true" />
              Plug in a device to begin
            </div>
          ) : (
            <ul className="app__device-list">
              {devices.map((device) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  library={lib.library}
                  disabled={sync.isBusy}
                  onSync={(profileId, initialFolder) =>
                    sync.start(device, profileId, initialFolder)
                  }
                />
              ))}
            </ul>
          )}
        </div>
      </section>

      <SyncDialog
        state={sync.state}
        onConfirm={sync.confirm}
        onCancel={sync.cancel}
        onClose={sync.close}
        onApplyFit={sync.applyFit}
        onSetWipeDevice={sync.setWipeDevice}
        supportLineDismissed={supportLine.dismissed}
        onDismissSupportLine={supportLine.dismiss}
      />

      <SpotifyMatchDialog
        state={spotifyMatch.state}
        authState={spotifyAuth.state}
        onClose={spotifyMatch.close}
        onSetMode={spotifyMatch.setMode}
        onSetRef={spotifyMatch.setRef}
        onSetText={spotifyMatch.setText}
        onMatch={spotifyMatch.match}
        onConnect={() => void spotifyAuth.connect()}
        onDisconnect={() => void spotifyAuth.disconnect()}
      />

      <UpdateBanner
        state={updater.state}
        onDownload={updater.download}
        onInstall={updater.install}
      />

      <LibraryDropOverlay visible={isDragOver} willReplace={lib.library !== null} />

      {flash && (
        <div className="app__flash" role="status" aria-live="polite">
          {flash}
        </div>
      )}
    </main>
  );
}

function DeviceCard({
  device,
  library,
  disabled,
  onSync,
}: {
  device: Device;
  library: Library | null;
  disabled: boolean;
  onSync: (profileId: string, initialFolder?: string) => void;
}): JSX.Element {
  const { profileId, setProfileId } = useDeviceProfile(device.id, device.label);

  return (
    <li className="app__device-card">
      <div className="app__device-info">
        <div className="app__device-label">{device.label}</div>
        <div className="app__device-meta">
          {formatBytes(device.sizeBytes)} <span className="app__device-meta-sep">·</span>{" "}
          <button
            type="button"
            className="app__device-mount"
            title={`Open ${device.mountPath} in file manager`}
            onClick={() => {
              void window.api.files.openInFileManager(device.mountPath);
            }}
          >
            {device.mountPath}
          </button>
        </div>
        <label className="app__device-profile">
          <span className="app__device-profile-label">Profile</span>
          <select
            className="app__device-profile-select"
            value={profileId}
            onChange={(e) => setProfileId(e.target.value)}
            disabled={disabled}
          >
            {PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="app__device-actions">
        {library && (
          <button
            className="app__btn app__btn--primary"
            type="button"
            onClick={() => onSync(profileId, library.root)}
            disabled={disabled}
          >
            Sync library
          </button>
        )}
        <button
          className={`app__btn ${library ? "app__btn--ghost" : "app__btn--primary"}`}
          type="button"
          onClick={() => onSync(profileId)}
          disabled={disabled}
        >
          {library ? "Sync folder…" : "Sync to this device"}
        </button>
      </div>
    </li>
  );
}

function formatBytes(bytes: number): string {
  if (!bytes) return "Unknown size";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(n >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}
