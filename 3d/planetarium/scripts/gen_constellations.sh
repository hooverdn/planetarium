#!/usr/bin/sh

# create initial constellations file, without label vectors
node prepare_constellations.js ../src/js/constellations.js
eslint --fix ../src/js/constellations.js

# go to the main directory and build the minimal library needed to
# precompute label vectors
cd ..
npm run planetlib2

# go back to the scripts directory and build constellations file with
# label vectors
cd -
node prepare_constellations2.js ../src/js/constellations.js
eslint --fix ../src/js/constellations.js

# go back to main directory and build our full library,
# minified and uglified
cd ..
npm run build-uglify
