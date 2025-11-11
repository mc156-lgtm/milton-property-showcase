// Test the search API directly

const API_URL = process.env.BUILT_IN_FORGE_API_URL || 'https://forge.manus.ai';
const API_KEY = process.env.BUILT_IN_FORGE_API_KEY;

console.log('Testing search API...');
console.log('API URL:', `${API_URL}/v1/omni_search`);
console.log('API KEY exists:', !!API_KEY);

const testSearch = async () => {
  try {
    const response = await fetch(`${API_URL}/omni_search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        query: '2 bedroom rent prices in harlem nyc',
        search_type: 'info',
        max_results: 5,
      }),
    });

    console.log('\nResponse status:', response.status);
    console.log('Response status text:', response.statusText);
    
    const data = await response.json();
    console.log('\nResponse data:', JSON.stringify(data, null, 2));
    
    if (data.results && data.results.length > 0) {
      console.log('\n✅ Success! Found', data.results.length, 'results');
      data.results.forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.title || 'Result'}`);
        console.log(`   ${result.snippet || result.description || 'No description'}`);
      });
    } else {
      console.log('\n❌ No results found');
    }
  } catch (error) {
    console.error('\n❌ Error:', error);
  }
};

testSearch();
