import { VideoPost, SiteSettings } from '../types';

export const initialSiteSettings: SiteSettings = {
  siteTitle: 'Desi movie',
  tagline: 'TRENDING VIRAL MOVIES',
  marqueeText: '১ পয়সা দিবেন না, ধন্যবাদ..!',
  topNotice: 'নতুন নতুন সমস্ত ভাইরাল Desi Movie ভিডিও প্রতিদিন বিনামূল্যে দেখার জন্য আমাদের সাথে থাকুন!',
  primaryColor: '#ff0033',
  telegramLink: 'https://t.me/desimovie_channel',
  adLink1: 'https://www.google.com',
  adLink2: 'https://www.bing.com',
  adLink3: 'https://www.youtube.com',
  thumbnailPlayAdLink: 'https://www.google.com',
  nativeBannerAdTitle: '🔥 Premium HD Player Sponsor (Native Banner)',
  nativeBannerAdDesc: 'এখানে ক্লিক করে স্পন্সর সাইটে ভিজিট করুন এবং বোনাস মুভি লিংক পান!',
  nativeBannerAdImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
  nativeBannerAdLink: 'https://www.google.com',
  popunderAdLink: 'https://www.google.com',
  socialBarAdLink: 'https://www.youtube.com',
  defaultAdUrl: 'https://www.google.com',
  clickLimitBeforeVideo: 3,
};

export const sampleVideoPosts: VideoPost[] = [];
