const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function runAnalysis(videoPath) {
  // ml-core ships inside the CLI package (cli/ml-core), one level up from cli/lib/
  const pythonPath = path.resolve(__dirname, '..', 'ml-core', 'start.py');

  // Check if file actually exists
  if (!fs.existsSync(pythonPath)) {
    console.error(`❌ Could not find start.py at ${pythonPath}`);
    return;
  }

  console.log('Resolved Python path:', pythonPath);
  const python = spawn('python3', [pythonPath, videoPath]);

  python.on('error', (err) => {
    console.error(`❌ Failed to start Python: ${err.message}`);
  });

  python.stdout.on('data', (data) => {
    process.stdout.write(data.toString());
  });

  python.stderr.on('data', (data) => {
    console.error(`❌ Error: ${data}`);
  });

  python.on('close', (code) => {
    console.log(`\n✅ Process exited with code ${code}`);
  });
}

module.exports = { runAnalysis };
