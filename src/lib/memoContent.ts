/**
 * Memo insight card images are source-of-truth for visible card content.
 * Filenames match exactly what was placed in public/references/memo/.
 */

export interface MemoCategory {
  id: string
  /** Two-part split label for hover animation */
  labelTop: string
  labelBottom: string
  /** Full selector label for accessibility / aria */
  fullLabel: string
  /** Absolute public path to the card image */
  imagePath: string
  /** Motion preset index 0–4 */
  motionPreset: 0 | 1 | 2 | 3 | 4
}

export const MEMO_CATEGORIES: MemoCategory[] = [
  {
    id: 'people',
    labelTop: 'People',
    labelBottom: 'you owe',
    fullLabel: 'People you owe',
    imagePath: '/references/memo/ppl you owe.jpeg',
    motionPreset: 0,
  },
  {
    id: 'ideas',
    labelTop: 'Ideas',
    labelBottom: 'returned',
    fullLabel: 'Ideas that returned',
    imagePath: '/references/memo/ideas-returned.jpeg',
    motionPreset: 1,
  },
  {
    id: 'decisions',
    labelTop: 'Decisions',
    labelBottom: 'still open',
    fullLabel: 'Decisions still open',
    imagePath: '/references/memo/decisions-open.jpeg',
    motionPreset: 2,
  },
  {
    id: 'energy',
    labelTop: 'Energy',
    labelBottom: 'map',
    fullLabel: 'Energy map',
    imagePath: '/references/memo/energy-map..jpeg',
    motionPreset: 3,
  },
  {
    id: 'future',
    labelTop: 'Future-you',
    labelBottom: 'note',
    fullLabel: 'Future-you note',
    imagePath: '/references/memo/future you note.jpeg',
    motionPreset: 4,
  },
]

/** Background motion video path */
export const BACKGROUND_MOTION_VIDEO = '/references/motion/your-week-motion.mov'

/** Card motion reference video (one video, 5 motion treatments) */
export const CARD_MOTION_REFERENCE_VIDEO =
  '/references/motion/your week according to thine cards .mov'
