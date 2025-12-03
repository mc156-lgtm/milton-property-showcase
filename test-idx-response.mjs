const apiKey = process.env.IDX_BROKER_API_KEY;

const url = 'https://api.idxbroker.com/clients/featured';
const response = await fetch(url, {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'accesskey': apiKey || '',
    'outputtype': 'json',
  }
});

const json = await response.json();
console.log('Full response structure:');
console.log(JSON.stringify(json, null, 2));

if (json.data) {
  const firstPropertyKey = Object.keys(json.data)[0];
  if (firstPropertyKey) {
    console.log('\n\nFirst property structure:');
    console.log(JSON.stringify(json.data[firstPropertyKey], null, 2));
  }
}
