export const DONATION_COMPLETED_ROUTING_KEY = 'donation.completed';

export type DonationType = 'whole_blood' | 'plasma' | 'platelets' | 'granulocytes';

export interface DonationCompletedEvent {
  donationId: number;
  donorId: number;
  donationType: DonationType;
  donatedAt: string;
}

export const MEDICAL_PAUSE_DAYS: Record<DonationType, number> = {
  whole_blood:  60,
  plasma:       14,
  platelets:    14,
  granulocytes: 30,
};