export type Role = "student" | "faculty" | "admin";
export type ReportType = "lost" | "found";
export type ItemStatus =
  | "pending"
  | "approved"
  | "matched"
  | "claimed"
  | "returned"
  | "rejected";
export type ClaimStatus = "submitted" | "under_review" | "approved" | "rejected";
export type VerificationStatus = "unverified" | "phone_verified" | "kyc_verified";
export type NotificationType =
  | "match_found"
  | "claim_update"
  | "chat_message"
  | "admin_update"
  | "system";
export type TrustLevel = "bronze" | "silver" | "gold";

export interface CampusLocation {
  label: string;
  latitude: number;
  longitude: number;
}

export interface UserProfile {
  id: string;
  role: Role;
  name: string;
  email: string;
  phone: string;
  department: string;
  trustScore: number;
  trustLevel: TrustLevel;
  verificationStatus: VerificationStatus;
  avatarUrl?: string;
  preferredLanguage: "en" | "hi";
}

export interface ItemImage {
  id: string;
  url: string;
  width?: number;
  height?: number;
  aiLabels?: string[];
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
  address: string;
}

export interface ItemReport {
  id: string;
  type: ReportType;
  status: ItemStatus;
  itemName: string;
  category: string;
  description: string;
  brand?: string;
  color?: string;
  date: string;
  location: GeoPoint;
  images: ItemImage[];
  aiTags: string[];
  aiSummary: string;
  rewardAmount?: number;
  ownerId: string;
  ownerName: string;
  approvedByAdmin: boolean;
  claimWindowOpen: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MatchCandidate {
  id: string;
  lostReportId: string;
  foundReportId: string;
  score: number;
  scoreBreakdown: {
    text: number;
    image: number;
    location: number;
    time: number;
  };
  explanation: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  body: string;
  masked: boolean;
  createdAt: string;
}

export interface ConversationPreview {
  id: string;
  reportId: string;
  participants: Array<Pick<UserProfile, "id" | "name" | "role">>;
  latestMessage: string;
  latestMessageAt: string;
  escalatedToAdmin: boolean;
}

export interface ClaimRequest {
  id: string;
  reportId: string;
  claimantId: string;
  claimantName: string;
  proofImages: string[];
  proofDescription: string;
  securityAnswers: string[];
  status: ClaimStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  reportId?: string;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  type?: ReportType;
  status?: ItemStatus;
  dateFrom?: string;
  dateTo?: string;
  location?: string;
}

export interface SearchResult {
  report: ItemReport;
  relevance: number;
  reasons: string[];
}

export interface AnalyticsSnapshot {
  totalUsers: number;
  totalReports: number;
  lostReports: number;
  foundReports: number;
  successfulReturns: number;
  pendingClaims: number;
  hotspotLocations: Array<{
    location: string;
    count: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    count: number;
  }>;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
}

export interface ItemFormInput {
  type: ReportType;
  itemName: string;
  category: string;
  description: string;
  brand?: string;
  color?: string;
  date: string;
  location: GeoPoint;
  imageUrls: string[];
}
