"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export function ExplainerVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started,setStarted] = useState(false);
  const [loading,setLoading] = useState(false);
  const [failed,setFailed] = useState(false);
  async function play() {
    setFailed(false); setStarted(true); setLoading(true);
    try { await video.current?.play(); video.current?.focus(); }
    catch { setFailed(true); setStarted(false); }
    finally { setLoading(false); }
  }
  return <figure className="explainer-film" id="brand-film" aria-labelledby="explainer-film-caption">
    <div className="explainer-film-frame" aria-busy={loading}>
      <video ref={video} width={1920} height={1080} src="/media/moryn-network-explainer-1080p60.mp4" poster="/media/moryn-network-explainer-poster.jpg" preload="none" playsInline controls={started} tabIndex={started ? 0 : -1} onPlaying={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true); }} aria-label="Moryn Network explainer: a project change from request to reviewed reporting">
        Your browser does not support this video. <a href="/media/moryn-network-explainer-1080p60.mp4">Open the film</a>.
      </video>
      {!started && !failed && <button type="button" className="explainer-play" onClick={play} aria-label="Play Moryn Network explainer video"><Play size={24} fill="currentColor" strokeWidth={0} /><span>Play film</span></button>}
      {loading && <span className="sr-only" role="status">Loading video…</span>}
      {failed && <p className="explainer-film-error" role="alert">The video could not be loaded. <a href="/media/moryn-network-explainer-1080p60.mp4">Open the film directly</a>.</p>}
    </div>
    <figcaption id="explainer-film-caption"><span>A project change. From request to reviewed reporting.</span><span>0:48</span></figcaption>
  </figure>;
}
