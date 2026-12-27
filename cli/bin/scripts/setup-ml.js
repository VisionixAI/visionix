const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { getVenvDir, getVenvPythonPath, getRuntimeConfigPath } = require('../utils/paths');

const requirements = path.join(__dirname, '..', '..', 'ml-core', 'requirements.txt');
const SUPPORTED = 'import sys; raise SystemExit(0 if (3, 9) <= sys.version_info < (3, 13) else 1)';

function findPython() {
  const candidates = [
    ['python3.12'], ['python3.11'], ['python3.10'], ['python3.9'], ['python3'], ['python'],
    ['py', '-3.12'], ['py', '-3.11'], ['py', '-3.10'],
  ];
  return candidates.find(([cmd, ...args]) => {
    try {
      execFileSync(cmd, [...args, '-c', SUPPORTED], { stdio: 'ignore', timeout: 5000 });
      return true;
    } catch (_) {
      return false;
    }
  });
}

/** Installs into ~/.visionix-venv only. System packages are never touched. */
function setup() {
  const python = findPython();
  if (!python) {
    throw new Error('Python 3.9 to 3.12 is required (MediaPipe has no compatible release for other versions).');
  }
  const [cmd, ...args] = python;
  const venvDir = getVenvDir();
  execFileSync(cmd, [...args, '-m', 'venv', '--clear', venvDir], { stdio: 'inherit' });
  execFileSync(getVenvPythonPath(), ['-m', 'pip', 'install', '-r', requirements], { stdio: 'inherit' });
  fs.writeFileSync(getRuntimeConfigPath(), JSON.stringify({ venvPython: getVenvPythonPath() }, null, 2));
}

function main() {
  try {
    setup();
    console.log('[VisionixAI] Python environment is ready.');
    return true;
  } catch (e) {
    console.error(`[VisionixAI] Python setup failed: ${e.message}`);
    return false;
  }
}

module.exports = { main };
