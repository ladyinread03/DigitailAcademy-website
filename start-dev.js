const path = require('path');

// Set cwd to the project directory
process.chdir(__dirname);

// Ensure node's directory is in PATH so child processes can find node
const nodeDir = path.dirname(process.execPath);
process.env.PATH = nodeDir + ':' + (process.env.PATH || '');

// Use webpack mode instead of Turbopack to avoid native PATH issues
process.argv = [process.argv[0], process.argv[1], 'dev', '-p', '3000', '--webpack'];

require('./node_modules/next/dist/bin/next');
