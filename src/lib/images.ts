export const IMAGES = {
  artistPortrait: [
    "https://images.unsplash.com/photo-1745777723328-6228e34ed2aa?fm=jpg&q=60&w=1600&auto=format&fit=crop",
    "https://images.pexels.com/photos/36170865/pexels-photo-36170865.jpeg?cs=srgb&fm=jpg&w=1600",
    "https://images.pexels.com/photos/14750919/pexels-photo-14750919.jpeg?cs=srgb&fm=jpg&w=1600",
  ],
  oldSchool: [
    "https://plus.unsplash.com/premium_photo-1707094216811-6b6adca12404?fm=jpg&q=60&w=1600&auto=format&fit=crop",
    "https://images.pexels.com/photos/12154798/pexels-photo-12154798.jpeg?cs=srgb&fm=jpg&w=1600",
  ],
  blackwork: [
    "https://images.unsplash.com/photo-1588417490413-57973b627712?fm=jpg&q=60&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1629933026668-4c2fe906ba2b?fm=jpg&q=60&w=1600&auto=format&fit=crop",
  ],
  studio: [
    "https://images.pexels.com/photos/28991522/pexels-photo-28991522.jpeg?cs=srgb&fm=jpg&w=1600",
    "https://images.pexels.com/photos/30248661/pexels-photo-30248661.jpeg?cs=srgb&fm=jpg&w=1600",
    "https://images.pexels.com/photos/28991529/pexels-photo-28991529.jpeg?cs=srgb&fm=jpg&w=1600",
  ],
  process: [
    "https://images.unsplash.com/photo-1643216672038-ac3776e8b80b?fm=jpg&q=60&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1665019771452-55140aea1b61?fm=jpg&q=60&w=1600&auto=format&fit=crop",
    "https://images.pexels.com/photos/7005671/pexels-photo-7005671.jpeg?w=1600",
  ],
  heroAtmosphere: [
    "https://images.pexels.com/photos/14750919/pexels-photo-14750919.jpeg?cs=srgb&fm=jpg&w=1920",
    "https://images.unsplash.com/photo-1643216672038-ac3776e8b80b?fm=jpg&q=60&w=1920&auto=format&fit=crop",
  ],
} as const;

/** All work photos pooled together, for grids that need more items than any single category has. */
export const WORK_PHOTOS = [
  ...IMAGES.oldSchool,
  ...IMAGES.blackwork,
  ...IMAGES.process,
];

export function pick(list: readonly string[], i: number) {
  return list[i % list.length];
}
