import { headers } from "next/headers";
import { LINKS } from "@/lib/site";
import Downloads from "./Downloads";

export const metadata = {
  title: "download sonder",
  description: "Get Sonder for Windows, Linux and Android.",
};

type Asset = { name: string; browser_download_url: string; size: number };
type Release = { tag_name: string; assets: Asset[] };

async function latest(repo: "desktop" | "mobile"): Promise<Release | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/SonderMusic/${repo}/releases/latest`, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function artifact(release: Release | null, label: string, format: string, fallback: string) {
  const asset = release?.assets.find(({ name }) => name.toLowerCase().endsWith(format));
  return {
    label, format,
    href: asset?.browser_download_url ?? fallback,
    size: asset ? `${(asset.size / 1e6).toFixed(1)} MB` : null,
  };
}

function detectPlatform(agent: string) {
  if (/android/i.test(agent)) return "android";
  if (/windows nt/i.test(agent)) return "windows";
  if (/linux/i.test(agent)) return "linux";
  return null;
}

export default async function DownloadPage() {
  const [desktop, mobile, request] = await Promise.all([latest("desktop"), latest("mobile"), headers()]);
  const platforms = [
    {
      name: "windows", version: desktop?.tag_name,
      packages: [artifact(desktop, "Windows installer · x64", ".exe", LINKS.desktop)],
    },
    {
      name: "linux", version: desktop?.tag_name,
      packages: [
        artifact(desktop, "Debian / Ubuntu · x64", ".deb", LINKS.desktop),
        artifact(desktop, "Fedora / openSUSE · x64", ".rpm", LINKS.desktop),
        artifact(desktop, "Arch Linux · x64", ".pkg.tar.zst", LINKS.desktop),
        { label: "Flatpak", format: ".flatpakref", href: "https://flatpak.dablulite.dev/sonder.flatpakref", size: "" },
      ],
    },
    {
      name: "android", version: mobile?.tag_name,
      packages: [artifact(mobile, "Android app", ".apk", LINKS.android)],
    },
  ];
  const platform = detectPlatform(request.get("user-agent") ?? "");
  platforms.sort((a, b) => Number(b.name === platform) - Number(a.name === platform));
  return <Downloads platforms={platforms} detected={platform} />;
}
