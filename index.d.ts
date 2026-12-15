export type FoldAxis = 'vertical' | 'horizontal' | null;
export type PostureName = 'cover' | 'inner' | 'split' | 'landscape';

export interface PostureSpec {
  width: number;
  height: number;
  foldAxis: FoldAxis;
  creases: number[];
}

export interface FoldableDeviceSpec {
  id: string;
  name: string;
  vendor: string;
  os: string;
  formFactor: string;
  dpr: number;
  physicalGapPx?: number;
  states: Record<PostureName, PostureSpec>;
}

export interface PlaywrightDeviceDescriptor {
  viewport: { width: number; height: number };
  deviceScaleFactor: number;
  isMobile: boolean;
  hasTouch: boolean;
  defaultBrowserType: 'webkit' | 'chromium';
}

export declare const SCHEMA_VERSION: string;
export declare const UPDATED_AT: string;
export declare const DEVICES: Record<string, FoldableDeviceSpec>;
export declare const DEVICE_LIST: FoldableDeviceSpec[];

export declare function getDevice(id: string): FoldableDeviceSpec | null;
export declare function toPlaywrightDevices(deviceIds?: string[]): Record<string, PlaywrightDeviceDescriptor>;
