const apiKey = process.env.IDX_BROKER_API_KEY;

const url = 'https://api.idxbroker.com/clients/featured';
const response = await fetch(url, {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'accesskey': apiKey || '',
    'outputtype': 'json',
  }
});

console.log('Status:', response.status);
const text = await response.text();
console.log('\nFull response:');
console.log(text);

// Try to parse as JSON
try {
  const json = JSON.parse(text);
  console.log('\nParsed JSON structure:');
  console.log(JSON.stringify(json, null, 2).substring(0, 2000));
} catch (e) {
  console.log('Failed to parse as JSON');
}
