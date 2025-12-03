const apiKey = process.env.IDX_BROKER_API_KEY;

// Test different endpoints
const endpoints = [
  'clients/properties',
  'clients/search',
  'clients/sold',
  'partners/properties',
];

for (const endpoint of endpoints) {
  const url = `https://api.idxbroker.com/${endpoint}`;
  console.log(`\nTesting: ${url}`);
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'accesskey': apiKey || '',
      'outputtype': 'json',
    }
  });

  console.log('Status:', response.status);
  const text = await response.text();
  console.log('Response (first 200 chars):', text.substring(0, 200));
}
