#!/usr/bin/env node

const { spawn, execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { getRuntimeConfigPath } = require('./utils/paths');

const [command, ...rest] = process.argv.slice(2);

const HELP = `
VisionixAI CLI

Usage:
  visionix analyze <video-path> [--headless] [--rows N] [--cols N] [--timeout SECONDS]
  visionix setup-ml

Commands:
  analyze    Print ON/OFF changes for each zone of the frame
  setup-ml   Create ~/.visionix-venv and install the Python dependencies
`;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function resolvePython() {
  const candidates = [];
  try {
    const rc = JSON.parse(fs.readFileSync(getRuntimeConfigPath(), 'utf8'));
    if (rc && rc.venvPython) candidates.push([rc.venvPython]);
  } catch (_) {}
  candidates.push(['python3'], ['python'], ['py', '-3']);
  return candidates.find(([cmd, ...args]) => {
    try {
      execFileSync(cmd, [...args, '--version'], { stdio: 'ignore', timeout: 5000 });
      return true;
    } catch (_) {
      return false;
    }
  });
}

function analyze(args) {
  if (args.length === 0) fail('No video given. Usage: visionix analyze <video-path>');
  if (!args[0].startsWith('-') && !fs.existsSync(args[0])) fail(`Input video not found: ${args[0]}`);

  const python = resolvePython();
  if (!python) fail('Python not found. Install Python 3.9 to 3.12, then run: visionix setup-ml');

  // Without a display there is nowhere to draw the preview.
  const noDisplay = process.platform === 'linux' && !process.env.DISPLAY && !process.env.WAYLAND_DISPLAY;
  if (noDisplay && !args.includes('--headless')) args = [...args, '--headless'];

  const [cmd, ...pre] = python;
  const script = path.resolve(__dirname, '..', 'ml-core', 'start.py');
  const child = spawn(cmd, [...pre, '-u', script, ...args], { stdio: 'inherit' });
  child.on('error', (err) => fail(`Failed to start Python: ${err.message}`));
  child.on('exit', (code, signal) => {
    if (code === null) fail(`Analysis terminated by signal ${signal}`);
    process.exit(code);
  });
}

if (!command || command === '--help' || command === '-h') {
  console.log(HELP);
} else if (command === 'analyze') {
  analyze(rest);
} else if (command === 'setup-ml') {
  if (!require('./scripts/setup-ml').main()) process.exit(1);
} else {
  console.log(`Unknown command: ${command}\nUse --help to see available commands.`);
  process.exit(1);
}
