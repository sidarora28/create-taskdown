#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Colors for terminal
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  white: '\x1b[37m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  red: '\x1b[31m'
};

function log(message, color = 'reset') {
  console.log(colors[color] + message + colors.reset);
}

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(colors.cyan + prompt + colors.reset, resolve);
  });
}

async function create() {
  console.clear();
  log('╔══════════════════════════════════════╗', 'bright');
  log('║   Create Taskdown - One Command      ║', 'bright');
  log('║   Markdown-first task management     ║', 'bright');
  log('╚══════════════════════════════════════╝', 'bright');
  console.log();

  // Get directory name
  const defaultName = 'taskdown';
  const dirName = await question(`Project directory name (default: ${defaultName}): `);
  const projectDir = dirName.trim() || defaultName;
  const targetPath = path.join(process.cwd(), projectDir);

  // Check if directory exists
  if (fs.existsSync(targetPath)) {
    log(`❌ Directory "${projectDir}" already exists`, 'red');
    log('   Choose a different name or delete the existing directory', 'yellow');
    process.exit(1);
  }

  console.log();
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  log('📦 Downloading Taskdown...', 'blue');
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  console.log();

  log('Cloning from GitHub...', 'yellow');
  log('(Getting the latest version of Taskdown)', 'yellow');
  console.log();

  try {
    // Clone the repository
    execSync(`git clone --depth 1 https://github.com/sidarora28/taskdown.git "${targetPath}"`, {
      stdio: 'inherit'
    });

    // Remove .git directory (user doesn't need git history)
    const gitDir = path.join(targetPath, '.git');
    if (fs.existsSync(gitDir)) {
      fs.rmSync(gitDir, { recursive: true, force: true });
    }

    console.log();
    log('✓ Taskdown downloaded successfully!', 'green');
    console.log();

  } catch (error) {
    log('❌ Failed to download Taskdown', 'red');
    log('   Make sure you have git installed and internet connection', 'yellow');
    process.exit(1);
  }

  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  log('📦 Installing dependencies...', 'blue');
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  console.log();

  log('Running npm install...', 'yellow');
  log('(This installs express, cors, and dotenv)', 'yellow');
  console.log();

  try {
    execSync('npm install', {
      cwd: targetPath,
      stdio: 'inherit'
    });

    console.log();
    log('✓ Dependencies installed!', 'green');
    console.log();

  } catch (error) {
    log('❌ Failed to install dependencies', 'red');
    log('   Try running "npm install" manually in the project directory', 'yellow');
    process.exit(1);
  }

  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  log('🎉 Taskdown created successfully!', 'green');
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
  console.log();

  log('Next steps:', 'bright');
  console.log();
  log('1. Navigate to your project:', 'cyan');
  console.log(colors.white + `   cd ${projectDir}` + colors.reset);
  console.log();
  log('2. Run the setup wizard:', 'cyan');
  console.log(colors.white + '   npm run setup' + colors.reset);
  console.log();
  log('3. Or start immediately:', 'cyan');
  console.log(colors.white + '   npm start' + colors.reset);
  console.log();

  const runSetup = await question('Run setup wizard now? (y/n): ');

  if (runSetup.toLowerCase() === 'y') {
    console.log();
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
    log('🚀 Starting setup wizard...', 'blue');
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'cyan');
    console.log();

    rl.close();

    try {
      execSync('npm run setup', {
        cwd: targetPath,
        stdio: 'inherit'
      });
    } catch (error) {
      // Setup was interrupted or failed, that's ok
      console.log();
      log('Setup interrupted. You can run it later with:', 'yellow');
      log(`   cd ${projectDir} && npm run setup`, 'white');
    }
  } else {
    console.log();
    log('Perfect! When you\'re ready:', 'green');
    log(`   cd ${projectDir}`, 'white');
    log('   npm run setup', 'white');
    console.log();
    rl.close();
  }
}

// Handle errors gracefully
process.on('uncaughtException', (err) => {
  log('❌ Error: ' + err.message, 'red');
  process.exit(1);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log();
  log('Installation cancelled', 'yellow');
  process.exit(0);
});

create().catch(err => {
  log('❌ Error: ' + err.message, 'red');
  process.exit(1);
});
