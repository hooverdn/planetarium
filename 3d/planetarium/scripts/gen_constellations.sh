#!/usr/bin/sh

cd ..
npm run planetlib || exit 1
cd -

# create initial constellations file, without label vectors
node prepare_constellations.js ../src/js/constellations.js || exit 1
eslint --fix ../src/js/constellations.js || exit 1


# go to the main directory and build the minimal library needed to
# precompute label vectors
cd ..
npm run planetlib2 || exit 1
cd -


# build constellations file with label vectors
node prepare_constellations2.js ../src/js/constellations.js || exit 1
eslint --fix ../src/js/constellations.js || exit 1

# go back to main directory and build our full library,
# minified and uglified
cd ..
npm run build-uglify
