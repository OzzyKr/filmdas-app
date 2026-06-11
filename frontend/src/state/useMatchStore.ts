import { create } from 'zustand';

import type { MatchPartner } from '@/services/types';

// The current match in flight — set by Matching, consumed by Chat.
type MatchState = {
  partner: MatchPartner | null;
  setPartner: (partner: MatchPartner | null) => void;
};

export const useMatchStore = create<MatchState>((set) => ({
  partner: null,
  setPartner: (partner) => set({ partner }),
}));
