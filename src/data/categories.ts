export interface Category {
  id: string
  label: string
  icon: string
  /** Soft background color for the tile (CSS color value) */
  color: string
}

export const categories: Category[] = [
  { id: 'emergency', label: 'Emergency', icon: '🆘', color: '#fde8e8' },
  { id: 'communication', label: 'Communication', icon: '💬', color: '#e8f0fe' },
  { id: 'medical', label: 'Medical & Health', icon: '🏥', color: '#e8f5e9' },
  { id: 'work', label: 'Work & School', icon: '💼', color: '#e8eaf6' },
  { id: 'personal', label: 'Personal', icon: '😊', color: '#f1f8e9' },
]

/** The two categories always pinned in the navbar */
export const NAV_EMERGENCY_ID = 'emergency'
export const NAV_COMMUNICATION_ID = 'communication'
