export type ComplaintStatus = 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';

export type ComplaintType = 
  | 'garbage' 
  | 'pothole' 
  | 'sewage' 
  | 'water_leak' 
  | 'streetlight' 
  | 'open_manhole' 
  | 'encroachment';

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Complaint {
  id: string;
  citizenId: string;
  type: ComplaintType;
  description: string;
  imageUrl: string;
  location: Location;
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  aiClassification?: {
    confidence: number;
    labels: string[];
    analysis: string;
  };
  resolution?: {
    officialId: string;
    description: string;
    resolvedAt: string;
    afterImageUrl?: string;
  };
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: 'CITIZEN' | 'ADMIN';
  phoneNumber?: string;
}
