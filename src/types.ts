export interface VideoSourceItem {
  id: number;
  label: string;
  url: string;
  isRealVideo: boolean;
  adUrl?: string;
}

export interface VideoPost {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  date: string;
  isNew?: boolean;
  isTrending?: boolean;
  isPinned?: boolean; // Pinned to top trending slider
  downloadUrl?: string;
  adLink1?: string;
  adLink2?: string;
  adLink3?: string;
  clickLimitBeforeVideo?: number;
  realVideoIndex?: number; // 0, 1, 2 (which of Video 1, 2, 3 is real)
  videoSources: VideoSourceItem[];
}

export interface SiteSettings {
  siteTitle: string;
  tagline: string;
  marqueeText: string;
  topNotice: string;
  primaryColor: string;
  telegramLink?: string;
  adLink1?: string;
  adLink2?: string;
  adLink3?: string;
  thumbnailPlayAdLink?: string;
  nativeBannerAdTitle?: string;
  nativeBannerAdDesc?: string;
  nativeBannerAdImage?: string;
  nativeBannerAdLink?: string;
  nativeBannerAdCode?: string;
  popunderAdLink?: string;
  popunderAdCode?: string;
  socialBarAdLink?: string;
  socialBarAdCode?: string;
  defaultAdUrl?: string;
  clickLimitBeforeVideo?: number;
}
