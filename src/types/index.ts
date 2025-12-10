export type UserRole = 'creator' | 'mcn';

export interface User {
  email: string;
  role: UserRole;
}

export type ContentStatus = 'uploaded' | 'localizing' | 'localized' | 'publishing' | 'published';

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  status: ContentStatus;
  thumbnailUrl?: string;
  targetMarkets?: string[];
}
