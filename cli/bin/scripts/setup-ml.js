const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { getVenvDir, getVenvPythonPath, getVenvPipPath, getRuntimeConfigPath } = require('../utils/paths');

const requirements = path.join(__dirname, '..', '..', 'ml-core', 'requirements.txt');
const venvDir = getVenvDir();

try {
  console.log('[VisionixAI] Creating Python virtual environment...');
  const py = process.platform === 'win32' ? 'python' : 'python3';
  execFileSync(py, ['-m', 'venv', venvDir], { stdio: 'inherit' });

  console.log('[VisionixAI] Installing Python dependencies...');
  execFileSync(getVenvPipPath(), ['install', '-r', requirements], { stdio: 'inherit' });

  // Point the CLI at this venv so `visionix analyze` uses it
  fs.writeFileSync(getRuntimeConfigPath(), JSON.stringify({ venvPython: getVenvPythonPath() }, null, 2));

  console.log('✅ ML features are ready to use!');
} catch (e) {
  console.error('❌ Failed to set up ML environment:', e.message);
  process.exitCode = 1;
}
