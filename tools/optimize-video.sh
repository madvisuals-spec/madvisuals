#!/usr/bin/env bash
# MAD VISUALS — video optimiser (needs ffmpeg: https://ffmpeg.org)
#
#   tools/optimize-video.sh input.mov yamaha-night-ride automotive
#
# Creates, in assets/videos/<category>/ and assets/images/video-covers/<category>/:
#   <name>.mp4   1080p H.264 + AAC, web-optimised (fast start)
#   <name>.jpg   cover frame (edit/replace with a better frame if you like)
# Check the .mp4 size afterwards: GitHub's browser upload limit is 25 MB per file.
# Bigger than that? Upload to YouTube and use  youtube: 'VIDEO_ID'  instead.
set -euo pipefail
in="${1:?input file}"; name="${2:?output name, lowercase-with-hyphens}"; cat="${3:?category folder, e.g. automotive}"
root="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$root/assets/videos/$cat" "$root/assets/images/video-covers/$cat"
ffmpeg -y -i "$in" -vf "scale='min(1920,iw)':-2" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart "$root/assets/videos/$cat/$name.mp4"
ffmpeg -y -ss 00:00:02 -i "$in" -frames:v 1 -vf "scale='min(1600,iw)':-2" -q:v 3 "$root/assets/images/video-covers/$cat/$name.jpg"
ls -lh "$root/assets/videos/$cat/$name.mp4"
echo "Hover-preview loop (optional):"
echo "  ffmpeg -i $in -t 4 -an -vf scale=640:-2 -c:v libx264 -crf 30 -movflags +faststart assets/videos/$cat/$name-preview.mp4"
