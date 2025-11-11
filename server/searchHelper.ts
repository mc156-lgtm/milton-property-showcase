/**
 * Search helper for AI to look up real-time information
 * Provides walk scores, transit distances, and other location data
 */

import { ENV } from './_core/env';

export async function searchOnline(query: string): Promise<string> {
  console.log('[searchOnline] Starting search for query:', query);
  console.log('[searchOnline] API URL:', `${ENV.forgeApiUrl}/v1/omni_search`);
  try {
    const response = await fetch(`${ENV.forgeApiUrl}/v1/omni_search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ENV.forgeApiKey}`,
      },
      body: JSON.stringify({
        query,
        search_type: 'info',
        max_results: 5,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[searchOnline] Search failed:', response.status, response.statusText, errorText);
      return `Search failed: ${response.statusText} - ${errorText}`;
    }

    const data = await response.json();
    
    // Extract relevant information from search results
    if (data.results && data.results.length > 0) {
      const summaries = data.results.map((result: any, index: number) => {
        return `${index + 1}. ${result.title || 'Result'}\n${result.snippet || result.description || 'No description'}`;
      }).join('\n\n');
      
      return summaries;
    }
    
    return 'No results found';
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    return `Search error: ${errorMsg}`;
  }
}
