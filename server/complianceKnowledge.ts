/**
 * NYC Real Estate Compliance Knowledge Base
 * 
 * Comprehensive guide for Fair Housing Laws, FARE Act, and NYS Real Estate Regulations
 * Last updated: November 2025
 * 
 * Sources:
 * - FARE Act FAQs (REBNY, Rev 8/25)
 * - NYS Housing and Anti-Discrimination Disclosure Form (DOS-2156)
 * - NYS Real Estate Advertising Checklist
 * - 19 NYCRR § 175.25 (Advertising Regulations)
 * - RLS/REBNY Fair Housing Advertising Word and Phrase List
 * - MLS GRID IDX Rules (Updated October 29, 2025)
 * - NYS Real Estate License Law (Article 12-A, January 2024)
 */

export const COMPLIANCE_KNOWLEDGE = {
  
  // ============================================================================
  // FAIR HOUSING ADVERTISING - PROHIBITED WORDS AND PHRASES
  // "Describe the Property – Not the Person's Characteristics"
  // ============================================================================
  
  fairHousingAdvertising: {
    principle: "Describe the Property – Not the Person's Characteristics",
    
    summary: "This word and phrase list is intended as a guideline to assist in complying with Federal, State and local fair housing laws. It is not intended as a complete list of every word or phrase that could violate any law or regulation.",
    
    disclaimer: "This list should not be construed as providing legal advice. It is intended to educate, provide guidance, and make you aware of the important legal obligations concerning fair housing issues as they relate to real estate advertising.",
    
    prohibitedWords: [
      // Race/National Origin
      "able-bodied only", "adult friendly", "adults only", "adults preferred",
      "African Americans friendly", "African Americans only", "African Americans Preferred",
      "American Indian friendly", "American Indian preferred", "American Indian, only",
      "Asian friendly", "Asian preferred",
      "Chicano", "Chinese friendly", "Chinese only", "Chinese preferred",
      "English only",
      "Hispanic",
      "Nationality", "no African American", "no American Indian", "no Asian", "no blind",
      "no Chinese", "no Christian", "no deaf", "no handicapped", "no Hindu", "no Jews",
      "no Mexican(s)", "no Muslim", "No Negro", "no Philippine", "no Polish", "no programs",
      "no Puerto Rican", "no white",
      "non Asian", "non Catholic", "non drinker(s)",
      "Philippine only", "Philippine preferred", "Philippine friendly",
      "Polish only", "Polish preferred", "Puerto Rican",
      "Puerto Rican friendly", "Puerto Rican only", "Puerto Rican preferred",
      "white friendly", "white only", "white preferred",
      
      // Religion
      "Buddhist", "Catholic friendly", "Catholic preferred", "Catholic, only",
      "Christian friendly", "Christian only", "Christian preferred",
      "FEPS", "Hindu only", "Hindu friendly", "Hindu preferred",
      "Islamic", "Jewish", "no Catholic", "no Christian", "no Hindu", "no Jews", "no Muslim",
      "Muslim friendly", "Muslim only", "Muslim preferred",
      
      // Sexual Orientation/Gender Identity
      "gay friendly", "gay(s)", "heterosexual", "Homosexual",
      "lesbian", "lesbian(s)", "LGBTQ", "LINC", "Queer",
      
      // Disability
      "AIDS friendly", "AIDS, no", "blind friendly",
      "cash assistance", "disabled", "disability",
      "no blind", "no crippled", "no deaf", "no handicapped", "no HASA",
      "not suitable for disabled",
      "retarded", "Social Security Insurance", "Transgender",
      
      // Familial Status
      "no children", "one child only", "singles only", "singles preferred",
      
      // Marital Status
      "low income", "married couples", "married only", "married preferred",
      "non married",
      
      // Source of Income
      "no migrant workers", "no Section 8", "no singles",
      "non alcoholics", "non alcoholics preferred",
      "seasonal workers",
      
      // Age
      "citizens only", "single friendly"
    ],
    
    contextDependentWords: {
      description: "The following words MAY be a violation depending on the context it is being used",
      words: [
        "good school",
        "near synagogue",
        "near church",
        "near temple",
        "safe neighborhood"
      ],
      guidance: "These words may imply preference for certain protected characteristics. Use with extreme caution and ensure context is neutral."
    },
    
    note: "This list is NOT all-inclusive. It will be amended when appropriate."
  },
  
  // ============================================================================
  // FARE ACT (Fairness in Apartment Rental Expenses Act)
  // Effective: June 11, 2025
  // ============================================================================
  
  fareAct: {
    summary: "The FARE Act prohibits landlords or their agents from imposing any fee on tenants for rental apartments. Landlords must pay all broker fees.",
    
    keyPrinciples: [
      "Landlords (or their agents) CANNOT charge tenants any fees for rental apartments",
      "Brokers publishing listings are presumed authorized by landlords",
      "Tenants cannot 'opt out' of FARE Act protections",
      "FARE Act does NOT prohibit dual agency",
      "Oral agreements (handshake deals) are still subject to FARE Act"
    ],
    
    rentalListings: {
      standardActive: {
        description: "Listings where landlord offers compensation to tenant's broker",
        rlsSubmission: "Submit as Standard Active listings (eligible for syndication to IDX, VOW, etc.)",
        effectiveDate: "August 1, 2025"
      },
      internetEntire: {
        description: "Listings where landlord does NOT offer compensation to tenant's broker",
        rlsSubmission: "Submit as Internet Entire Listing Display YN = No (non-syndicated)",
        effectiveDate: "Rev 8/25"
      },
      twoRentScenario: {
        question: "Can landlords offer two rent amounts - higher rent where landlord pays broker fees, lower where tenant pays?",
        answer: "With exception of rent-stabilized units, landlords may set any rents. However, offering two rents for same unit may violate FARE Act. Consult counsel before advertising properties with two different rents.",
        revision: "Rev 8/25"
      }
    },
    
    brokerRepresentation: {
      listingBrokerRequirements: {
        question: "Can listing broker refuse showings without tenant representation agreement?",
        answer: "NO. Listing brokers may ASK if tenant broker has representation agreement, but CANNOT require it or refuse showings. Tenant brokers without agreements risk not being compensated.",
        revision: "Rev 8/25"
      },
      agencyDisclosure: "NY State Agency Disclosure Form and Compensation Agreements are essential tools for documenting relationships"
    },
    
    feeDisclosure: {
      timing: [
        "On rental listing: Fees tenant must pay must be conspicuously disclosed (application fees, other pre-lease fees)",
        "Prior to lease signing: Landlords/agents must give tenants itemized written disclosure of ALL fees tenant must pay landlord or any person at landlord's direction"
      ],
      requirements: [
        "Fees must include written description",
        "Tenant must sign itemized disclosure BEFORE signing lease",
        "Landlords/agents must keep signed disclosure for 3 years and give copy to tenant"
      ],
      exclusions: "FARE Act does NOT require disclosure of repair or replacement costs",
      leaseIntegration: "Written fee disclosure may be part of lease (presented prior to signing) or included as rider. Changes to fees require lease amendment."
    },
    
    brokerCompensation: {
      commissionSplitting: {
        question: "Can tenant's broker split commission with listing broker if landlord is not compensating listing broker?",
        answer: "NO. This is prohibited as it could be viewed as landlord's agent collecting fee from tenant.",
        revision: "Rev 8/25"
      },
      tenantPayingBrokerFee: {
        question: "Can tenant pay landlord's broker fee if tenant wants apartment badly?",
        answer: "NO. Tenants cannot opt out of FARE Act protections.",
        revision: "Rev 8/25"
      },
      conditioningRental: {
        question: "Can anyone condition rental on tenant hiring specific broker?",
        answer: "NO. FARE Act prohibits ANYONE from conditioning rental on tenant retaining particular broker, including dual agents. Brokers must inform tenants: 1) not necessary to hire that broker, 2) tenant has choice in whom to hire as broker, or not hire a broker at all.",
        revision: "Rev 8/25"
      }
    },
    
    dualAgency: {
      permitted: true,
      distinction: "NYC DCWP distinguishes dual agency on brokerage vs individual agent levels",
      rules: {
        individualDualAgent: {
          publishing: "If dual agent publishes listing on behalf of landlord, CANNOT collect fee from tenant",
          notPublishing: "If dual agent does NOT publish listing, CAN charge tenant fee (must follow state law and not condition rental on hiring agent)"
        },
        bestPractice: "Use designated agents (landlord has designated agent, tenant has designated agent) with written representation agreements"
      }
    },
    
    landlordProtections: {
      disclaimers: {
        advertising: "Landlords strongly advised to advertise only on their own website, social media, or communication channels under their control",
        brokerPublishing: "If landlord directs broker to publish listing, FARE Act presumes broker is landlord's agent (prohibiting broker from collecting tenant fee)",
        recommendedDisclaimer: "\"This advertisement is for informational purposes only. This advertisement is not intended to create an agency relationship between a real estate licensee and the landlord. The landlord has not hired any broker in connection with the rental of this unit.\""
      },
      courtesyDisclaimer: {
        question: "Does 'Courtesy of BROKER X' disclaimer rebut presumption of landlord authorization?",
        answer: "NO. Broker publishing listing is still presumed authorized by landlord and cannot collect tenant fee. 19 NYCRR § 175.25(b)(2) prohibits advertising property without owner authorization."
      }
    },
    
    pendingTransactions: {
      priorToJune11: "Fees earned and owed prior to June 11, 2025 may still be collected, even after FARE Act effective date",
      revision: "Rev 8/25"
    },
    
    voucherPrograms: {
      status: "Still seeking guidance from DCWP on applicability of FARE Act to placement of voucher recipients in rental housing",
      revision: "Rev 8/25"
    }
  },
  
  // ============================================================================
  // FAIR HOUSING LAWS
  // Federal, State, and Local Protections
  // ============================================================================
  
  fairHousing: {
    summary: "Federal, State and local Fair Housing Laws provide comprehensive protections from discrimination in housing. It is unlawful for property owners, landlords, property managers or other persons who sell, rent or lease housing to discriminate based on protected characteristics.",
    
    protectedCharacteristics: [
      "Race",
      "Creed",
      "Color",
      "National origin",
      "Sexual orientation",
      "Gender identity or expression",
      "Military status",
      "Sex",
      "Age",
      "Disability",
      "Marital status",
      "Lawful source of income",
      "Familial status"
    ],
    
    prohibitedActions: {
      forBrokers: [
        "Discriminate based on any protected characteristic when negotiating sale, rental or lease",
        "Represent that property is not available when it is available",
        "Negotiate discriminatory terms (e.g., different price because of race, national origin, or other protected characteristic)",
        "Discriminate based on protected characteristic because it is preference of seller or landlord",
        "STEERING: Guiding prospective buyers or renters towards or away from certain neighborhoods, locations or buildings based on any protected characteristic",
        "BLOCKBUSTING: Representing that change has occurred or may occur in future in composition of block, neighborhood or area with respect to any protected characteristics, and that change will lead to undesirable consequences (lower property values, increased crime, decline in school quality)",
        "Pressuring client or employee to violate the Law",
        "Expressing any discrimination because of any protected characteristic by any statement, publication, advertisement, application, inquiry or any Fair Housing Law record"
      ]
    },
    
    complaintsAndEnforcement: {
      nysHumanRights: {
        name: "New York State Division of Human Rights (DHR)",
        website: "www.dhr.ny.gov",
        phone: "(844) 862-8703",
        onlineComplaint: "https://dhr.ny.gov/contact-us",
        noFee: true
      },
      nysDepartmentOfState: {
        name: "NYS Department of State, Division of Licensing Services",
        website: "https://www.dos.ny.gov/licensing/complaint_links.html",
        phone: "(518) 474-4429",
        noFee: true
      },
      retaliation: "It is unlawful for anyone to retaliate against you for filing a complaint"
    },
    
    resources: [
      "https://dhr.ny.gov/fairhousing",
      "https://www.dos.ny.gov/licensing/fairhousing.html"
    ]
  },
  
  // ============================================================================
  // NYS REAL ESTATE ADVERTISING REGULATIONS
  // 19 NYCRR § 175.25
  // ============================================================================
  
  advertisingRules: {
    summary: "NYS Department of State regulations governing real estate advertising to ensure proper license disclosure and protect public from misleading advertisements",
    
    definitions: {
      advertising: "Promotion and solicitation related to licensed real estate activity, including mail, telephone, websites, e-mail, electronic bulletin boards, business cards, signs, billboards, and flyers",
      team: "Two or more persons (one must be associate broker or salesperson) associated with same brokerage who hold themselves out as a team",
      realEstateBrokerage: "A real estate company represented by a real estate broker",
      logo: "Graphic mark used to identify broker/salesperson/team (NOT a photograph)",
      property: "Real property or shares of stock in cooperative corporation"
    },
    
    placementRules: {
      authorization: [
        "ONLY real estate brokers permitted to place/publish advertisements for sale or lease of property",
        "Associate brokers, salespersons, teams may place ads ONLY if: 1) property listed with their broker, AND 2) broker approved placement",
        "NO property shall be advertised unless broker obtained authorization from owner",
        "Brokers shall NOT advertise property subject to exclusive listing of another broker without permission of listing broker",
        "Photographs posted on broker's website shall NOT be used/reproduced without written permission from copyright holder"
      ]
    },
    
    contentRequirements: {
      brokerName: {
        required: "Advertisements SHALL indicate advertiser is real estate broker OR provide name of broker/brokerage",
        plus: "EITHER full address of broker/brokerage OR telephone number"
      },
      associatedLicensees: {
        optional: "Advertisement MAY include names of associate brokers or salespersons",
        rule: "If associate/salesperson/team name included, broker/brokerage name MUST also be printed"
      },
      nicknames: {
        rule: "Must advertise using licensed name",
        exception: "Nickname permitted PROVIDED full licensed name listed clearly and conspicuously"
      },
      licenseType: {
        required: "Advertisements SHALL correctly state license type held by named licensee",
        abbreviations: "Permitted if not misleading",
        prohibited: "Use of 'sales associate', 'licensed sales agent', or simply 'broker' is PROHIBITED",
        additional: "Brokers/salespersons with additional titles/designations permitted to advertise them"
      },
      contactInfo: {
        additional: "Associate brokers, salespersons, teams MAY provide additional contact (P.O. box, cell phone, etc.)",
        identification: "Must clearly identify type of telephone number (desk, home, cell, etc.)"
      },
      logos: {
        permitted: "Teams, associate brokers, salespersons MAY use logo different from brokerage",
        requirement: "Brokerage name or logo MUST also be printed in advertisement"
      },
      propertyDescription: {
        accuracy: "SHALL include honest and accurate description",
        vicinity: "If stating property is in vicinity of area, MUST include name of actual geographical area where property is located",
        misleading: "Use of misleading area names PROHIBITED"
      },
      guaranteedProfits: {
        prohibited: "Advertisements SHALL NOT guarantee future profits from any real estate activity"
      }
    },
    
    specificFormats: {
      businessCards: {
        required: [
          "Business address of licensee",
          "License type",
          "Name of broker or brokerage",
          "Office telephone number"
        ],
        optional: "May include other info if clearly identified as alternative contacts (e.g., 'cell phone')"
      },
      forSaleSigns: {
        required: "Must identify broker or brokerage (at minimum)",
        insufficient: "Simply identifying individual licensee is insufficient"
      },
      websites: {
        individualSites: {
          permitted: "Associate brokers, salespersons, teams MAY create/maintain own websites",
          requirements: [
            "Must be authorized by supervising broker",
            "Subject to broker supervision while live",
            "Every page must include required information",
            "Homepage must link to broker/brokerage website (unless broker has no website)"
          ]
        },
        listingDisclosure: {
          requirement: "Each page displaying property (including search results) must provide clear and conspicuous disclosure identifying exclusive listing broker",
          acceptedPhrases: [
            "Listing Provided by [name]",
            "Listing by [name]",
            "Listing Broker Contact [name]",
            "Listing of [name]",
            "Listing Provided Courtesy of [name]",
            "Listing Courtesy of [name]",
            "Listing Agent Contact [name]"
          ]
        },
        paidAdvertising: {
          requirement: "If using third-party paid website referencing another broker's listings, must display word 'advertisement' following your name (with listing broker consent)"
        },
        fairHousing: {
          requirement: "Salespersons and associate brokers MUST have link on individual websites to Fair Housing Notice"
        }
      },
      email: {
        initial: "Initial e-mail to client/potential client SHALL provide required information",
        subsequent: "Information may be omitted from subsequent e-mails to same recipient"
      }
    },
    
    teamRules: {
      teamName: {
        option1: "Include full licensed name of all team members",
        option2: "If names not included, team name must be immediately followed by 'at/of [full name of broker/brokerage]'",
        requiredTerm: "MUST use term 'team'",
        prohibited: [
          "Use of other terms ('associate', 'realty', 'group') PROHIBITED",
          "Use of non-licensed individual's name in team name PROHIBITED"
        ]
      },
      unlicensedMembers: {
        requirement: "If unlicensed individuals named in team advertising, advertisement MUST clearly state which are licensees and which are not"
      }
    },
    
    specialSituations: {
      pocketListings: {
        definition: "Listing not generally marketed to public (sometimes called 'coming soon listings')",
        permitted: true,
        disclosure: "Licensee MUST clearly disclose to seller consequences: possibly less interest (lower sale price), potentially longer marketing times"
      },
      commercialListings: {
        rule: "Advertising rules apply same for all license holders. Commercial 'specialists' must comply with same rules as residential"
      }
    }
  },
  
  // ============================================================================
  // BEST PRACTICES FOR COMPLIANCE
  // ============================================================================
  
  bestPractices: {
    documentation: [
      "Use NY State Agency Disclosure Form for all client relationships",
      "Obtain written authorization before advertising any property",
      "Keep signed fee disclosures for 3 years (FARE Act requirement)",
      "Use written representation agreements (not handshake deals)",
      "Document all communications regarding fees and compensation"
    ],
    
    fareActCompliance: [
      "Clearly identify whether landlord is offering broker compensation",
      "Use correct RLS submission type (Standard Active vs Internet Entire)",
      "Never condition rental on tenant hiring specific broker",
      "Provide itemized fee disclosure before lease signing",
      "Consult counsel before offering properties with two different rent amounts"
    ],
    
    fairHousingCompliance: [
      "Never discuss or advertise based on protected characteristics",
      "Avoid steering language in property descriptions",
      "Do not make assumptions about client preferences based on protected characteristics",
      "Treat all inquiries equally regardless of source",
      "Maintain Fair Housing Notice link on all websites",
      "Review RLS/REBNY prohibited word list before publishing any advertisement",
      "Describe the property - not the person's characteristics"
    ],
    
    advertisingCompliance: [
      "Always include broker/brokerage name in advertisements",
      "Use correct license titles (not 'sales associate' or 'licensed sales agent')",
      "Ensure team names include 'team' designation",
      "Link to broker website from individual licensee websites",
      "Disclose listing broker when advertising other brokers' listings",
      "Mark paid advertisements with 'advertisement' designation",
      "Keep property descriptions honest and accurate"
    ],
    
    mlsIdxCompliance: [
      "Refresh MLS GRID Data downloads at least every 12 hours",
      "Clearly identify listing brokerage on all IDX displays",
      "Display MLS GRID source identification on first page of listings",
      "Ensure website branding shows actual and apparent control by Member Participant",
      "Include consumer disclaimer about IDX data usage",
      "Honor seller requests to disable third-party comments or automated value estimates",
      "Never use listings for unauthorized advertising or spam",
      "Display only MLS GRID designated fields (no confidential fields)"
    ],
    
    dualAgencyGuidance: [
      "Use designated agents when possible (landlord agent + tenant agent)",
      "Obtain written consent from both parties for dual agency",
      "Set forth agency relationship and compensation terms in writing",
      "If publishing listing as dual agent, cannot collect fee from tenant (FARE Act)",
      "Use NYS Agency Disclosure Form to clarify relationships"
    ]
  },
  
  // ============================================================================
  // MLS GRID IDX RULES (Updated October 29, 2025)
  // ============================================================================
  
  mlsGridIdxRules: {
    summary: "Rules governing the display of MLS GRID Data on IDX websites, including consent, control, branding, and data refresh requirements.",
    lastUpdated: "October 29, 2025",
    
    keyPrinciples: [
      "Member Participant must be actively engaged in listing properties or assisting buyers/sellers",
      "IDX displays must be under actual and apparent control of single Member Participant",
      "Refresh all MLS GRID Data downloads at least every 12 hours",
      "Clearly identify listing brokerage on all IDX displays",
      "Display only fields designated by MLS GRID (no confidential fields)",
      "No unauthorized advertising, spam, or promotional materials using listings"
    ],
    
    consentToDisplay: {
      presumption: "Member Participant's consent for display by other Member Participants is presumed unless affirmatively notified otherwise",
      optOut: "Member Participant may request no data from their listings be included in MLS GRID Data for IDX at any time by written notice",
      discontinuation: "Within 10 Business Days after opt-out notice, MLS GRID shall discontinue including data from those listings"
    },
    
    controlAndBranding: {
      actualControl: "Member Participant must have built website with internal resources OR obtained technology under agreement with vendor that provides final control",
      apparentControl: "Reasonable consumer must conclude website is under Member Participant control",
      evidence: [
        "Member Participant branding equal to or more prominent than other entities",
        "Domain name and branding distinguish Member Participant from nonparticipating firms",
        "Website distinguishes Member Participant from other franchisees (if applicable)"
      ]
    },
    
    dataRefresh: {
      frequency: "At least once every twelve (12) hours",
      requirement: "Must include new data and exclude data removed from MLS GRID Data",
      automation: "Refresh must be automatic (fed by downloads)"
    },
    
    "brokerage Identification": {
      requirement: "All IDX displays must clearly identify name of brokerage firm under which Member Participant operates",
      visibility: "Readily visible color and typeface",
      minimumInfo: "Displays of minimum information (thumbnails, text messages, tweets, etc. of 200 characters or less) are exempt ONLY when linked directly to display with all required disclosures"
    },
    
    listingBrokerIdentification: {
      requirement: "Identify listing brokerage name, listing number, email or phone provided by Member Participant, and status immediately adjacent to property information",
      soldListings: "When displaying sold listing, name of cooperating brokerage OR disclaimer: 'Properties displayed may be listed or sold by various participants in the MLS'"
    },
    
    idxSourceIdentification: {
      requirement: "Clearly and conspicuously identify providing MLS as source of IDX listings",
      acceptedPhrases: "'Listings courtesy of APPLICABLE MLS as distributed by MLS GRID'",
      icons: "MLS GRID approved icons or logos identifying MLS GRID as source must appear on first page where listings displayed"
    },
    
    thirdPartyComments: {
      sellerRequest: "At seller's request, listing broker or agent shall communicate to MLS that seller elected to have third-party comments/reviews OR automated value estimates disabled",
      compliance: "Member Participant must disable or discontinue features on ALL displays controlled by Member Participant",
      professionalJudgment: "Member Participant's IDX display may communicate professional judgment concerning any listing (not prevented by this rule)"
    },
    
    prohibitions: [
      "No display or use of listings for unauthorized advertising, spam, promotional materials, or unsolicited messages",
      "No sharing MLS GRID Data compilation with unauthorized third parties",
      "No modification of MLS GRID Data (except augmentation with additional data clearly identified)",
      "No display of listing agreement type (exclusive right to sell, exclusive agency, etc.)",
      "No display of confidential fields intended only for other Member Participants"
    ],
    
    consumerDisclaimer: {
      requirement: "Indicate on websites that IDX information provided exclusively for consumers' personal noncommercial use",
      elements: [
        "May not be used for any purpose other than identifying prospective properties",
        "Data deemed reliable but not guaranteed by MLS GRID",
        "Use of MLS GRID Data may be subject to end user license agreement prescribed by Member Participant's applicable MLS"
      ]
    },
    
    criteriaForDisplay: {
      objectiveCriteria: "Select listings to display based solely on objective criteria: geography, location, list price, type of property, type of listing",
      independentSelection: "Selection must be independently made by each Member Participant",
      exclusionDisclosure: "If choosing to limit display, must include disclosure: 'Some IDX listings have been excluded from this website'",
      mredParticipants: "Exclusion criteria may NOT include identity of any Participant, brokerage firm, subscriber, licensee, or representative",
      heartlandParticipants: "On Coming Soon listings, display Activate Date field next to Coming Soon status"
    },
    
    accuracyOfInformation: {
      augmentedContent: "If publishing content to augment MLS GRID data, must maintain means to receive comments about accuracy",
      correction: "Must correct or remove false, fraudulent, or deceptive content upon receipt of communication",
      goodFaith: "Need not remove content Member Participant determines in good-faith opinion is not false, fraudulent, or deceptive"
    },
    
    suspensionOrTermination: {
      grounds: [
        "Default by Member Participant",
        "Noncompliance with MLS GRID Data License Agreement",
        "Failure to pay fees or fines"
      ],
      action: "MLS GRID may temporarily suspend or terminate license to access MLS GRID Data until outstanding fees paid or default cured"
    }
  },
  
  // ============================================================================
  // NYS REAL ESTATE LICENSE LAW (Article 12-A)
  // ============================================================================
  
  nysLicenseLaw: {
    summary: "New York State Real Property Law Article 12-A governing licensing of real estate brokers and salespersons",
    source: "NYS Department of State, Division of Licensing Services (January 2024)",
    
    definitions: {
      realEstateBroker: "Person, firm, limited liability company or corporation who, for another and for fee, commission or other valuable consideration, lists for sale, sells, offers to auction or otherwise, exchange, purchase or rental of estate or interest in real estate, or collects rent, or negotiates loan secured by mortgage, or is engaged in business of tenant relocator, or performs syndication offerings for condominium resale",
      associateRealEstateBroker: "Licensed real estate broker who elects to work under name and supervision of another individual broker or broker licensed under partnership, trade name, limited liability company or corporation",
      realEstateSalesperson: "Person associated with licensed real estate broker to list for sale, sell or offer for sale, at auction or otherwise, to buy or negotiate purchase or sale or exchange of real estate, or to negotiate loan on real estate, or to lease or rent or offer to lease, rent or place for rent any real estate, or collects or offers or attempts to collect rent",
      tenantRelocator: "Person, firm, corporation, partnership, limited liability company or any legal or commercial entity, who, for another and for fee, commission or other valuable consideration, supervises, organizes, arranges, coordinates, handles or is otherwise in charge of or responsible for relocation of commercial or residential tenants from buildings or structures to be demolished, rehabilitated, remodeled or otherwise structurally altered"
    },
    
    licenseRequirements: {
      broker: {
        minimumAge: "20 years or over",
        education: "152 hours approved real estate course (or 77 hours if licensed salesperson with 2+ years experience or 3+ years general real estate business experience)",
        culturalCompetency: "Class on cultural competency training, fair understanding of laws/rules/regulations pertaining to fair housing and discrimination",
        examination: "Written examination prescribed by department",
        criminalConviction: "No bar to licensure unless Secretary makes finding in conformance with Article 23-A Correction Law that conviction constitutes bar"
      },
      salesperson: {
        minimumAge: "18 years or over",
        education: "77 hours approved real estate course (6 hours focused on fair housing and discrimination)",
        examination: "Written examination prescribed by department",
        criminalConviction: "No bar to licensure unless Secretary makes finding in conformance with Article 23-A Correction Law that conviction constitutes bar"
      },
      renewals: {
        period: "Two years from license expiration date",
        continuingEducation: "22.5 hours (including 2 hours fair housing/discrimination, 2.5 hours implicit bias, 2.5 hours ethical business practices)",
        examination: "Licensees who fail to renew within period and cannot reasonably prove competency requirements must pass written examination before renewal"
      }
    },
    
    agencyDisclosure: {
      requirement: "Disclosure regarding real estate agency relationship required (§443)",
      form: "NY State Agency Disclosure Form",
      timing: "At first substantive contact with consumer",
      relationships: [
        "Seller's agent",
        "Buyer's agent",
        "Dual agent (with informed consent in writing)",
        "Dual agent with designated agents"
      ]
    },
    
    compensationRules: {
      splittingCommissions: "Broker may split commissions with associate brokers and salespersons under their supervision (§442)",
      restrictions: "Salesperson may NOT receive compensation directly from public - only through supervising broker",
      associationDiscontinuance: "If salesperson's association with broker discontinued or changed, broker shall report to Secretary within 10 days (§442-b)"
    },
    
    violations: {
      brokerResponsibility: "Broker responsible for violations by salespersons under their supervision (§442-c)",
      savingClause: "No provision shall be construed to prevent licensed broker from collecting compensation for services rendered (§442-f)",
      penalties: "Revocation, suspension of license; denial of license; complaints and notice of hearing (§441-c, §441-e)"
    },
    
    prohibitedActions: [
      "Making substantial misrepresentation",
      "Making false promise likely to influence, persuade or induce",
      "Pursuing continued and flagrant course of misrepresentation",
      "Acting for more than one party in transaction without knowledge of all parties",
      "Failing to account for or remit money belonging to others",
      "Paying commission or valuable consideration to unlicensed person for real estate services",
      "Accepting, giving or charging undisclosed commission, rebate or direct profit on expenditures",
      "Soliciting, selling or offering for sale real property under agreement allowing seller to cancel if unable to obtain new property (§442-c)"
    ],
    
    stateRealEstateBoard: {
      composition: "15 members appointed by Secretary of State (§442-i)",
      powers: [
        "Conduct hearings on license denials, revocations, suspensions",
        "Recommend regulations to Secretary of State",
        "Advise Secretary on real estate matters",
        "Approve real estate courses and course providers"
      ]
    }
  },
  
  // ============================================================================
  // COMPLIANCE CONTACTS AND RESOURCES
  // ============================================================================
  
  contacts: {
    nysDepartmentOfState: {
      name: "NYS Department of State, Division of Licensing Services",
      address: "One Commerce Plaza, 99 Washington Avenue, P.O. Box 22001, Albany, NY 12201-2001",
      phone: "(518) 474-4429",
      email: "licensing@dos.ny.gov",
      website: "www.dos.ny.gov",
      hours: "8:30am to 4:30pm Monday-Friday (except Legal Holidays)"
    },
    
    nysHumanRights: {
      name: "New York State Division of Human Rights",
      website: "www.dhr.ny.gov",
      phone: "(844) 862-8703",
      complaintForm: "https://dhr.ny.gov/contact-us"
    },
    
    rebny: {
      name: "Real Estate Board of New York",
      note: "FARE Act FAQs source (responses based on FARE Act as currently drafted; REBNY is party to lawsuit challenging constitutionality)"
    }
  },
  
  // ============================================================================
  // IMPORTANT DISCLAIMERS
  // ============================================================================
  
  disclaimers: {
    legal: "This knowledge base is for informational purposes only and does not constitute legal advice. Real estate professionals should consult with qualified legal counsel for specific situations.",
    
    fareActLitigation: "REBNY is party to a lawsuit challenging the constitutionality of the FARE Act. Responses in FARE Act FAQs are based on terms of FARE Act as currently drafted and may not reflect actual views of REBNY.",
    
    updates: "Real estate regulations are subject to change. Always verify current requirements with NYS Department of State and consult recent guidance from DCWP and other regulatory bodies.",
    
    lastUpdated: "November 2025"
  }
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Check if text contains prohibited Fair Housing words/phrases
 */
export function checkFairHousingCompliance(text: string): {
  compliant: boolean;
  violations: string[];
  warnings: string[];
} {
  const lowerText = text.toLowerCase();
  const violations: string[] = [];
  const warnings: string[] = [];
  
  // Check prohibited words
  for (const word of COMPLIANCE_KNOWLEDGE.fairHousingAdvertising.prohibitedWords) {
    if (lowerText.includes(word.toLowerCase())) {
      violations.push(word);
    }
  }
  
  // Check context-dependent words
  for (const word of COMPLIANCE_KNOWLEDGE.fairHousingAdvertising.contextDependentWords.words) {
    if (lowerText.includes(word.toLowerCase())) {
      warnings.push(word);
    }
  }
  
  return {
    compliant: violations.length === 0,
    violations,
    warnings
  };
}

/**
 * Get specific compliance guidance by topic
 */
export function getComplianceGuidance(topic: string): string {
  const topics: Record<string, string> = {
    'fare-act': 'FARE Act prohibits landlords/agents from charging tenants fees. Landlords must pay all broker fees. Tenants cannot opt out.',
    'fair-housing': 'Never discriminate based on protected characteristics: race, creed, color, national origin, sexual orientation, gender identity, military status, sex, age, disability, marital status, lawful source of income, or familial status.',
    'advertising': 'All ads must include broker/brokerage name and correct license type. Use proper team names with "team" designation. Link to broker website.',
    'dual-agency': 'Dual agency permitted but use designated agents when possible. If publishing listing as dual agent, cannot collect fee from tenant (FARE Act).',
    'fee-disclosure': 'Provide itemized written fee disclosure to tenants before lease signing. Keep signed disclosures for 3 years.',
    'prohibited-words': 'Review RLS/REBNY Fair Housing word list before publishing. Describe the property - not the person\'s characteristics.'
  };
  
  return topics[topic] || 'Consult NYS Department of State for specific compliance guidance.';
}

/**
 * Check if action is compliant with regulations
 */
export function isCompliant(action: string, context: Record<string, any>): { 
  compliant: boolean; 
  reason: string;
  regulation?: string;
} {
  // FARE Act checks
  if (action === 'charge-tenant-fee' && context.isRental) {
    return {
      compliant: false,
      reason: 'FARE Act prohibits charging tenants fees for rental apartments. Landlord must pay broker fees.',
      regulation: 'FARE Act (effective June 11, 2025)'
    };
  }
  
  if (action === 'condition-rental-on-broker' && context.isRental) {
    return {
      compliant: false,
      reason: 'FARE Act prohibits conditioning rental on tenant hiring specific broker.',
      regulation: 'FARE Act (effective June 11, 2025)'
    };
  }
  
  // Fair Housing checks
  if (action === 'discriminate' && context.protectedCharacteristic) {
    return {
      compliant: false,
      reason: `Discrimination based on ${context.protectedCharacteristic} violates Fair Housing Laws.`,
      regulation: 'Federal/State/Local Fair Housing Laws'
    };
  }
  
  // Advertising checks
  if (action === 'advertise-without-broker-name') {
    return {
      compliant: false,
      reason: 'All advertisements must include broker/brokerage name.',
      regulation: '19 NYCRR § 175.25'
    };
  }
  
  if (action === 'use-prohibited-word' && context.word) {
    const check = checkFairHousingCompliance(context.word);
    if (!check.compliant) {
      return {
        compliant: false,
        reason: `Word "${context.word}" is prohibited in Fair Housing advertising. Describe the property - not the person's characteristics.`,
        regulation: 'Fair Housing Laws / RLS Advertising Guidelines'
      };
    }
  }
  
  return { 
    compliant: true, 
    reason: 'Action appears compliant based on available information.' 
  };
}

/**
 * Get quick reference for common compliance scenarios
 */
export function getQuickReference(scenario: string): string {
  const scenarios: Record<string, string> = {
    'rental-listing': 'FARE Act: Landlord pays all fees. Disclose tenant fees on listing. Get written authorization. Use Standard Active if landlord compensates broker.',
    'property-description': 'Fair Housing: Describe property features, not ideal tenant characteristics. Avoid all prohibited words. Never mention protected characteristics.',
    'dual-agency-rental': 'If you publish the listing as dual agent, you CANNOT collect fee from tenant. Use designated agents instead.',
    'team-advertising': 'Team name must include "team" term. Either list all member names OR add "at/of [brokerage name]". Link to broker website.',
    'fee-disclosure': 'Provide itemized written fee list before lease signing. Tenant must sign. Keep for 3 years. Give copy to tenant.',
    'idx-display': 'MLS GRID IDX: Refresh data every 12 hours. Identify listing brokerage and MLS source. Include consumer disclaimer. Honor seller opt-outs for comments/AVMs.',
    'agency-disclosure': 'Use NY State Agency Disclosure Form at first substantive contact. Clarify relationship: seller agent, buyer agent, dual agent, or designated agents.'
  };
  
  return scenarios[scenario] || 'Consult compliance knowledge base for detailed guidance.';
}
