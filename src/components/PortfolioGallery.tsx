import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, Pause, Play } from "lucide-react";
import type { Photograph } from "../data/portfolio";
import { usePlaybackClock } from "../hooks/usePlaybackClock";
import { useFlightIntro } from "../hooks/useFlightIntro";
import { photoGeometry } from "../lib/photoGeometry";
import { PortfolioImage } from "./PortfolioImage";
import { Nav } from "./Nav";
import { DroneEntrance } from "./DroneEntrance";

const INTERVAL = 8000;
type Layer = { key: number; index: number; animated: boolean; direction: number; complete: boolean };
const imageSizes = (photo: Photograph, contain: boolean) => `${contain ? "min" : "max"}(100vw, ${Math.round(photo.width / photo.height * 100)}vh)`;

export function PortfolioGallery({ photos }: { photos: Photograph[] }) {
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hidden, setHidden] = useState(document.hidden);
  const [complete, setComplete] = useState(false);
  const [viewAnimated, setViewAnimated] = useState(false);
  const [frame, setFrame] = useState({ width: 0, height: 0 });
  const windowRef = useRef<HTMLButtonElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const sequence = useRef(0);
  const pending = useRef({ animated: true, direction: 1 });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const length = photos.length;
  const photo = photos[active];
  const running = !paused && !hidden && !reduced && length > 1;
  const ready = Boolean(photo && loaded[photo.id]) && layers.length > 0;
  const intro = useFlightIntro(ready, reduced, hidden);
  const clockRunning = running && ready && requested === active && !intro.active;
  const currentLayer = layers[layers.length - 1];

  const markReady = useCallback((id: string) => {
    setLoaded((current) => current[id] ? current : { ...current, [id]: true });
  }, []);

  const move = useCallback((delta: number, animate: boolean) => {
    if (length < 2) return;
    setPaused(true);
    pending.current = { animated: animate, direction: Math.sign(delta) };
    setRequested((current) => (current + delta + length) % length);
  }, [length]);

  const select = (index: number, animate: boolean) => {
    setPaused(true);
    pending.current = { animated: animate, direction: index < active ? -1 : 1 };
    setRequested(index);
  };

  useEffect(() => {
    const strip = filmstripRef.current;
    const selected = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!strip || !selected) return;
    const left = selected.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft || left + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: left - (strip.clientWidth - selected.offsetWidth) / 2, behavior: reduced ? "instant" : "smooth" });
    }
  }, [active, reduced]);

  useLayoutEffect(() => {
    const element = windowRef.current;
    if (!element) return;
    const measure = () => {
      setViewAnimated(false);
      setFrame({ width: element.clientWidth, height: element.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(preference.matches); if (preference.matches) setPaused(true); };
    const visibility = () => setHidden(document.hidden);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => { preference.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); };
  }, []);

  useEffect(() => {
    if (!loaded[photos[requested]?.id] || (requested === active && layers.length > 0)) return;
    const layer: Layer = { key: ++sequence.current, index: requested,
      animated: pending.current.animated && !reduced && layers.length > 0, direction: pending.current.direction,
      complete: photos[requested].height > photos[requested].width };
    // Keep outgoing keys alive: their entrance continues even when a new request interrupts it.
    setLayers((current) => layer.animated ? [...(current.length > 7 ? [current[0], ...current.slice(-6)] : current), layer] : [layer]);
    setActive(requested);
    setViewAnimated(false);
    // Portraits open uncropped; the existing view control can still switch to immersive.
    setComplete(layer.complete);
  }, [requested, active, loaded, photos, reduced, layers.length]);

  useEffect(() => {
    if (!hidden && !reduced) return;
    setLayers((current) => current.length ? [{ ...current[current.length - 1], animated: false }] : current);
  }, [hidden, reduced]);

  const advance = useCallback(() => {
    pending.current = { animated: true, direction: 1 };
    setRequested((active + 1) % length);
  }, [active, length]);
  usePlaybackClock(currentLayer?.key ?? 0, INTERVAL, clockRunning, advance);

  const toggleView = (animate: boolean) => {
    setPaused(true);
    setLayers((current) => current.length ? [{ ...current[current.length - 1], animated: false, complete: !complete }] : current);
    setViewAnimated(animate && !reduced);
    setComplete((value) => !value);
  };

  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey || (event.target as HTMLElement)?.closest("input,textarea,select")) return;
      if (intro.active && ["Tab", "ArrowLeft", "ArrowRight", "Escape"].includes(event.key)) intro.finish();
      if (event.key === "Tab") setPaused(true);
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1, false); }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1, false); }
      if (event.key === "Escape") { setViewAnimated(false); setComplete(false); }
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [move, intro.active, intro.finish]);

  if (!photo) return null;
  return <div className={`gallery-stage ${complete ? "is-complete" : ""}`} data-view-animated={viewAnimated} data-intro={intro.phase}
    onPointerDownCapture={(event) => { if (intro.active && !(event.target as HTMLElement).closest(".flight-skip")) intro.finish(); }}
    onKeyDownCapture={(event) => { if (intro.active && !(event.target as HTMLElement).closest(".flight-skip")) intro.finish(); }}
    role="region" aria-roledescription="carrusel" aria-label="Fotografías aéreas">
    <Nav>
      {intro.active && <button type="button" className="flight-skip" onClick={() => { intro.finish(); windowRef.current?.focus({ preventScroll: true }); }}>Omitir intro <ArrowRight size={13} aria-hidden="true" /></button>}
      <button type="button" className="gallery-icon gallery-view-toggle" onClick={(event) => toggleView(event.detail > 0)}
        aria-label={complete ? "Volver a vista inmersiva" : "Ver fotografía completa"} title={complete ? "Volver a vista inmersiva" : "Ver fotografía completa"}>
        <span className="gallery-view-label">{complete ? "Vista inmersiva" : "Ver foto completa"}</span>
        {complete ? <Minimize2 size={19} strokeWidth={1.4} aria-hidden="true" /> : <Maximize2 size={19} strokeWidth={1.4} aria-hidden="true" />}
      </button>
    </Nav>
    <span className="gallery-preload" aria-hidden="true">
      {photos.filter((_, index) => index === requested || index === (active + 1) % length).map((item) =>
        <PortfolioImage key={item.id} photo={item} sizes={imageSizes(item, item.height > item.width)} eager priority={item.id === photos[requested]?.id} onReady={() => markReady(item.id)} />)}
    </span>
    <button ref={windowRef} type="button" className="gallery-window" aria-label={`${complete ? "Volver a vista inmersiva" : "Ver fotografía completa"}: ${photo.location}`} aria-busy={!ready || requested !== active}
      onClick={(event) => { if (swiped.current) { swiped.current = false; return; } toggleView(event.detail > 0); }}
      onPointerDown={(event) => {
        swiped.current = false;
        if (event.pointerType === "touch" && event.isPrimary) { touch.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }
      }} onPointerCancel={() => { touch.current = null; swiped.current = true; }} onPointerUp={(event) => {
        const start = touch.current; touch.current = null;
        if (!start || !event.isPrimary) return;
        const dx = event.clientX - start.x, dy = event.clientY - start.y;
        if (Math.abs(dx) > 12 || Math.abs(dy) > 12) swiped.current = true;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1, true);
      }}>
      <span className="gallery-reveal" onAnimationEnd={(event) => { if (event.target === event.currentTarget && event.animationName === "flight-photograph") intro.finish(); }}>
      {layers.map((layer) => {
        const item = photos[layer.index];
        const contained = layer.key === currentLayer?.key ? complete : layer.complete;
        const geometry = photoGeometry(frame.width, frame.height, item.width / item.height, contained,
          item.id === "teotihuacan-globos" && frame.width <= 760 ? .43 : .5);
        return <span className={`gallery-slide ${layer.key === currentLayer?.key ? "is-current" : ""}`} key={layer.key}
          data-motion={layer.animated} data-direction={layer.direction} aria-hidden={layer.key !== currentLayer?.key}
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            setLayers((current) => current[current.length - 1]?.key === layer.key ? [current[current.length - 1]] : current);
          }}>
          <PortfolioImage photo={item} eager priority={layer.key === currentLayer?.key} sizes={imageSizes(item, contained)}
            style={{ transform: `translate3d(${geometry.x}px,${geometry.y}px,0) scale(${geometry.scale})` }} />
        </span>;
      })}
      {length > 1 && !reduced && <span className="gallery-progress" aria-hidden="true"><span key={currentLayer?.key ?? "loading"}
        style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: clockRunning ? "running" : "paused" }} /></span>}
      </span>
      {intro.active && <DroneEntrance />}
    </button>
    <div className="gallery-bar">
      <div className="gallery-caption" aria-live={running ? "off" : "polite"} aria-atomic="true"><span className="sr-only">Fotografía {active + 1} de {length}. {photo.location}.</span><span aria-hidden="true">{photo.location.replace(/, Estado de México$/, "")}</span></div>
      {length > 1 && <div className="gallery-filmstrip" ref={filmstripRef} role="group" aria-label="Seleccionar fotografía">
        {photos.map((item, index) => <button type="button" className="gallery-thumbnail" key={item.id}
          aria-current={index === active ? "true" : undefined} aria-label={`Ver fotografía ${index + 1}: ${item.location}`}
          onClick={(event) => select(index, event.detail > 0)}>
          <PortfolioImage photo={item} sizes="64px" eager={index < 4} priority={false} />
        </button>)}
      </div>}
      {length > 1 && <div className="gallery-controls" role="group" aria-label="Controles de la galería">
        <span className="gallery-position" aria-hidden="true">{String(active + 1).padStart(2, "0")}<span> / {String(length).padStart(2, "0")}</span></span>
        <button className="gallery-icon" type="button" aria-label="Fotografía anterior" title="Fotografía anterior" onClick={(event) => move(-1, event.detail > 0)}><ArrowLeft size={22} strokeWidth={1.4} aria-hidden="true" /></button>
        {!reduced && <button className="gallery-icon gallery-play-toggle" type="button" aria-label={paused ? "Reanudar presentación" : "Pausar presentación"} title={paused ? "Reanudar presentación" : "Pausar presentación"} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={17} strokeWidth={1.4} aria-hidden="true" /> : <Pause size={18} strokeWidth={1.4} aria-hidden="true" />}</button>}
        <button className="gallery-icon" type="button" aria-label="Fotografía siguiente" title="Fotografía siguiente" onClick={(event) => move(1, event.detail > 0)}><ArrowRight size={22} strokeWidth={1.4} aria-hidden="true" /></button>
      </div>}
    </div>
  </div>;
}
