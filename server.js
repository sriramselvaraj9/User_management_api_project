const express = require('express');
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 User Management API - Server Running');
  console.log('='.repeat(60));
  console.log(`\n📱 UI Dashboard:  http://localhost:${PORT}`);
  console.log(`🔌 API Endpoint:  http://localhost:${PORT}/users`);
  console.log(`\n✅ Status: READY`);
  console.log(`⏹️  Press Ctrl+C to stop\n`);
  console.log('='.repeat(60) + '\n');
});
