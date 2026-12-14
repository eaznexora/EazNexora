"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const HOVER_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";

const CARD_BORDER_RADIUS = 28;
const CARD_BEZEL_THICKNESS = 44;
const CARD_DISPLACEMENT_SCALE = 48;
const CARD_HOVER_DISPLACEMENT_SCALE = 64;

const BUTTON_BEZEL_THICKNESS = 18;
const BUTTON_DISPLACEMENT_SCALE = 24;

const BASE_BACKDROP_FILTER = "blur(0.4px) saturate(165%) contrast(104%)";
const GLASS_BACKGROUND = "rgba(255, 255, 255, 0.12)";
const GLASS_BORDER = "1px solid rgba(255, 255, 255, 0.65)";
const GLASS_SHADOW =
  "0px 14px 32px rgba(79, 70, 229, 0.10), inset 0px 1.5px 1px rgba(255, 255, 255, 0.92), inset 0px -1px 1px rgba(255, 255, 255, 0.55), inset 0px 1.25px 0.5px rgba(30, 41, 59, 0.12), inset 0px -1.25px 0.5px rgba(30, 41, 59, 0.14), inset 0px 22px 16px -18px rgba(99, 102, 241, 0.12), inset 0px -22px 16px -18px rgba(30, 41, 59, 0.10)";
const GLASS_SPECULAR_SHEEN =
  "radial-gradient(110% 70% at 15% 0%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 70%)";

const CARD_SPRING = { type: "spring", stiffness: 260, damping: 20 } as const;
const RIPPLE_SPRING = { stiffness: 260, damping: 20 } as const;
const SHEEN_SPRING = { stiffness: 260, damping: 28, mass: 0.4 } as const;
const OPACITY_SPRING = { stiffness: 220, damping: 26 } as const;
const BUTTON_SPRING = { type: "spring", stiffness: 380, damping: 22 } as const;

interface LensMapState {
  width: number;
  height: number;
  pngDataUrl: string;
}

const noopUnsubscribe = () => { };

function subscribeNever(): () => void {
  return noopUnsubscribe;
}

function getServerFalse(): boolean {
  return false;
}

function subscribeHoverMediaQuery(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return noopUnsubscribe;
  }
  const mq = window.matchMedia(HOVER_MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getHoverMediaQuerySnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(HOVER_MEDIA_QUERY).matches;
}

function useSupportsSvgBackdropFilter(filterId: string): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => {
      if (typeof CSS === "undefined" || typeof CSS.supports !== "function") {
        return false;
      }
      const probe = `url(#${filterId}) ${BASE_BACKDROP_FILTER}`;
      return (
        CSS.supports("backdrop-filter", probe) ||
        CSS.supports("-webkit-backdrop-filter", probe)
      );
    },
    getServerFalse,
  );
}

/**
 * Generates an offscreen raster PNG displacement map from a rounded-rectangle
 * Signed Distance Field (SDF). Neutral gray (128,128,128) fills the interior
 * so center content stays sharp, while the curved meniscus encodes outward
 * normal vectors scaled by a smooth sine convex droplet curve.
 */
function generateRoundedRectSdfLensPng(
  width: number,
  height: number,
  borderRadius: number,
  bezelThickness: number,
): string | null {
  if (typeof document === "undefined" || width <= 0 || height <= 0) {
    return null;
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;

  const r = Math.min(borderRadius, width / 2, height / 2);
  const cx = width / 2;
  const cy = height / 2;
  const bx = cx - r;
  const by = cy - r;

  for (let y = 0; y < height; y++) {
    const py = y + 0.5;
    const sy = py >= cy ? 1 : -1;
    const dy = Math.abs(py - cy) - by;
    const qy = dy > 0 ? dy : 0;

    for (let x = 0; x < width; x++) {
      const px = x + 0.5;
      const sx = px >= cx ? 1 : -1;
      const dx = Math.abs(px - cx) - bx;
      const qx = dx > 0 ? dx : 0;

      const outDist = Math.hypot(qx, qy);
      const inDist = Math.min(Math.max(dx, dy), 0);
      const d = outDist + inDist - r;

      const idx = (y * width + x) * 4;

      if (-d > bezelThickness) {
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
        continue;
      }

      let nx = 0;
      let ny = 0;

      if (outDist > 0) {
        nx = (qx / outDist) * sx;
        ny = (qy / outDist) * sy;
      } else if (dx > dy) {
        nx = sx;
      } else if (dy > dx) {
        ny = sy;
      } else {
        nx = sx * Math.SQRT1_2;
        ny = sy * Math.SQRT1_2;
      }

      const clampedInside = d > 0 ? 0 : -d;
      const t = Math.max(0, Math.min(1, 1 - clampedInside / bezelThickness));
      const strength = Math.sin(t * (Math.PI / 2));

      data[idx] = Math.round(128 + nx * strength * 127);
      data[idx + 1] = Math.round(128 + ny * strength * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

function useSdfLensMap(
  elementRef: RefObject<HTMLElement | null>,
  options: {
    borderRadius: number;
    bezelThickness: number;
    isCircle?: boolean;
  },
): LensMapState | null {
  const { borderRadius, bezelThickness, isCircle = false } = options;
  const [lensMap, setLensMap] = useState<LensMapState | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    let lastW = 0;
    let lastH = 0;

    const updateFromRect = (width: number, height: number) => {
      const w = Math.round(width);
      const h = Math.round(height);
      if (w <= 0 || h <= 0 || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;

      const resolvedRadius = isCircle ? Math.min(w, h) / 2 : borderRadius;
      const resolvedBezel = isCircle
        ? Math.min(bezelThickness, Math.floor(Math.min(w, h) / 2))
        : bezelThickness;

      const pngDataUrl = generateRoundedRectSdfLensPng(
        w,
        h,
        resolvedRadius,
        resolvedBezel,
      );
      if (pngDataUrl) {
        setLensMap({ width: w, height: h, pngDataUrl });
      }
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const rect = entry.target.getBoundingClientRect();
      updateFromRect(rect.width, rect.height);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [elementRef, borderRadius, bezelThickness, isCircle]);

  return lensMap;
}

interface SdfDisplacementSvgProps {
  filterId: string;
  lensMap: LensMapState | null;
  scale: number;
  displacementMapRef?: RefObject<SVGFEDisplacementMapElement | null>;
}

function SdfDisplacementSvg({
  filterId,
  lensMap,
  scale,
  displacementMapRef,
}: SdfDisplacementSvgProps) {
  if (!lensMap) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id={filterId}
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={lensMap.pngDataUrl}
            x="0"
            y="0"
            width={lensMap.width}
            height={lensMap.height}
            preserveAspectRatio="none"
            result="lensMap"
          />
          <feDisplacementMap
            ref={displacementMapRef}
            in="SourceGraphic"
            in2="lensMap"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
        </filter>
      </defs>
    </svg>
  );
}

export interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
}

export function LiquidGlassCard({
  children,
  className = "",
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const displacementMapRef = useRef<SVGFEDisplacementMapElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const reactId = useId();
  const filterId = `liquid-glass-sdf-${reactId.replace(/:/g, "")}`;

  const isHoverPointer = useSyncExternalStore(
    subscribeHoverMediaQuery,
    getHoverMediaQuerySnapshot,
    getServerFalse,
  );
  const supportsSvgBackdrop = useSupportsSvgBackdropFilter(filterId);
  const lensMap = useSdfLensMap(cardRef, {
    borderRadius: CARD_BORDER_RADIUS,
    bezelThickness: CARD_BEZEL_THICKNESS,
  });

  const displacementScale = useSpring(CARD_DISPLACEMENT_SCALE, RIPPLE_SPRING);
  useMotionValueEvent(displacementScale, "change", (latest) => {
    displacementMapRef.current?.setAttribute("scale", latest.toFixed(2));
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, SHEEN_SPRING);
  const smoothY = useSpring(pointerY, SHEEN_SPRING);
  const rawSheenOpacity = useMotionValue(0);
  const sheenOpacity = useSpring(rawSheenOpacity, OPACITY_SPRING);

  const specularSheen = useMotionTemplate`radial-gradient(220px circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.06) 45%, transparent 72%)`;

  const interactiveEnabled = isHoverPointer && !shouldReduceMotion;

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!interactiveEnabled) return;
      const rect = event.currentTarget.getBoundingClientRect();
      pointerX.set(event.clientX - rect.left);
      pointerY.set(event.clientY - rect.top);
      rawSheenOpacity.set(1);
    },
    [interactiveEnabled, pointerX, pointerY, rawSheenOpacity],
  );

  const handleMouseLeave = useCallback(() => {
    rawSheenOpacity.set(0);
  }, [rawSheenOpacity]);

  const backdropFilter =
    supportsSvgBackdrop && lensMap
      ? `url(#${filterId}) ${BASE_BACKDROP_FILTER}`
      : BASE_BACKDROP_FILTER;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={interactiveEnabled ? handleMouseMove : undefined}
      onMouseLeave={interactiveEnabled ? handleMouseLeave : undefined}
      onHoverStart={
        interactiveEnabled
          ? () => displacementScale.set(CARD_HOVER_DISPLACEMENT_SCALE)
          : undefined
      }
      onHoverEnd={
        interactiveEnabled
          ? () => displacementScale.set(CARD_DISPLACEMENT_SCALE)
          : undefined
      }
      whileHover={interactiveEnabled ? { scale: 1.015 } : undefined}
      transition={shouldReduceMotion ? { duration: 0 } : CARD_SPRING}
      style={{
        background: GLASS_BACKGROUND,
        border: GLASS_BORDER,
        boxShadow: GLASS_SHADOW,
        backdropFilter,
        WebkitBackdropFilter: BASE_BACKDROP_FILTER,
      }}
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] p-6 ${className}`}
    >
      <SdfDisplacementSvg
        filterId={filterId}
        lensMap={lensMap}
        scale={CARD_DISPLACEMENT_SCALE}
        displacementMapRef={displacementMapRef}
      />

      {/* Subtle curved water-meniscus specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: GLASS_SPECULAR_SHEEN,
        }}
      />

      {interactiveEnabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px]"
          style={{
            background: specularSheen,
            opacity: sheenOpacity,
          }}
        />
      ) : null}

      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

export interface LiquidGlassIconButtonProps {
  children: ReactNode;
  className?: string;
  "aria-label": string;
  onClick?: () => void;
}

/**
 * Circular liquid-glass action button with its own miniature SDF lens map
 * and whisper-light specular bevel shadows.
 */
export function LiquidGlassIconButton({
  children,
  className = "",
  "aria-label": ariaLabel,
  onClick,
}: LiquidGlassIconButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const reactId = useId();
  const filterId = `liquid-glass-btn-sdf-${reactId.replace(/:/g, "")}`;

  const supportsSvgBackdrop = useSupportsSvgBackdropFilter(filterId);
  const lensMap = useSdfLensMap(buttonRef, {
    borderRadius: 32,
    bezelThickness: BUTTON_BEZEL_THICKNESS,
    isCircle: true,
  });

  const backdropFilter =
    supportsSvgBackdrop && lensMap
      ? `url(#${filterId}) ${BASE_BACKDROP_FILTER}`
      : BASE_BACKDROP_FILTER;

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.06 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      transition={shouldReduceMotion ? { duration: 0 } : BUTTON_SPRING}
      style={{
        background: GLASS_BACKGROUND,
        border: GLASS_BORDER,
        boxShadow: GLASS_SHADOW,
        backdropFilter,
        WebkitBackdropFilter: BASE_BACKDROP_FILTER,
      }}
      className={`group/btn relative isolate ml-auto mt-4 flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full text-slate-900 md:h-16 md:w-16 ${className}`}
    >
      <SdfDisplacementSvg
        filterId={filterId}
        lensMap={lensMap}
        scale={BUTTON_DISPLACEMENT_SCALE}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: GLASS_SPECULAR_SHEEN,
        }}
      />

      <span className="relative z-10 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
        {children}
      </span>
    </motion.button>
  );
}
