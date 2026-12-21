export type SessionSlot = 'FULL_DAY' | 'MORNING' | 'EVENING';

export type CateringType = 'VEGETARIAN' | 'NON_VEGETARIAN' | 'DISCUSS_LATER';

export type GuestRoomRequirement = 'Yes' | 'No' | 'Decide Later';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'CANCELLED';

export type DayStatus = 'AVAILABLE' | 'PENDING_ENQUIRY' | 'CONFIRMED' | 'BLOCKED' | 'PARTIALLY_BOOKED';

export interface DayAvailability {
  date: string; // YYYY-MM-DD
  status: DayStatus;
  availableSessions: SessionSlot[];
  bookedSessions: SessionSlot[];
  enquiryCount: number;
  isBlocked: boolean;
  notes?: string;
}

export interface BookingEnquiryPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  eventDate: string; // Primary event date (YYYY-MM-DD)
  selectedDates?: string[]; // All selected event dates (YYYY-MM-DD[])
  checkOutDate?: string; // Check-out date (YYYY-MM-DD)
  alternativeDate?: string;
  session: SessionSlot;
  eventType: string;
  hallSelection?: string;
  expectedGuests: number;
  cateringPreference: CateringType;
  guestRoomRequirement: GuestRoomRequirement;
  additionalRequirements?: string;
}

export interface StoredBooking {
  id: string;
  reference: string;
  customerName: string;
  phoneNumber: string;
  email?: string;
  eventDate: string; // YYYY-MM-DD
  selectedDates?: string[]; // YYYY-MM-DD[]
  checkOutDate?: string; // YYYY-MM-DD
  session: SessionSlot;
  eventType: string;
  hallSelection?: string;
  guestCount: number;
  cateringPreference: CateringType;
  guestRoomRequirement?: GuestRoomRequirement;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface BookingSubmissionResponse {
  success: boolean;
  reference: string;
  eventDate: string;
  selectedDates?: string[];
  checkOutDate?: string;
  eventType: string;
  hallSelection?: string;
  session: SessionSlot;
  status: 'PENDING';
  message: string;
  customerName: string;
  mobileNumber: string;
  email?: string;
  expectedGuests: number;
  cateringPreference: CateringType;
  guestRoomRequirement?: GuestRoomRequirement;
  submittedAt: string;
}
