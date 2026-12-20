import { readFileSync, writeFileSync } from 'node:fs'

// Join the two binary parts into one seekable, fast-start MP4 for the site.
const video = Buffer.concat(['aa', 'ab'].map(part => readFileSync('media/yk7/01/clip' + part)))
if (video.length !== 22950594) throw new Error('Incomplete YK7 episode 01')
writeFileSync('dist/yk7/podcast/01/episode.mp4', video)
