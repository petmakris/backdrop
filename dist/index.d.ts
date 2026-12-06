export type Strength = "whisper" | "soft" | "medium" | "strong";
export type LookName = "slate" | "slate-night" | "dusk" | "storm" | "mist" | "haze" | "frost" | "snow" | "abyss" | "graphite";
export interface Look { about: string; top: string; mid: string; foot: string; base?: string; ink: "dark" | "light";
  strength: Strength; card: string; cardPaper: string; cardLine: string; edge: string; shadow: string; on: string; onFaint: string; dark?: LookName; }
export declare const VERSION: string;
export declare const LOOKS: Record<LookName, Look>;
export declare const STRENGTHS: Record<Strength, { dark: number; light: number }>;
export declare const DEFAULT_LOOK: LookName;
export declare function tile(strength?: Strength, ink?: "dark" | "light"): string;
export declare function light(look?: LookName, above?: boolean): string;
export declare function background(look?: LookName, strength?: Strength, above?: boolean): string;
export declare function nativeGround(look?: LookName, above?: boolean): { backgroundColor: string; experimental_backgroundImage?: string };
export declare function cdn(version?: string, file?: string): string;
