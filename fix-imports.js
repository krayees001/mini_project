/**
 * Fix Imports Script
 * This script removes version numbers from package imports in UI components
 * Run with: node fix-imports.js
 */

const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'components', 'ui');

// Get all .tsx files in components/ui directory
const files = fs.readdirSync(componentsDir).filter(file => file.endsWith('.tsx'));

console.log(`Found ${files.length} files to process...\n`);

let totalFixed = 0;

files.forEach(file => {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  
  // Fix @radix-ui imports (remove @version)
  content = content.replace(/@radix-ui\/([\w-]+)@[\d.]+/g, '@radix-ui/$1');
  
  // Fix lucide-react imports (remove @version)
  content = content.replace(/lucide-react@[\d.]+/g, 'lucide-react');
  
  // Fix class-variance-authority imports (remove @version)
  content = content.replace(/class-variance-authority@[\d.]+/g, 'class-variance-authority');
  
  // Fix sonner imports (remove @version)
  content = content.replace(/sonner@[\d.]+/g, 'sonner');
  
  // Fix other common versioned imports
  content = content.replace(/"([^"@]+)@[\d.]+"/g, '"$1"');
  
  // Only write if changes were made
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Fixed: ${file}`);
    totalFixed++;
  }
});

console.log(`\n✅ Done! Fixed ${totalFixed} files.`);
console.log('\nNext steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm run electron:build:win');
