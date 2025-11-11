const canvaClientId = process.env.CANVA_CLIENT_ID;
const canvaClientSecret = process.env.CANVA_CLIENT_SECRET;

console.log('CANVA_CLIENT_ID:', canvaClientId);
console.log('CANVA_CLIENT_SECRET exists:', !!canvaClientSecret);
console.log('CANVA_CLIENT_SECRET length:', canvaClientSecret?.length);
