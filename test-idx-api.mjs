const apiKey = process.env.IDX_BROKER_API_KEY;
console.log('API Key exists:', !!apiKey);
console.log('API Key length:', apiKey?.length || 0);
console.log('API Key first 10 chars:', apiKey?.substring(0, 10) || 'N/A');

// Test API request
const url = 'https://api.idxbroker.com/clients/featured';
const response = await fetch(url, {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'accesskey': apiKey || '',
    'outputtype': 'json',
  }
});

console.log('\nResponse status:', response.status);
console.log('Response headers:', Object.fromEntries(response.headers.entries()));

const text = await response.text();
console.log('\nResponse body (first 500 chars):', text.substring(0, 500));
