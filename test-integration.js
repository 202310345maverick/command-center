const fs = require('fs');
const path = require('path');

console.log('🔍 Testing Integration Status...\n');

function findPageFiles(dir) {
  const pages = [];
  
  function scanDirectory(currentPath) {
    const items = fs.readdirSync(currentPath);
    
    for (const item of items) {
      const itemPath = path.join(currentPath, item);
      const stat = fs.statSync(itemPath);
      
      if (stat.isDirectory()) {
        scanDirectory(itemPath);
      } else if (item === 'page.tsx') {
        pages.push(itemPath);
      }
    }
  }
  
  scanDirectory(dir);
  return pages;
}

const appDir = path.join(process.cwd(), 'app');
const pageFiles = findPageFiles(appDir);

console.log(`Found ${pageFiles.length} page components\n`);

const results = [];

pageFiles.forEach(pagePath => {
  const relativePath = path.relative(process.cwd(), pagePath);
  const content = fs.readFileSync(pagePath, 'utf8');
  
  const hasMetadata = content.includes('export const metadata');
  const hasSuspense = content.includes('<Suspense');
  const hasDynamic = content.includes('export const dynamic') || content.includes('export const revalidate');
  const usesLazy = content.includes('Lazy') && content.includes('import');
  
  results.push({
    page: relativePath.replace('/page.tsx', ''),
    metadata: hasMetadata,
    suspense: hasSuspense,
    dynamic: hasDynamic,
    lazy: usesLazy
  });
});

// Display results
console.log('📊 PAGE INTEGRATION STATUS:\n');

results.forEach(result => {
  console.log(`📄 ${result.page}`);
  console.log(`   ${result.metadata ? '✅' : '❌'} SEO Metadata`);
  console.log(`   ${result.suspense ? '✅' : '❌'} Suspense/Lazy Loading`);
  console.log(`   ${result.dynamic ? '✅' : '❌'} Data Strategy`);
  console.log(`   ${result.lazy ? '✅' : '❌'} Uses Lazy Components`);
  console.log('');
});

// Summary
const total = results.length;
const metadataCount = results.filter(r => r.metadata).length;
const suspenseCount = results.filter(r => r.suspense).length;
const dynamicCount = results.filter(r => r.dynamic).length;
const lazyCount = results.filter(r => r.lazy).length;

console.log('📈 SUMMARY:');
console.log(`   Pages with SEO: ${metadataCount}/${total} (${Math.round(metadataCount/total*100)}%)`);
console.log(`   Pages with Suspense: ${suspenseCount}/${total} (${Math.round(suspenseCount/total*100)}%)`);
console.log(`   Pages with Data Strategy: ${dynamicCount}/${total} (${Math.round(dynamicCount/total*100)}%)`);
console.log(`   Pages using Lazy Components: ${lazyCount}/${total} (${Math.round(lazyCount/total*100)}%)`);

// Recommendations
console.log('\n🎯 RECOMMENDATIONS:');
if (metadataCount < total) {
  console.log('   • Add metadata exports to remaining pages');
}
if (suspenseCount < total) {
  console.log('   • Add Suspense boundaries for better UX');
}
if (dynamicCount < total) {
  console.log('   • Define data fetching strategies for all pages');
}
if (lazyCount < total) {
  console.log('   • Convert heavy components to lazy loading');
}

if (metadataCount === total && suspenseCount === total && dynamicCount === total) {
  console.log('\n🎉 ALL PAGES FULLY INTEGRATED!');
} else {
  console.log(`\n🔄 ${total - metadataCount} pages need SEO metadata`);
  console.log(`   ${total - suspenseCount} pages need Suspense boundaries`);
  console.log(`   ${total - dynamicCount} pages need data strategies`);
}
