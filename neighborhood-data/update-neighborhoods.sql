-- Update neighborhood descriptions with Gemini content

-- Generated from cleaned, compliance-audited content

-- Schema: description (text), features (JSON), demographics (JSON), transit (JSON)



UPDATE neighborhoods SET
    description = 'A classic, affluent residential neighborhood known for pre-war architecture, cultural proximity, and large family-sized apartments.',
    features = '{"housing": "Heavily dominated by desirable pre-war co-op buildings, requiring strict board approval and high liquid assets.[3]", "vibe": "Cultured, and highly residential, offering a distinguished and stable community feel adjacent to Central Park.", "commuteTime": "15\u201325"}',
    demographics = NULL,
    transit = '{"description": "Excellent connectivity via the 1, 2, 3 (express/local) and B, C (local) subway lines. Commute to Midtown: 15\u201325 minutes.", "commuteTime": "15\u201325"}',
    schools = NULL
WHERE name = 'Upper West Side';

UPDATE neighborhoods SET
    description = 'A globally recognized center of establishedluxury, defined by grand avenues, museum access, and co-op buildings.',
    features = '{"housing": "Predominantly luxury co-ops along Fifth and Park Avenues, many requiring high cash purchases and exceptional financial profiles.", "vibe": "Elegant, formal, and with a high concentration of institutional wealth and historic prestige.", "commuteTime": "10\u201320"}',
    demographics = NULL,
    transit = '{"description": "Served by the 4, 5, 6 subway lines and the newer Second Avenue Subway (Q line). Commute to Midtown: 10\u201320 minutes.", "commuteTime": "10\u201320"}',
    schools = NULL
WHERE name = 'Upper East Side';

UPDATE neighborhoods SET
    description = 'A creative and high-end neighborhood featuring historic industrial lofts, numerous art galleries, and modern residential high-rises.',
    features = '{"housing": "Mixed stock including historic co-ops, renovated lofts, and new luxury condos. New condo developments are subject to the progressive Mansion Tax on purchases over $1 million.[6]", "vibe": "Industrial chic, and energetic, defined by its world-class cultural institutions and high-end residential towers.", "commuteTime": "10\u201320"}',
    demographics = NULL,
    transit = '{"description": "Excellent transit and central location via the A, C, E, L, 1, 2, and 3 subway lines. Commute to Midtown: 10\u201320 minutes.", "commuteTime": "10\u201320"}',
    schools = NULL
WHERE name = 'Chelsea';

UPDATE neighborhoods SET
    description = 'A historic cultural neighborhood anchored by Washington Square Park and NYU, characterized by low-rise historic residential architecture.',
    features = '{"housing": "Highly desirable and restricted low-rise rental buildings and co-ops; prices reflect extreme scarcity.", "vibe": "Highly sought-after, balancing its historic, artistic roots with high modern affluence and a perpetual buzz of activity.", "commuteTime": "10\u201320"}',
    demographics = NULL,
    transit = '{"description": "Near-perfect walkability [7]; excellent subway access via A, B, C, D, E, F, M, N, Q, R, W, 1, 6 lines. Commute to Midtown: 10\u201320 minutes.", "commuteTime": "10\u201320"}',
    schools = NULL
WHERE name = 'Greenwich Village';

UPDATE neighborhoods SET
    description = 'A low-density, ultra-luxury loft market featuring converted industrial buildings and high-net-worth residents.',
    features = '{"housing": "Dominated by luxury condominium lofts. Sales are highly cash-dominant (approx. 65% of new contracts are cash).[8]", "vibe": "discreet, and expensive, offering a warehouse-luxe aesthetic and proximity to business centers.", "commuteTime": "15\u201325"}',
    demographics = NULL,
    transit = '{"description": "Served by the 1, 2, 3, A, C, and E lines. Quick commute to the Financial District. Commute to Midtown: 15\u201325 minutes.", "commuteTime": "15\u201325"}',
    schools = NULL
WHERE name = 'Tribeca';

UPDATE neighborhoods SET
    description = 'A rapidly developed neighborhood in Lower Manhattan that has transitioned from a business-only center into a 24/7 residential hub. The median sales price in Lower Manhattan increased 21% year-over-year in Q1',
    features = '{"housing": "Predominantly high-rise luxury condo conversions and rentals.", "vibe": "Modern, convenient, and fast-paced, appealing to professionals who value location efficiency and amenity-rich living."}',
    demographics = NULL,
    transit = '{"description": "Highly efficient, transit-rich location [10]; minimal commute time to FiDi and quick access to Midtown via 2, 3, 4, 5, A, C, J, Z, R, W lines.", "commuteTime": null}',
    schools = NULL
WHERE name = 'Financial District (FiDi)';

UPDATE neighborhoods SET
    description = 'A large, historic cultural center undergoing rapid development and offering a range of housing types across its sub-districts.',
    features = '{"housing": "Mix of preserved brownstones, pre-war co-ops, and newer housing developments.", "vibe": "Community-focused and culturally vital, balancing its rich architectural heritage with ongoing revitalization and rising property values.", "commuteTime": "20\u201335"}',
    demographics = NULL,
    transit = '{"description": "Excellent north-south connectivity via the A, B, C, D, 2, 3, 4, and 5 lines. Recognized as an \"easy commute\" to Midtown.[11] Commute to Midtown: 20\u201335 minutes.", "commuteTime": "20\u201335"}',
    schools = NULL
WHERE name = 'Harlem';

UPDATE neighborhoods SET
    description = 'Located in Upper Manhattan, offering relatively lower pricing and a er atmosphere than Downtown neighborhoods.',
    features = '{"housing": "Primarily pre-war co-ops and rentals. Properties classified as \"attached\" single-family homes exist in certain parts of the Bronx/Upper Manhattan.[12]", "vibe": "Residential and community-oriented, offering more space and comparative value further north in the borough.", "commuteTime": "35\u201345"}',
    demographics = NULL,
    transit = '{"description": "Reliable subway service via the A and 1 lines. Commute to Midtown: 35\u201345 minutes.", "commuteTime": "35\u201345"}',
    schools = NULL
WHERE name = 'Washington Heights';

UPDATE neighborhoods SET
    description = 'Brooklyn''s prime luxury market, defined by high-rise residential towers and exceptional desirability due to direct proximity to Manhattan.',
    features = '{"housing": "Dominant market for new luxury condos and rentals; new construction units are subject to the highest closing costs (approx. 6% or more).[14]", "vibe": "Highly fashionable, energetic, and development-heavy, retaining a constant influx of.", "commuteTime": "15\u201330"}',
    demographics = NULL,
    transit = '{"description": "Served by the L, J, M, Z, and G subway lines. Commute to Midtown: 15\u201330 minutes.", "commuteTime": "15\u201330"}',
    schools = NULL
WHERE name = 'Williamsburg';

UPDATE neighborhoods SET
    description = 'A protected historic district known for its elegant brownstones, tree-lined streets, and stunning harbor views.',
    features = '{"housing": "Dominated by highly valuable historic rowhouses and co-ops; single-family homes here are expensive and rare.", "vibe": "Picturesque, sophisticated, and commanding a significant price premium (approx. $1,172 per square foot).[15]", "commuteTime": "20\u201330"}',
    demographics = NULL,
    transit = '{"description": "Highly efficient transit links (2, 3, 4, 5, A, C, R) make it an \"easy commute\" to Midtown.[11] Commute to Midtown: 20\u201330 minutes.", "commuteTime": "20\u201330"}',
    schools = NULL
WHERE name = 'Brooklyn Heights';

UPDATE neighborhoods SET
    description = 'A desirable, family-centric neighborhood renowned for its well-maintained brownstones and bordering Prospect Park.',
    features = '{"housing": "Primarily owner-occupied brownstones and residential co-ops; most residential development here is restricted.", "vibe": "Charming, stable, and highly desirable for families, offering a quintessential Brooklyn residential experience.", "commuteTime": "25\u201335"}',
    demographics = NULL,
    transit = '{"description": "Good access via the B, D, N, Q, R, 2, 3, 4, 5 lines. Commute to Midtown: 25\u201335 minutes.", "commuteTime": "25\u201335"}',
    schools = NULL
WHERE name = 'Park Slope';

UPDATE neighborhoods SET
    description = 'A high-end commercial and residential neighborhood situated beneath the Manhattan and Brooklyn bridges, featuring luxury waterfront housing.',
    features = '{"housing": "Luxury condominium loft conversions, reflecting some of the highest pricing in the borough.", "vibe": "Sleek, modern, and hyper-local, with a focus on tech, design, and spectacular views.", "commuteTime": "20\u201330"}',
    demographics = NULL,
    transit = '{"description": "Served by the A, C, and F subway lines. Commute to Midtown: 20\u201330 minutes.", "commuteTime": "20\u201330"}',
    schools = NULL
WHERE name = 'DUMBO';

UPDATE neighborhoods SET
    description = 'A historic area featuring preserved architecture, strong cultural institutions, and proximity to Atlantic Terminal''s transit hub.',
    features = '{"housing": "A mix of owner-occupied historic rowhouses and larger rental developments.", "vibe": "Cultured, architectural, and dynamic, with a strong blend of historic character and central convenience.", "commuteTime": "25\u201335"}',
    demographics = NULL,
    transit = '{"description": "Excellent multi-line subway access at Atlantic Terminal. Commute to Midtown: 25\u201335 minutes.", "commuteTime": "25\u201335"}',
    schools = NULL
WHERE name = 'Fort Greene';

UPDATE neighborhoods SET
    description = 'A centrally located, neighborhood offering exceptional transit access and bordering cultural institutions.',
    features = '{"housing": "Mix of brownstones, older rentals, and new residential development.", "vibe": "Highly desirable due to its non-linear location value, offering strong convenience and cultural amenities."}',
    demographics = NULL,
    transit = '{"description": "**Exceptional** connectivity (A, C, 2, 3, 4, 5, B, Q) provides one of the easiest commutes to Midtown (30\u201335 minutes).[11]", "commuteTime": null}',
    schools = NULL
WHERE name = 'Prospect Heights';

UPDATE neighborhoods SET
    description = 'A residential neighborhood known for its historic brownstones and unique deep front gardens.',
    features = '{"housing": "Primarily owner-occupied historic rowhouses and \"attached\" homes.[16] Note: Attached properties are ineligible for ADU development under City of Yes zoning.[17]", "vibe": "small-town atmosphere with strong community roots and high-quality local retail.", "commuteTime": "30\u201340"}',
    demographics = NULL,
    transit = '{"description": "Served by the F and G subway lines. Commute to Midtown: 30\u201340 minutes.", "commuteTime": "30\u201340"}',
    schools = NULL
WHERE name = 'Carroll Gardens';

UPDATE neighborhoods SET
    description = 'An well-maintainedhistoric brownstone neighborhood, appealing for its quaint residential feel and proximity to the waterfront.',
    features = '{"housing": "Protected historic townhouses and residential co-ops; prices are exceptionally high.", "vibe": "Charming, and highly residential, similar to Brooklyn Heights but often considered more intimate.", "commuteTime": "25\u201335"}',
    demographics = NULL,
    transit = '{"description": "Served by the F, G, A, C, and R lines, making it an \"easy commute\" to Midtown.[11] Commute to Midtown: 25\u201335 minutes.", "commuteTime": "25\u201335"}',
    schools = NULL
WHERE name = 'Cobble Hill';

UPDATE neighborhoods SET
    description = 'Northernmost Brooklyn neighborhood, rapidly developing along the waterfront with new high-rise residential towers and historic charm.',
    features = '{"housing": "Older housing stock mixed with new luxury waterfront rentals and condos.", "vibe": "Blending industrial roots and a relaxed residential calm with continuous, modern waterfront development.", "commuteTime": "30\u201345"}',
    demographics = NULL,
    transit = '{"description": "Primarily the G subway line; ferry access to Manhattan. Commute to Midtown: 30\u201345 minutes.", "commuteTime": "30\u201345"}',
    schools = NULL
WHERE name = 'Greenpoint';

UPDATE neighborhoods SET
    description = 'A large, culturally rich neighborhood famous for its expansive, historic brownstones. Its submarket saw a median home price appreciation of 99% over a 5-10 year period for properties sold before',
    features = '{"housing": "Predominantly owner-occupied brownstones and \"attached\" rowhouses [16]; investment potential has driven significant price growth.", "vibe": "Grand, historic, and community-driven, experiencing rapid investment and demographic change.", "commuteTime": "30\u201345"}',
    demographics = NULL,
    transit = '{"description": "Served by the A, C, G, J, M, and Z subway lines. Commute to Midtown: 30\u201345 minutes.", "commuteTime": "30\u201345"}',
    schools = NULL
WHERE name = 'Bedford-Stuyvesant (Bed-Stuy)';

UPDATE neighborhoods SET
    description = 'A large, neighborhood known for its strong food scene, diversity, and efficient transit into Manhattan.',
    features = '{"housing": "Mix of pre-war low-rise buildings and newer rental and condo developments.", "vibe": "Bustling, culturally rich, and highly desirable due to its blend of amenities and transit convenience.", "commuteTime": "20\u201330"}',
    demographics = NULL,
    transit = '{"description": "Excellent via the N and W subway lines; recognized as an \"easy commute\" to Midtown.[11] Commute to Midtown: 20\u201330 minutes.", "commuteTime": "20\u201330"}',
    schools = NULL
WHERE name = 'Astoria';

UPDATE neighborhoods SET
    description = 'A high-density, modern residential and commercial center located directly across the East River from Midtown Manhattan.',
    features = '{"housing": "Dominated by luxury condo and rental high-rise towers (new construction).", "vibe": "Sleek, modern, and high-energy, offering minimal commute times at a premium price point (Hunters Point is $1,029 per square foot).[15]"}',
    demographics = NULL,
    transit = '{"description": "**Exceptional** via E, M, 7, G, N, W lines. One of the quickest commutes to Midtown (10\u201320 minutes). Recognized as an \"easy commute\".[11]", "commuteTime": null}',
    schools = NULL
WHERE name = 'Long Island City (LIC)';

UPDATE neighborhoods SET
    description = 'A residential neighborhood famous for its Tudor-style homes and the historic, high-homeownership Forest Hills Gardens section.',
    features = '{"housing": "Strong presence of co-ops and single-family houses. Co-op boards operate here as they do in Manhattan, requiring careful financial vetting.[3]", "vibe": "Highly desirable, offering a distinct suburban feel within the city limits.", "commuteTime": "30\u201345"}',
    demographics = NULL,
    transit = '{"description": "Excellent: E, F, M, R subway lines, plus LIRR station. Commute to Midtown: 30\u201345 minutes.", "commuteTime": "30\u201345"}',
    schools = NULL
WHERE name = 'Forest Hills';

UPDATE neighborhoods SET
    description = 'A major economic and cultural center in Queens, characterized by its high density, retail activity, and status as a critical transit hub.',
    features = '{"housing": "High-rise residential towers, co-ops, and high-density multi-family properties.", "vibe": "Extremely dense, commercially bustling, and fast-paced, serving as a primary regional center.", "commuteTime": "40\u201360"}',
    demographics = NULL,
    transit = '{"description": "Major hub with the 7 subway line terminus and LIRR access. Commute to Midtown: 40\u201360 minutes.", "commuteTime": "40\u201360"}',
    schools = NULL
WHERE name = 'Flushing';

UPDATE neighborhoods SET
    description = 'A neighborhood famous for its well-preserved historic garden apartment co-ops.',
    features = '{"housing": "Large, pre-war co-op buildings centered around interior courtyards.", "vibe": "Historic, dense, and exceptionally known for its strong co-op communities.", "commuteTime": "25\u201340"}',
    demographics = NULL,
    transit = '{"description": "Served by the E, F, M, R, and 7 subway lines at Roosevelt Avenue. Commute to Midtown: 25\u201340 minutes.", "commuteTime": "25\u201340"}',
    schools = NULL
WHERE name = 'Jackson Heights';

UPDATE neighborhoods SET
    description = 'A established residential neighborhood known for its quick, efficient commute into Manhattan, offering relatively lower prices than its immediate neighbors.[15]',
    features = '{"housing": "Primarily low-rise pre-war buildings, co-ops, and rowhouses.", "vibe": "Low-key, practical, and highly valued for location efficiency, providing great access without the luxury price tag of LIC.", "commuteTime": "15\u201325"}',
    demographics = NULL,
    transit = '{"description": "**Very efficient** via the 7 subway line; recognized as an \"easy commute\" to Midtown.[11] Commute to Midtown: 15\u201325 minutes.", "commuteTime": "15\u201325"}',
    schools = NULL
WHERE name = 'Sunnyside';

UPDATE neighborhoods SET
    description = 'A neighborhood straddling the Queens/Brooklyn border, known for its architecturally uniform, preserved "attached" rowhouses.',
    features = '{"housing": "High number of attached rowhouses (two- and three-family buildings) [16]; note that attached lots are excluded from ADU density plans.[17]", "vibe": "Historic and residential, with a growing influence from neighboring Bushwick.", "commuteTime": "35\u201345"}',
    demographics = NULL,
    transit = '{"description": "Served by the M and L subway lines. Commute to Midtown: 35\u201345 minutes.", "commuteTime": "35\u201345"}',
    schools = NULL
WHERE name = 'Ridgewood';

UPDATE neighborhoods SET
    description = 'A highly mid-Queens neighborhood with strong Irish, Filipino, and Latino community representation and good transit options.',
    features = '{"housing": "Mix of residential rentals, co-ops, and small homes.", "vibe": "Dense, commuter-friendly, and culturally.", "commuteTime": "20\u201335"}',
    demographics = NULL,
    transit = '{"description": "Served by the 7 subway line and LIRR station. Commute to Midtown: 20\u201335 minutes.", "commuteTime": "20\u201335"}',
    schools = NULL
WHERE name = 'Woodside';

UPDATE neighborhoods SET
    description = 'A busy, high-density residential and commercial center in Queens, famous for its extreme cultural diversity.',
    features = '{"housing": "Primarily rental apartment buildings and co-ops.", "vibe": "Bustling, commercially active, and defined by its vast array of authentic ethnic food and shopping.", "commuteTime": "30\u201345"}',
    demographics = NULL,
    transit = '{"description": "Served by the E, M, R, and 7 subway lines. Commute to Midtown: 30\u201345 minutes.", "commuteTime": "30\u201345"}',
    schools = NULL
WHERE name = 'Elmhurst';

UPDATE neighborhoods SET
    description = 'A residential neighborhood characterized by large co-op complexes and convenience to central Queens shopping centers.',
    features = '{"housing": "Large, mid-rise co-op and rental apartment buildings.", "vibe": "practical, and highly residential, appealing to families seeking reliable housing options.", "commuteTime": "35\u201350"}',
    demographics = NULL,
    transit = '{"description": "Served by the E, F, M, and R subway lines. Commute to Midtown: 35\u201350 minutes.", "commuteTime": "35\u201350"}',
    schools = NULL
WHERE name = 'Rego Park';

UPDATE neighborhoods SET
    description = 'A leafy, residential neighborhood bordering Forest Park, known for its historic, pre-war co-op architecture.',
    features = '{"housing": "Dominated by co-op apartment buildings and single-family homes.", "vibe": "heavily residential, and convenient for commuters who prefer a er lifestyle.", "commuteTime": "35\u201350"}',
    demographics = NULL,
    transit = '{"description": "Served by the E and F subway lines, plus LIRR station. Commute to Midtown: 35\u201350 minutes.", "commuteTime": "35\u201350"}',
    schools = NULL
WHERE name = 'Kew Gardens';