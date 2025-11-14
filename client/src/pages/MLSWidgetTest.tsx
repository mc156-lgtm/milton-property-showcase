import { useEffect, useRef } from 'react';

/**
 * Minimal test page to debug IDX Broker widget loading in React
 * This mimics the exact structure of the working static HTML
 */
export default function MLSWidgetTest() {
  const rebnyRef = useRef<HTMLDivElement>(null);
  const onekeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // REBNY widget script
    const rebnyScript = document.createElement('script');
    rebnyScript.src = 'https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/';
    rebnyScript.id = 'dynamic-widget-script-rebny-test';
    rebnyScript.setAttribute('data-filters', 'idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Chelsea;');
    
    // OneKey widget script
    const onekeyScript = document.createElement('script');
    onekeyScript.src = 'https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/';
    onekeyScript.id = 'dynamic-widget-script-onekey-test';
    onekeyScript.setAttribute('data-filters', 'idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Chelsea;');
    
    // Append scripts to document body (not to refs)
    document.body.appendChild(rebnyScript);
    document.body.appendChild(onekeyScript);
    
    console.log('[MLS Test] Scripts appended to body');
    
    // Cleanup
    return () => {
      if (document.body.contains(rebnyScript)) {
        document.body.removeChild(rebnyScript);
      }
      if (document.body.contains(onekeyScript)) {
        document.body.removeChild(onekeyScript);
      }
    };
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>MLS Widget Test Page</h1>
      
      <h2>REBNY MLS Test</h2>
      <div ref={rebnyRef} id="rebny-widget" style={{ minHeight: '400px', border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
        Waiting for REBNY widget...
      </div>
      
      <h2>OneKey MLS Test</h2>
      <div ref={onekeyRef} id="onekey-widget" style={{ minHeight: '400px', border: '1px solid #ccc', padding: '10px' }}>
        Waiting for OneKey widget...
      </div>
    </div>
  );
}
