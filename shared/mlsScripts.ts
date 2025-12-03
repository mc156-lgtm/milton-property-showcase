/**
 * MLS Widget Scripts Configuration
 * 
 * Contains the exact IDX Broker widget script tags from the CSV for each neighborhood.
 * Scripts are inserted directly into the DOM to load MLS property listings.
 */

export interface MLSScripts {
  /** REBNY MLS widget script HTML */
  rebnyScript?: string;
  
  /** OneKey MLS widget script HTML (uses either manNyNeighborhood or cityName parameter) */
  onekeyScript?: string;
}

/**
 * Mapping of neighborhood slugs to their MLS widget scripts
 */
export const mlsScripts: Record<string, MLSScripts> = {
  'riverdale': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Riverdale;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Riverdale;\"></script>",
  },
  'bay-ridge': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Bay Ridge;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Bay Ridge;\"></script>",
  },
  'bedford-stuyvesant': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Bedford Stuyvesant;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Bedford-Stuyvesant;\"></script>",
  },
  'bensonhurst': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Bensonhurst;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Bensonhurst;\"></script>",
  },
  'brooklyn-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Brooklyn Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Brooklyn Heights;\"></script>",
  },
  'bushwick': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Bushwick;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Bushwick;\"></script>",
  },
  'crown-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Crown Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Crown Heights;\"></script>",
  },
  'dumbo': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:DUMBO;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Dumbo;\"></script>",
  },
  'fort-greene': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Fort Greene;\"></script>",
  },
  'greenpoint': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Greenpoint;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Greenpoint;\"></script>",
  },
  'park-slope': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Park Slope;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Park Slope;\"></script>",
  },
  'prospect-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Prospect Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Prospect Heights;\"></script>",
  },
  'sunset-park': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Sunset Park;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Sunset Park;\"></script>",
  },
  'williamsburg': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Williamsburg;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Williamsburg;\"></script>",
  },
  'battery-park-city': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Battery Park City;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Battery Park City;\"></script>",
  },
  'central-harlem': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Central Harlem;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Central Harlem;\"></script>",
  },
  'chelsea': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Chelsea;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Chelsea;\"></script>",
  },
  'east-harlem': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:East Harlem;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:East Harlem;\"></script>",
  },
  'east-village': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:East Village;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:East Village;\"></script>",
  },
  'financial-district': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Financial District;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Financial District;\"></script>",
  },
  'gramercy-park': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Gramercy Park;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Gramercy Park;\"></script>",
  },
  'greenwich-village': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Greenwich Village;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Greenwich Village;\"></script>",
  },
  'harlem': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Harlem;\"></script>",
  },
  'inwood': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Inwood;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Inwood;\"></script>",
  },
  'midtown': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Midtown;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Midtown;\"></script>",
  },
  'soho': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:SoHo;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Soho;\"></script>",
  },
  'tribeca': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:TriBeCa;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Tribeca;\"></script>",
  },
  'upper-east-side': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Upper East Side;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Upper East Side;\"></script>",
  },
  'upper-west-side': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Upper West Side;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Upper West Side;\"></script>",
  },
  'washington-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Washington Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Washington Heights;\"></script>",
  },
  'west-harlem': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:West Harlem;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:West Harlem;\"></script>",
  },
  'west-village': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:West Village;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:West Village;\"></script>",
  },
  'astoria': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Astoria;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Astoria;\"></script>",
  },
  'bayside': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Bayside;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Bayside;\"></script>",
  },
  'elmhurst': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Elmhurst;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Elmhurst;\"></script>",
  },
  'flushing': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Flushing;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Flushing;\"></script>",
  },
  'forest-hills': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Forest Hills;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Forest Hills;\"></script>",
  },
  'jackson-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Jackson Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Jackson Heights;\"></script>",
  },
  'kew-gardens': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Kew Gardens;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Kew Gardens;\"></script>",
  },
  'long-island-city': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Long Island City;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Long Island City;\"></script>",
  },
  'rego-park': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Rego Park;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Rego Park;\"></script>",
  },
  'sunnyside': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Sunnyside;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Sunnyside;\"></script>",
  },
  'woodside': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Woodside;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Woodside;\"></script>",
  },
  'kips-bay': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Kips Bay;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Kips Bay;\"></script>",
  },
  'murray-hill': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Murray Hill;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Murray Hill;\"></script>",
  },
  'carnegie-hill': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Carnegie Hill;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Carnegie Hill;\"></script>",
  },
  'lenox-hill': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Lenox Hill;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Lenox Hill;\"></script>",
  },
  'yorkville': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Yorkville;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Yorkville;\"></script>",
  },
  
  // BRONX NEIGHBORHOODS
  'schuylerville': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Schuylerville;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Schuylerville;\"></script>",
  },
  'spuyten-duyvil': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Spuyten Duyvil;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Spuyten Duyvil;\"></script>",
  },
  'throgs-neck': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Throgs Neck;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Throgs Neck;\"></script>",
  },
  
  // BROOKLYN NEIGHBORHOODS
  'carroll-gardens': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Carroll Gardens;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Carroll Gardens;\"></script>",
  },
  'cobble-hill': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Cobble Hill;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Cobble Hill;\"></script>",
  },
  'prospect-lefferts-gardens': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Prospect Lefferts Gardens;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Prospect Lefferts Gardens;\"></script>",
  },
  'prospect-park-south': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Prospect Park South;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Prospect Park South;\"></script>",
  },
  'vinegar-hill': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Vinegar Hill;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Vinegar Hill;\"></script>",
  },
  
  // MANHATTAN NEIGHBORHOODS
  'chinatown': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Chinatown;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Chinatown;\"></script>",
  },
  'hamilton-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Hamilton Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Hamilton Heights;\"></script>",
  },
  'hudson-heights': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Hudson Heights;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Hudson Heights;\"></script>",
  },
  'hudson-yards': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Hudson Yards;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Hudson Yards;\"></script>",
  },
  'south-harlem': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:South Harlem;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:South Harlem;\"></script>",
  },
  'sutton-place': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Sutton Place;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763073519679\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;a_manNyNeighborhood:Sutton Place;\"></script>",
  },
  
  // QUEENS NEIGHBORHOODS
  'ridgewood': {
    rebnyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074584182\" data-filters=\"idxID:c566;pt:1;ccz:city;srt:pra;amin_photocount:1;a_subdivision:Ridgewood;\"></script>",
    onekeyScript: "<script src=\"https://idxaddons.com/addon/dynamicwidget/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/\" id=\"dynamic-widget-script-1763074367847\" data-filters=\"idxID:c056;pt:1;ccz:city;srt:pra;amin_photocount:1;a_cityName:Ridgewood;\"></script>",
  },
};

/**
 * Check if a neighborhood has MLS widgets configured
 */
export function hasMLSWidgets(slug: string): boolean {
  return slug in mlsScripts;
}

/**
 * Get MLS widget scripts for a neighborhood
 */
export function getMLSScripts(slug: string): MLSScripts | null {
  return mlsScripts[slug] || null;
}

/**
 * Get all neighborhoods with MLS widgets
 */
export function getNeighborhoodsWithMLS(): string[] {
  return Object.keys(mlsScripts);
}
