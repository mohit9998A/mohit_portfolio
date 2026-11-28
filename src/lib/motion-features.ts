// Loaded lazily by <LazyMotion> once the browser is idle (or on first interaction),
// keeping Motion's feature bundle out of the critical hydration window.
// domAnimation covers animate/exit/variants/gestures — the site uses no drag or layout animations.
import { domAnimation } from "motion/react";

export default domAnimation;
