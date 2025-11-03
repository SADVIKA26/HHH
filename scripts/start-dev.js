#!/usr/bin/env node
const { spawn } = require('child_process');
const os = require('os');

const isWin = process.platform === 'win32';

if (isWin) {
  // Use PowerShell script
  const cmd = 'powershell';
  const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', './scripts/start-dev.ps1'];
  const p = spawn(cmd, args, { stdio: 'inherit', shell: false });
  p.on('exit', code => process.exit(code));
  p.on('error', err => { console.error(err); process.exit(1); });
} else {
  // Use bash script
  const cmd = 'bash';
  const args = ['./scripts/start-dev.sh'];
  const p = spawn(cmd, args, { stdio: 'inherit', shell: false });
  p.on('exit', code => process.exit(code));
  p.on('error', err => { console.error(err); process.exit(1); });
}
