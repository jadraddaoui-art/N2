const path = require('path')

// Each file requires another file, which is only traced when the file is analyzed.
require(path.join(__dirname, 'joined.js'))
require(__dirname + '/concatenated.js')

// The trailing slash selects `lib/index.js` instead of `lib.js`.
require(__dirname + '/lib/')
