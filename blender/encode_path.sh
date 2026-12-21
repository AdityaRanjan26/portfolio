#!/bin/zsh
# Turns the rendered push-in frames (build/path/f000.png ... f047.png) into the two short films the room page plays:
# push-in.mp4 (chair -> monitor) and push-out.mp4 (the same frames reversed). The 48 renders are motion-interpolated
# to 118 frames at 60 fps (room.js PATH: frames 118, fps 60); input rate 2820/117 lands render 47 exactly on frame 117.
set -e
cd "$(dirname "$0")"
OUT=../room
VF="scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p"
ENC=(-c:v libx264 -preset slow -crf 17 -g 30 -bf 0 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -an)
MI="minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:me=umh:mb_size=8:search_param=96:vsbmc=1:scd=none"
cp build/path/f047.png build/path/f048.png; cp build/path/f047.png build/path/f049.png
mkdir -p build/path60
ffmpeg -y -loglevel error -framerate 2820/117 -i build/path/f%03d.png -vf "$MI" -frames:v 118 build/path60/h%03d.png
ffmpeg -y -loglevel error -framerate 60 -i build/path60/h%03d.png -vf "$VF" $ENC $OUT/push-in.mp4
ffmpeg -y -loglevel error -framerate 60 -i build/path60/h%03d.png -vf "reverse,$VF" $ENC $OUT/push-out.mp4
ls -la $OUT/push-in.mp4 $OUT/push-out.mp4
