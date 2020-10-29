#!/usr/bin/sh

node parse_bsc5.js bsc5.data > bsc5_stars.js || exit 1

cd ..
npm run planetlib || exit 1
cd -

# create initial constellations file, without label vectors
node bsc5_prepare_constellations.js > bsc5_constellations1.js || exit 1
eslint --fix bsc5_constellations1.js || exit 1
cp bsc5_constellations1.js ../src/js/constellations.js

# go to the main directory and build the minimal library needed to
# precompute label vectors
cd ..
npm run planetlib2 || exit 1
cd -


# build constellations file with label vectors
node bsc5_prepare_constellations2.js bsc5_constellations.js || exit 1
eslint --fix bsc5_constellations.js || exit 1
cp bsc5_constellations.js ../src/js/constellations.js

# go back to main directory and build our full library,
# minified and uglified
#cd ..
#npm run build-uglify
