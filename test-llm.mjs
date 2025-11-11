// Node 18+ has native fetch

const API_URL = process.env.BUILT_IN_FORGE_API_URL || 'https://forge.manus.im';
const API_KEY = process.env.BUILT_IN_FORGE_API_KEY;

console.log('API URL:', API_URL);
console.log('API KEY exists:', !!API_KEY);

const testMessage = async () => {
  try {
    const response = await fetch(`${API_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: 'Say hello!' }
        ],
        max_tokens: 100
      }),
    });

    console.log('Response status:', response.status);
    
    const data = await response.json();
    console.log('Response data:', JSON.stringify(data, null, 2));
    
    if (data.choices && data.choices[0]) {
      console.log('\n✅ Success! Message:', data.choices[0].message.content);
    } else {
      console.log('\n❌ No choices in response');
    }
  } catch (error) {
    console.error('❌ Error:', error);
  }
};

testMessage();
