/* ==========================================================
   YOUR MEMORIES: this is the only file you edit to add more.

   HOW TO ADD NEW ONES
   1. Put the new photo or video files in the "media" folder.
   2. Add a line for each one below (copy an existing line).
   3. New day? Copy a whole { date: ... } block and change it.
      Albums are sorted by date automatically, newest first.

   TYPES
     "photo"  a normal picture
     "strip"  a tall photobooth strip
     "video"  a video (add "poster" for its cover picture)

   "caption" is optional. Delete it if you don't want one.
   ========================================================== */

const ALBUMS = [
  {
    date: '2026-11-22',
    title: 'Day two',
    items: [
      { type: 'strip', src: 'media/d2-strip.jpg' },
      { type: 'photo', src: 'media/d2-1.jpg' },
      { type: 'photo', src: 'media/d2-2.jpg' },
      { type: 'video', src: 'media/d2.mp4', poster: 'media/d2-poster.jpg' },
      { type: 'photo', src: 'media/d2-3.jpg' },
      { type: 'photo', src: 'media/d2-4.jpg' }
    ]
  },
  {
    date: '2026-11-21',
    title: 'Day one',
    items: [
      { type: 'strip', src: 'media/d1-strip.jpg' },
      { type: 'photo', src: 'media/d1-1.jpg' },
      { type: 'photo', src: 'media/d1-2.jpg' },
      { type: 'video', src: 'media/d1.mp4', poster: 'media/d1-poster.jpg' },
      { type: 'photo', src: 'media/d1-3.jpg' },
      { type: 'photo', src: 'media/d1-4.jpg' }
    ]
  }
];
