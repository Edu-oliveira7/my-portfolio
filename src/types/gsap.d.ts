interface GsapTweenVars {
  [key: string]: unknown;
}

interface GsapTimeline {
  to: (targets: unknown, vars: GsapTweenVars, position?: number | string) => GsapTimeline;
  from: (targets: unknown, vars: GsapTweenVars, position?: number | string) => GsapTimeline;
  fromTo: (
    targets: unknown,
    fromVars: GsapTweenVars,
    toVars: GsapTweenVars,
    position?: number | string,
  ) => GsapTimeline;
  set: (targets: unknown, vars: GsapTweenVars, position?: number | string) => GsapTimeline;
  add: (child: unknown, position?: number | string) => GsapTimeline;
  kill: () => void;
}

interface GsapContext {
  revert: () => void;
}

interface GsapInstance {
  registerPlugin: (...plugins: unknown[]) => void;
  context: (func: () => void, scope?: Element | string) => GsapContext;
  timeline: (vars?: GsapTweenVars) => GsapTimeline;
  from: (targets: unknown, vars: GsapTweenVars) => unknown;
  to: (targets: unknown, vars: GsapTweenVars) => unknown;
  fromTo: (
    targets: unknown,
    fromVars: GsapTweenVars,
    toVars: GsapTweenVars,
  ) => unknown;
  set: (targets: unknown, vars: GsapTweenVars) => unknown;
  quickTo: (
    target: unknown,
    property: string,
    vars?: GsapTweenVars,
  ) => (value: number) => void;
  utils: {
    toArray: <T = HTMLElement>(selector: string, scope?: Element) => T[];
  };
}

interface Window {
  gsap?: GsapInstance;
  ScrollTrigger?: unknown;
}
