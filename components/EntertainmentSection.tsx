"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaYoutube } from "react-icons/fa";

type YouTubePlayer = {
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
  pauseVideo: () => void;
  playVideo: () => void;
};

type YouTubePlayerEvent = {
  data: number;
  target: YouTubePlayer;
};

type YouTubeIframeApi = {
  PlayerState: { PLAYING: number };
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width: string;
      height: string;
      host: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: YouTubePlayerEvent) => void;
        onStateChange: (event: YouTubePlayerEvent) => void;
        onError: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeIframeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeIframeApi> | null = null;

function loadYouTubeIframeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise<YouTubeIframeApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    const previousCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube's iframe API loaded without a player."));
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("Failed to load YouTube's iframe API."));
      document.head.append(script);
    }
  });

  return youtubeApiPromise;
}

const TECH_REELS = [
  {
    id: "qqhIp0OaZWI",
    title: "NVIDIA RTX Spark: Good and Bad Things",
    creator: "Linus Tech Tips",
    category: "NVIDIA · AI hardware",
  },
  {
    id: "_p331WEfEIs",
    title: "Fastest GPU on the Planet",
    creator: "Linus Tech Tips",
    category: "Graphics · GPUs",
  },
  {
    id: "8KrRpYH5Wg8",
    title: "Display Ports Explained",
    creator: "Linus Tech Tips",
    category: "PC hardware · Ports",
  },
  {
    id: "DsvAYzKOfBU",
    title: "How to Download Apps on Linux",
    creator: "Linus Tech Tips",
    category: "Linux · How-to",
  },
  {
    id: "-022Lx7u4sw",
    title: "How to Switch to Linux",
    creator: "Linus Tech Tips",
    category: "Linux · Getting started",
  },
  {
    id: "uND_8Fsy4uo",
    title: "Craziest Sleeper PC at Whale LAN",
    creator: "Linus Tech Tips",
    category: "PC builds",
  },
  {
    id: "4Q296SM0yss",
    title: "The Most Rugged Laptop!",
    creator: "Linus Tech Tips",
    category: "Laptops · Durability",
  },
  {
    id: "CzMkJSoHn1U",
    title: "Heavy Duty Drones",
    creator: "Linus Tech Tips",
    category: "Drones · Hardware",
  },
  {
    id: "iZOF3Ys1PsU",
    title: "Starforge PCs Are Cool But...",
    creator: "Linus Tech Tips",
    category: "PC builds",
  },
  {
    id: "pZWJE5-M0T4",
    title: "Every Samsung Fold in 60 Seconds",
    creator: "Linus Tech Tips",
    category: "Mobile tech",
  },
  {
    id: "1OnMQNXozE8",
    title: "How to Start 3D Printing",
    creator: "Linus Tech Tips",
    category: "3D printing",
  },
  {
    id: "rBmcemHrqB4",
    title: "USB Colors Actually Matter!",
    creator: "Linus Tech Tips",
    category: "USB · Hardware",
  },
  {
    id: "n5wuk8Uci_4",
    title: "This Mouse is WEIRD",
    creator: "Linus Tech Tips",
    category: "Peripherals",
  },
  {
    id: "zH9bqwNShiM",
    title: "What's the Worst Tech Linus Still Uses?",
    creator: "Linus Tech Tips",
    category: "Tech tips",
  },
];

function YouTubeReel({
  reel,
  root,
  onPlayerReady,
  onPlaybackStart,
  onPlayerDisposed,
}: {
  reel: (typeof TECH_REELS)[number];
  root: HTMLDivElement | null;
  onPlayerReady: (id: string, player: YouTubePlayer) => void;
  onPlaybackStart: () => void;
  onPlayerDisposed: (id: string, player: YouTubePlayer) => void;
}) {
  const reelElementRef = useRef<HTMLElement>(null);
  const playerElementRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const reelElement = reelElementRef.current;
    if (!root || !reelElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { root, rootMargin: "100% 0px" },
    );

    observer.observe(reelElement);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    if (!shouldLoad) return;

    let player: YouTubePlayer | undefined;
    let disposed = false;

    loadYouTubeIframeApi()
      .then((youtube) => {
        const element = playerElementRef.current;
        if (disposed || !element) return;

        player = new youtube.Player(element, {
          videoId: reel.id,
          width: "100%",
          height: "100%",
          host: "https://www.youtube-nocookie.com",
          playerVars: {
            autoplay: 0,
            controls: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target }) => {
              if (disposed) {
                target.destroy();
                return;
              }
              const iframe = target.getIframe();
              iframe.className = "reel-video";
              iframe.title = `${reel.title} — ${reel.creator}`;
              iframe.loading = "lazy";
              iframe.referrerPolicy = "strict-origin-when-cross-origin";
              iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
              iframe.allowFullscreen = true;
              iframe.style.border = "0";
              onPlayerReady(reel.id, target);
            },
            onStateChange: ({ data }) => {
              if (data === youtube.PlayerState.PLAYING) onPlaybackStart();
            },
            onError: ({ data }) => {
              console.error(`YouTube reel ${reel.id} failed with player error ${data}.`);
            },
          },
        });
      })
      .catch((error: unknown) => {
        console.error(`Unable to load YouTube reel ${reel.id}.`, error);
      });

    return () => {
      disposed = true;
      if (player) {
        player.destroy();
        onPlayerDisposed(reel.id, player);
      }
    };
  }, [onPlaybackStart, onPlayerDisposed, onPlayerReady, reel.id, shouldLoad]);

  return (
    <article ref={reelElementRef} className="reel-item" data-reel-id={reel.id}>
      <div
        ref={playerElementRef}
        className="reel-video"
        aria-label={`${reel.title} — ${reel.creator}`}
      />
      <div className="reel-overlay">
        <div className="reel-info">
          <span className="reel-category">{reel.category}</span>
          <h3>{reel.title}</h3>
          <p>Video by {reel.creator}</p>
        </div>
      </div>
    </article>
  );
}

export default function EntertainmentSection() {
  const [reelsContainer, setReelsContainer] = useState<HTMLDivElement | null>(null);
  const playersRef = useRef(new Map<string, YouTubePlayer>());
  const hasStartedPlaybackRef = useRef(false);
  const activeReelIdRef = useRef(TECH_REELS[0].id);
  const [activeReelId, setActiveReelId] = useState(TECH_REELS[0].id);

  const handlePlayerReady = useCallback((id: string, player: YouTubePlayer) => {
    playersRef.current.set(id, player);
    if (hasStartedPlaybackRef.current && activeReelIdRef.current === id) {
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }, []);

  const handlePlaybackStart = useCallback(() => {
    hasStartedPlaybackRef.current = true;
  }, []);

  const handlePlayerDisposed = useCallback((id: string, player: YouTubePlayer) => {
    if (playersRef.current.get(id) === player) playersRef.current.delete(id);
  }, []);

  useEffect(() => {
    if (!reelsContainer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = mostVisible?.target.getAttribute("data-reel-id");
        if (id && id !== activeReelIdRef.current) {
          activeReelIdRef.current = id;
          setActiveReelId(id);
        }
      },
      { root: reelsContainer, threshold: 0.6 },
    );

    reelsContainer.querySelectorAll(".reel-item").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [reelsContainer]);

  useEffect(() => {
    if (!hasStartedPlaybackRef.current) return;

    playersRef.current.forEach((player) => player.pauseVideo());
    playersRef.current.get(activeReelId)?.playVideo();
  }, [activeReelId]);

  return (
    <section id="entertainment" className="section-padding">
      <div className="container">
        <div className="section-heading text-center">
          <h2 className="heading-primary">Tech Reels</h2>
          <p className="heading-secondary">
            For watching reels, first subscribe to my YouTube channel. Then
            enjoy this curated tech bundle from Linus Tech Tips while I build
            my own Shorts library.
          </p>
          <a
            className="youtube-channel-link"
            href="https://www.youtube.com/@aicomputerhack?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube aria-hidden="true" />
            Subscribe to my YouTube channel
          </a>
        </div>

        <div className="reels-container-wrapper">
          <div
            ref={setReelsContainer}
            className="reels-container"
            aria-label="Curated technology videos"
          >
            {TECH_REELS.map((reel) => (
              <YouTubeReel
                key={reel.id}
                reel={reel}
                root={reelsContainer}
                onPlayerReady={handlePlayerReady}
                onPlaybackStart={handlePlaybackStart}
                onPlayerDisposed={handlePlayerDisposed}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
