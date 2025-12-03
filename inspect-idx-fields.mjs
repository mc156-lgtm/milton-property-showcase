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

if (json.data) {
  const firstPropertyKey = Object.keys(json.data)[0];
  if (firstPropertyKey) {
    const prop = json.data[firstPropertyKey];
    console.log('Top-level fields:');
    console.log(Object.keys(prop).sort());
    
    if (prop.advanced) {
      console.log('\nFields in "advanced" object:');
      console.log(Object.keys(prop.advanced).sort());
    }
    
    console.log('\nLooking for price-related fields:');
    const allFields = { ...prop, ...(prop.advanced || {}) };
    Object.keys(allFields).forEach(key => {
      if (key.toLowerCase().includes('price') || key.toLowerCase().includes('list')) {
        console.log(`  ${key}: ${allFields[key]}`);
      }
    });
  }
}
