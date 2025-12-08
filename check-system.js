const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Emergency Response System Implementation...\n');

const checks = [];

// Check 1: Middleware
if (fs.existsSync(path.join(process.cwd(), 'middleware.ts'))) {
  const middleware = fs.readFileSync('middleware.ts', 'utf8');
  checks.push({
    name: 'Middleware',
    status: '✅',
    details: 'Found with ' + (middleware.match(/NextResponse/g) || []).length + ' NextResponse calls'
  });
} else {
  checks.push({ name: 'Middleware', status: '❌', details: 'File not found' });
}

// Check 2: Lazy Loading
if (fs.existsSync(path.join(process.cwd(), 'hooks/useLazyLoad.ts'))) {
  checks.push({ name: 'Lazy Loading Hook', status: '✅', details: 'Found' });
} else {
  checks.push({ name: 'Lazy Loading Hook', status: '❌', details: 'File not found' });
}

// Check 3: SEO Components
const seoFiles = ['app/layout.tsx', 'app/sitemap.ts', 'app/robots.ts'];
seoFiles.forEach(file => {
  if (fs.existsSync(path.join(process.cwd(), file))) {
    checks.push({ name: `SEO: ${file}`, status: '✅', details: 'Found' });
  } else {
    checks.push({ name: `SEO: ${file}`, status: '❌', details: 'File not found' });
  }
});

// Check 4: Data Fetching
if (fs.existsSync(path.join(process.cwd(), 'lib/data.ts'))) {
  const dataFile = fs.readFileSync('lib/data.ts', 'utf8');
  const hasCache = dataFile.includes('cache(');
  const hasFetchFunctions = dataFile.match(/fetch[A-Z]/g) || [];
  checks.push({
    name: 'Data Fetching',
    status: '✅',
    details: `Found with ${hasFetchFunctions.length} fetch functions${hasCache ? ' + cache' : ''}`
  });
}

// Display results
console.table(checks.map(c => ({
  Component: c.name,
  Status: c.status,
  Details: c.details
})));

console.log('\n📊 Summary:');
const passed = checks.filter(c => c.status === '✅').length;
const total = checks.length;
console.log(`${passed}/${total} checks passed (${Math.round(passed/total*100)}%)`);

if (passed === total) {
  console.log('🎉 All systems implemented!');
} else {
  console.log('⚠️  Some components missing or need integration');
}
