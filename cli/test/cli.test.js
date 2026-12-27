const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const cliPath = path.resolve(__dirname, '..', 'bin', 'visionix.js');

function runCli(args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    encoding: 'utf8',
    env: process.env,
  });
}

describe('visionix CLI', () => {
  it('shows help and exits successfully', () => {
    const result = runCli(['--help']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /VisionixAI CLI/);
    assert.match(result.stdout, /visionix analyze <video-path>/);
  });

  it('rejects unknown commands', () => {
    const result = runCli(['not-a-real-command']);
    assert.notEqual(result.status, 0);
    assert.match(result.stdout, /Unknown command/);
  });

  it('ships the ML entrypoint used by analyze', () => {
    const startPy = path.resolve(__dirname, '..', 'ml-core', 'start.py');
    assert.equal(fs.existsSync(startPy), true);
  });
});

describe('analyze input handling', () => {
  it('fails when no video is given or the file is missing', () => {
    assert.equal(runCli(['analyze']).status, 1);
    const missing = runCli(['analyze', 'does-not-exist.mp4']);
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /not found/);
  });
});
