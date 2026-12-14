import { useEffect, useRef, useState } from "react";
import { FARM_VIDEO_CONFIG } from "../config/mediaConfig";

function isEmbedUrl(url) {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url);
}

export default function VideoSection({ videoSrc = FARM_VIDEO_CONFIG.src }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showUnconfiguredNotice, setShowUnconfiguredNotice] = useState(false);
  const videoRef = useRef(null);

  const trimmedSrc = (videoSrc || "").trim();
  const hasVideo = trimmedSrc.length > 0;

  useEffect(() => {
    if (!isPlaying || !hasVideo || isEmbedUrl(trimmedSrc)) return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, [isPlaying, hasVideo, trimmedSrc]);

  const handlePlayClick = () => {
    if (hasVideo) {
      setIsPlaying(true);
      setShowUnconfiguredNotice(false);
    } else {
      setShowUnconfiguredNotice((prev) => !prev);
    }
  };

  return (
    <section id="farm-story" className="section video-section" aria-labelledby="video-heading">
      <div className="container">
        <div className="section-header centered">
          <p className="eyebrow">Our Harvest Story</p>
          <h2 id="video-heading">{FARM_VIDEO_CONFIG.title}</h2>
          <p className="section-subtitle">{FARM_VIDEO_CONFIG.description}</p>
        </div>

        <div className="video-frame-wrap">
          <div className="video-aspect-box">
            {isPlaying && hasVideo ? (
              isEmbedUrl(trimmedSrc) ? (
                <iframe
                  src={trimmedSrc}
                  title={FARM_VIDEO_CONFIG.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  ref={videoRef}
                  src={trimmedSrc}
                  poster={FARM_VIDEO_CONFIG.poster}
                  controls
                  autoPlay
                  muted
                  playsInline
                >
                  Your browser does not support HTML5 video playback.
                </video>
              )
            ) : (
              <div className="video-poster-state">
                <img
                  src={FARM_VIDEO_CONFIG.poster}
                  alt="Green organic farm fields representing Thendral Organics partner farms"
                  width="1200"
                  height="675"
                  loading="lazy"
                />
                <div className="video-poster-scrim" aria-hidden="true" />
                <button
                  type="button"
                  className="video-play-btn"
                  aria-label="Play farm video"
                  onClick={handlePlayClick}
                >
                  <span className="play-icon-circle" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="7 4 20 12 7 20 7 4" />
                    </svg>
                  </span>
                  <span className="play-btn-label">Watch Farm Story</span>
                </button>
              </div>
            )}
          </div>

          {!hasVideo && showUnconfiguredNotice && (
            <p className="video-config-note" role="status">
              Video slot ready: add your MP4 path or video URL to{" "}
              <code>FARM_VIDEO_CONFIG.src</code> in <code>src/config/mediaConfig.js</code>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
