#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎵 Spotify Clone Setup Verification\n');

// Check if all required directories exist
const requiredDirs = [
  'client',
  'server',
  'client/src',
  'client/src/components',
  'server/models',
  'server/routes'
];

console.log('📁 Checking directory structure...');
let dirCheckPassed = true;

requiredDirs.forEach(dir => {
  if (fs.existsSync(path.join(__dirname, dir))) {
    console.log(`   ✅ ${dir}`);
  } else {
    console.log(`   ❌ ${dir} - MISSING`);
    dirCheckPassed = false;
  }
});

// Check if package.json files exist
const packageFiles = [
  'package.json',
  'client/package.json',
  'server/package.json'
];

console.log('\n📦 Checking package.json files...');
let packageCheckPassed = true;

packageFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
    packageCheckPassed = false;
  }
});

// Check if key files exist
const keyFiles = [
  'README.md',
  'SETUP.md',
  'client/src/App.tsx',
  'client/src/index.tsx',
  'client/tailwind.config.js',
  'server/server.js',
  'server/seedData.js',
  'server/.env'
];

console.log('\n📄 Checking key files...');
let fileCheckPassed = true;

keyFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
    fileCheckPassed = false;
  }
});

// Check node_modules
console.log('\n📚 Checking dependencies...');
const nodeModulesDirs = [
  'node_modules',
  'client/node_modules',
  'server/node_modules'
];

let depsCheckPassed = true;
nodeModulesDirs.forEach(dir => {
  if (fs.existsSync(path.join(__dirname, dir))) {
    console.log(`   ✅ ${dir}`);
  } else {
    console.log(`   ❌ ${dir} - Run 'npm run install-all'`);
    depsCheckPassed = false;
  }
});

// Final result
console.log('\n' + '='.repeat(50));

if (dirCheckPassed && packageCheckPassed && fileCheckPassed) {
  console.log('🎉 Setup verification PASSED!');
  console.log('\nNext steps:');
  console.log('1. Set up your environment variables (.env files)');
  console.log('2. Start MongoDB');
  console.log('3. Run: cd server && node seedData.js');
  console.log('4. Run: npm run dev');
  console.log('\nRead SETUP.md for detailed instructions!');
} else {
  console.log('❌ Setup verification FAILED!');
  console.log('\nPlease check the missing files/directories above.');
}

if (!depsCheckPassed) {
  console.log('\n💡 To install dependencies, run: npm run install-all');
}

console.log('\n🎵 Happy coding!');