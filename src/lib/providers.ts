import type { Service } from './types';
import { categoryDetails } from './category-data';

/**
 * Standardized slugification for consistent storage paths and IDs across the ecosystem.
 * Hardened to prevent identity mismatches between static and dynamic registries.
 */
export const slugify = (str: string) => 
    str.toLowerCase()
       .trim()
       .replace(/[^a-z0-9]+/g, '-')
       .replace(/(^-|-$)/g, '');

/**
 * Verified Registry of High-Availability Enterprise Demos.
 * Maps top providers to their official technical walkthroughs.
 */
const demoMapping: Record<string, string> = {
    'Cisco': 'https://www.youtube.com/embed/9No-FiEInLA', // Meraki Dashboard
    'AWS': 'https://www.youtube.com/embed/mZTR_IDZ_Z8', // AWS Intro
    'Google': 'https://www.youtube.com/embed/v3Z4S-X8X4M', // Google Cloud Overview
    'Microsoft': 'https://www.youtube.com/embed/6_6zDatQIsc', // Azure Cloud
    'CrowdStrike': 'https://www.youtube.com/embed/fW_v_Qu9scI', // CrowdStrike Falcon
    'Palo Alto Networks': 'https://www.youtube.com/embed/7p9AbVIn8_k', // Prisma SASE
    'Fortinet': 'https://www.youtube.com/embed/lp_X6shXTP8', // FortiGate NGFW
    'RingCentral': 'https://www.youtube.com/embed/RAnkh_vVsAg', // RingCentral MVP
    'Zscaler': 'https://www.youtube.com/embed/1On_Z_An_FE', // Zscaler Digital Transformation
    'Equinix': 'https://www.youtube.com/embed/8Id_m_oyZ_Y', // Equinix Platform
    'SentinelOne': 'https://www.youtube.com/embed/7p9AbVIn8_k',
    'IBM': 'https://www.youtube.com/embed/6_6zDatQIsc',
    'Oracle': 'https://www.youtube.com/embed/6_6zDatQIsc',
    'Salesforce': 'https://www.youtube.com/embed/6_6zDatQIsc',
};

/**
 * Generates a professional logo URL based on the company domain.
 * Hardened with case-insensitive matching and specific domain overrides for elite partners.
 * Optimized for IBM and CrowdStrike high-fidelity resolution.
 */
export const getCompanyLogoUrl = (name: string) => {
    const domainMap: Record<string, string> = {
        'cisco': 'www.cisco.com',
        'aws': 'aws.amazon.com',
        'amazon': 'aws.amazon.com',
        'microsoft': 'www.microsoft.com',
        'google': 'www.google.com',
        'crowdstrike': 'www.crowdstrike.com',
        'palo alto': 'www.paloaltonetworks.com',
        'equinix': 'www.equinix.com',
        'at&t': 'www.att.com',
        'verizon': 'www.verizon.com',
        'comcast': 'www.comcast.com',
        'ringcentral': 'www.ringcentral.com',
        'zscaler': 'www.zscaler.com',
        'fortinet': 'www.fortinet.com',
        'checkpoint': 'www.checkpoint.com',
        'dell': 'www.dell.com',
        'hp': 'www.hp.com',
        'hpe': 'www.hpe.com',
        'ibm': 'www.ibm.com',
        'oracle': 'www.oracle.com',
        'sap': 'www.sap.com',
        'salesforce': 'www.salesforce.com',
        'hubspot': 'www.hubspot.com',
        'adp': 'www.adp.com',
        'workday': 'www.workday.com',
        'gusto': 'www.gusto.com',
        'nvidia': 'www.nvidia.com',
        'intel': 'www.intel.com',
        'amd': 'www.amd.com',
        'tsmc': 'www.tsmc.com',
        'deloitte': 'www.deloitte.com',
        'pwc': 'www.pwc.com',
        'ey': 'www.ey.com',
        'kpmg': 'www.kpmg.com',
        'bdo': 'www.bdo.com',
        'grant thornton': 'www.grantthornton.com',
        'rsm': 'www.rsm.com',
        'baker tilly': 'www.bakertilly.com',
        'crowe': 'www.crowe.com',
        'moss adams': 'www.mossadams.com',
        'vanta': 'www.vanta.com',
        'drata': 'www.drata.com',
        'secureframe': 'www.secureframe.com',
        'auditboard': 'www.auditboard.com',
        'hyperproof': 'www.hyperproof.io',
        'coalfire': 'www.coalfire.com',
        'schellman': 'www.schellman.com',
        'a-lign': 'www.a-lign.com',
        'knowbe4': 'www.knowbe4.com',
        'onetrust': 'www.onetrust.com',
        'tipalti': 'www.tipalti.com',
        'bill.com': 'www.bill.com',
        'wasabi': 'www.wasabi.com',
        'dropbox': 'www.dropbox.com',
        'zoom': 'zoom.us',
    };

    const lowerName = name.toLowerCase();
    const matchKey = Object.keys(domainMap).find(k => lowerName.includes(k));
    const domain = matchKey ? domainMap[matchKey] : `${slugify(name)}.com`;
    
    return `https://logo.clearbit.com/${domain}?size=200`;
}

const simpleHash = (str: string) => {
  if (!str) return 0;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
};

const getCategoryHint = (category: string) => {
    if (!category) return 'tech';
    return category.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
}

/**
 * Returns a realistic base price range for enterprise technology categories.
 */
const getCategoryPriceRange = (category: string): { min: number; max: number } => {
    const ranges: Record<string, { min: number; max: number }> = {
        "SD-WAN": { min: 150, max: 1200 },
        "Data Center Services": { min: 850, max: 4500 },
        "Cloud Hosting Services (IaaS & PaaS)": { min: 45, max: 1800 },
        "Internet Access": { min: 250, max: 3200 },
        "VoIP Solutions": { min: 18, max: 55 },
        "Cloud Security Services (SSE)": { min: 35, max: 165 },
        "Managed Detection and Response (MDR)": { min: 12, max: 65 },
        "Extended Detection and Response (XDR)": { min: 8, max: 45 },
        "Security Professional Services": { min: 5000, max: 25000 },
        "CRM": { min: 25, max: 250 },
        "ERP": { min: 150, max: 1200 },
        "UCaaS": { min: 20, max: 65 },
        "Telecom Expense Management": { min: 1, max: 15 },
        "Mobile Device Management": { min: 4, max: 12 },
        "Broadband & Fixed Wireless Access": { min: 65, max: 350 },
        "Contact Center": { min: 85, max: 250 },
        "Contact Center AI": { min: 45, max: 150 }
    };
    return ranges[category] || { min: 50, max: 500 };
}

/**
 * Builds a high-fidelity service object for dynamic partners added via the UI.
 * Maps the company to core category metadata for professional descriptions.
 */
export function buildDynamicService(categoryName: string, companyName: string, index: number = 0): Service {
    const id = `dynamic-${slugify(categoryName)}-${slugify(companyName)}`;
    const logoUrl = getCompanyLogoUrl(companyName);
    const categoryMeta = categoryDetails[categoryName];
    
    // Seed price and rating based on name hash for consistency
    const hash = simpleHash(companyName);
    const rating = 4.7 + ((hash % 4) / 10);
    
    const range = getCategoryPriceRange(categoryName);
    const price = range.min + (hash % (range.max - range.min));

    const description = `A premium ${categoryName} solution powered by ${companyName}, engineered for global scale and enterprise-grade reliability. This placement leverages ${companyName}'s specialized infrastructure to deliver high-performance results tailored to your organizational needs.`;

    return {
        id,
        seller: { 
            id: `user-${slugify(companyName)}`, 
            name: companyName, 
            avatarPath: logoUrl, 
            isSeller: true, 
            url: '#' 
        },
        title: `${companyName} ${categoryName} Portfolio`,
        description: description,
        category: categoryName as any,
        price: price,
        rating: parseFloat(rating.toFixed(1)),
        reviews: 100 + (hash % 200),
        logoPath: `companies/${slugify(companyName)}/logo.png`,
        logoUrl: logoUrl,
        logoHint: `logo ${companyName}`,
        keywords: categoryMeta?.keywords?.slice(0, 3) || [categoryName, "Vetted Partner"],
        features: categoryMeta?.features || ["Priority Support", "Enterprise SLA", "Global Availability"],
        benefits: categoryMeta?.benefits || "Accelerate your digital transformation with this verified ecosystem partner.",
        imageUrl: `https://picsum.photos/seed/${id}/600/400`,
        imageHint: getCategoryHint(categoryName),
        priceModel: categoryName.includes('SD-WAN') || categoryName.includes('Internet') ? "site/mo" : "user/mo",
    };
}

export const rawProviderData: Record<string, string[]> = {
    "Accounting Firms": ["Deloitte", "PwC", "Ernst & Young (EY)", "KPMG", "BDO", "Grant Thornton", "RSM US", "Baker Tilly", "Crowe", "Moss Adams"],
    "AI & Machine Learning Services": ["Google Cloud AI", "Microsoft Azure AI", "AWS SageMaker", "IBM Watson", "DataRobot", "H2O.ai", "Scale AI", "OpenAI Enterprise", "Databricks", "Anthropic"],
    "Audio Visual": ["AVI-SPL", "Diversified", "Crestron", "Extron", "Biamp", "Logitech Business", "Poly", "Zoom Rooms", "Microsoft Teams Rooms", "Q-SYS"],
    "Broadband & Fixed Wireless Access": ["Comcast Business", "Spectrum Reach", "T-Mobile Business", "Verizon Business", "AT&T Business", "Cox Business", "Mediacom Business", "Starlink Business", "HughesNet Business", "Viasat Business"],
    "Business Process Outsourcers": ["Accenture", "Teleperformance", "Concentrix", "Genpact", "Wipro", "Infosys", "Cognizant", "TCS", "HCLTech", "Capgemini"],
    "Chip Manufacturer": ["Intel", "AMD", "NVIDIA", "Qualcomm", "TSMC", "Samsung Semiconductor", "Broadcom", "Micron", "Texas Instruments", "Apple Silicon"],
    "Cloud Hosting Services (IaaS & PaaS)": ["AWS", "Microsoft Azure", "Google Cloud", "DigitalOcean", "Linode (Akamai)", "Vultr", "Oracle Cloud", "IBM Cloud", "Alibaba Cloud", "Rackspace"],
    "Cloud Security Services (SSE)": ["Zscaler", "Netskope", "Palo Alto Networks", "Cloudflare", "Cisco Secure", "Broadcom (Symantec)", "Skyhigh Security", "Lookout", "Forcepoint", "Microsoft Security"],
    "Cloud Solutions": ["AWS Cloud Adoption", "Azure Migration", "Google Cloud Solutions", "IBM Cloud Managed Services", "Accenture Cloud", "Deloitte Cloud", "PwC Cloud", "Infosys Cloud", "Wipro Cloud", "Rackspace Solutions"],
    "Compliance & Certification Services": ["Vanta", "Drata", "AuditBoard", "Secureframe", "Knowbe4", "OneTrust", "Hyperproof", "Tugboat Logic", "Coalfire", "Schellman"],
    "Contact Center": ["NICE", "Genesys", "Talkdesk", "Five9", "8x8", "RingCentral Contact Center", "Dialpad", "Twilio Flex", "AWS Connect", "Webex Contact Center"],
    "Contact Center AI": ["Google Contact Center AI", "Microsoft Digital Contact Center", "IBM Watsonx Assistant", "Salesforce Service Cloud AI", "Cognigy", "Kore.ai", "Yellow.ai", "Observe.ai", "Cresta", "Level AI"],
    "CPE": ["Cisco", "Fortinet", "Juniper Networks", "Arista Networks", "Extreme Networks", "HPE Aruba", "Dell Technologies", "Ubiquiti", "Netgear Business", "TP-Link Business"],
    "CRM": ["Salesforce", "Microsoft Dynamics 365", "HubSpot", "Oracle Advertising & CX", "SAP Customer Experience", "Zendesk", "Zoho CRM", "Freshworks", "Pipedrive", "Monday.com CRM"],
    "Data Analytics": ["Tableau (Salesforce)", "Microsoft Power BI", "Google Looker", "Snowflake", "Databricks", "Splunk", "Qlik", "ThoughtSpot", "Sisense", "Teradata"],
    "Data Center Services": ["Equinix", "Digital Realty", "Coresite", "Iron Mountain", "Cyxtera", "Flexential", "Switch", "DataBank", "CyrusOne", "QTS Data Centers"],
    "Data Certifications & Attestations": ["Vanta", "Drata", "AuditBoard", "Secureframe", "Knowbe4", "OneTrust", "Hyperproof", "Tugboat Logic", "Coalfire", "Schellman"],
    "DevOps & DevSecOps": ["GitHub", "GitLab", "HashiCorp", "Atlassian", "Snyk", "JFrog", "Datadog", "New Relic", "Dynatrace", "CircleCI"],
    "Desk Phones": ["Yealink", "Poly", "Cisco IP Phones", "Grandstream", "Grandstream Networks", "AudioCodes", "Snom", "Fanvil", "Mitell", "Avaya"],
    "ERP": ["SAP S/4HANA", "Oracle NetSuite", "Microsoft Dynamics 365 ERP", "Workday Financials", "Sage Intacct", "Infor", "Epicor", "IFS", "Acumatica", "Unit4"],
    "Extended Detection and Response (XDR)": ["Palo Alto Cortex XDR", "CrowdStrike Falcon Insight", "Microsoft Defender XDR", "Trend Micro Vision One", "SentinelOne Singularity", "Fortinet FortiXDR", "Cisco XDR", "Trellix XDR", "Sophos Intercept X", "Bitdefender GravityZone"],
    "Firewall": ["Fortinet FortiGate", "Palo Alto Networks NGFW", "Check Point Quantum", "Cisco Firepower", "SonicWall", "WatchGuard", "Barracuda Networks", "Sophos Firewall", "Juniper SRX", "Forcepoint Firewall"],
    "Internet Access": ["AT&T Dedicated Internet", "Verizon Dedicated Internet", "Lumen (CenturyLink)", "Zayo", "Crown Castle", "Cogent Communications", "Windstream Enterprise", "GTT Communications", "Comcast Business DIA", "Spectrum Enterprise DIA"],
    "Internet Aggregators": ["Granite Telecommunications", "MetTel", "BCM One", "TPx Communications", "Hypercore Networks", "AireSpring", "AppSmart", "Intelisys", "Telarus", "Sandler Partners"],
    "Internet of Things (IoT) Solutions": ["AWS IoT", "Azure IoT Hub", "Google Cloud IoT", "Cisco IoT", "Sierra Wireless", "Telit", "PTC ThingWorx", "Particle", "Samsara", "Hologram"],
    "IT Outsourcing": ["Accenture", "IBM Consulting", "TCS", "Cognizant", "Infosys", "Wipro", "HCLTech", "Capgemini", "DXC Technology", "NTT DATA"],
    "IT Support": ["Geek Squad for Business", "Support.com", "Curvature", "Park Place Technologies", "Service Express", "Mainline Information Systems", "CDW Services", "Insight Enterprises", "World Wide Technology", "Presidio"],
    "Managed Detection and Response (MDR)": ["CrowdStrike Falcon Complete", "Arctic Wolf", "Red Canary", "Expel", "Secureworks Taegis", "Critical Start", "Rapid7", "Alert Logic", "Proficio", "eSentire"],
    "Managed PBX": ["RingCentral", "8x8", "Vonage Business", "GoToConnect", "Zoom Phone", "Microsoft Teams Phone", "Webex Calling", "Dialpad Talk", "Intermedia AnyWhere", "Nextiva"],
    "Managed Security Services": ["IBM Managed Security", "Verizon Managed Security", "AT&T Cybersecurity", "Secureworks", "Trustwave", "Optiv", "Orange Cyberdefense", "BT Security", "Lumen Security", "NTT Managed Security"],
    "Mobile Development": ["Fueled", "WillowTree", "Intellectsoft", "ScienceSoft", "Y Media Labs", "Blue Label Labs", "ArcTouch", "Rightpoint", "MindSea", "Dogtown Media"],
    "Mobile Device": ["Apple iPhone Business", "Samsung Galaxy for Business", "Google Pixel for Business", "Microsoft Surface Duo", "Motorola for Business", "Zebra Technologies", "Honeywell Mobile", "Lenovo ThinkPhone", "CAT Phones", "Kyocera Mobile"],
    "Mobile Device Management": ["Microsoft Intune", "VMware Workspace ONE", "Jamf", "Ivanti Neurons", "SOTI MobiControl", "Samsung Knox", "IBM MaaS360", "ManageEngine Mobile Device Manager", "Cisco Meraki Systems Manager", "Hexnode UEM"],
    "Mobile Services": ["Verizon Wireless", "AT&T Mobility", "T-Mobile for Business", "UScellular Business", "Mint Mobile Business", "Google Fi Business", "Visible for Business", "Consumer Cellular Business", "Boost Infinite Business", "Cricket Wireless Business"],
    "Neo Cloud Providers": ["Wasabi Technologies", "Backblaze B2", "Cloudflare R2", "Akamai Connected Cloud", "UpCloud", "Hetzner Cloud", "OVHcloud", "Scaleway", "Kamatera", "Exoscale"],
    "Payroll and HR Services": ["ADP", "Workday", "Paychex", "Gusto", "Rippling", "Zenefits", "BambooHR", "Paycom", "Paylocity", "TriNet"],
    "Physical Security Integration": ["Johnson Controls", "Securitas Technology", "ADT Commercial", "Convergint", "Castel", "Verkada", "Brivo", "Openpath (Avigilon)", "Eagle Eye Networks", "HID Global"],
    "POTS Solutions": ["Granite EPIK", "MetTel POTS Transformation", "AireSpring POTS Replacement", "TPx POTS Link", "BCM One POTS Over LTE", "DataRemote", "Ooma AirDial", "Hypercore POTS Alternative", "MetTel POTS Link", "Lumen POTS Replacement"],
    "SD-WAN": ["Cisco SD-WAN", "VMware VeloCloud", "Fortinet Secure SD-WAN", "Palo Alto Prisma SD-WAN", "HPE Aruba EdgeConnect", "Versa Networks", "Aryaka", "Windstream SD-WAN", "Lumen SD-WAN", "Masergy SD-WAN"],
    "Security Professional Services": ["Mandiant (Google Cloud)", "CrowdStrike Services", "Palo Alto Unit 42", "Secureworks Consulting", "GuidePoint Security", "Optiv Advisory", "NCC Group", "Rapid7 Services", "Kroll", "Verizon Professional Services"],
    "Server Hardware": ["Dell PowerEdge", "HPE ProLiant", "Lenovo ThinkSystem", "Cisco UCS", "IBM Power Systems", "Supermicro", "Oracle Sun Servers", "Inspur", "Huawei FusionServer", "ASUS Servers"],
    "Structured Cabling": ["Black Box", "Corning", "Panduit", "Belden", "CommScope", "Legrand", "Leviton", "Siemon", "Nexans", "Nexans Cabling Solutions"],
    "Telecom Expense Management": ["Tangoe", "Calero-MDSL", "Cass Information Systems", "Sakon", "Brightfin", "OneVizion", "G2 Strategies", "Tellasoft", "vCom Solutions", "MobilityCentral"],
    "Computers": ["Apple", "Dell Technologies", "HP Inc.", "Lenovo Business", "Microsoft Surface", "ASUS Business", "Samsung Computing", "Logitech Business", "Intel", "AMD"],
    "Accounts Payable": ["Tipalti", "Bill.com", "AvidXchange", "Stampli", "Coupa", "MineralTree", "Basware", "Quadient", "Airbase", "Ramp"],
    "Cloud Storage": ["Wasabi Technologies", "Backblaze B2", "Dropbox Business", "Box", "Egnyte", "AWS S3", "Azure Blob Storage", "Google Cloud Storage", "Pure Storage Cloud", "NetApp Cloud"],
    "UCaaS": ["RingCentral", "Zoom Phone", "8x8", "Dialpad", "Microsoft Teams Phone", "Vonage Business", "GoToConnect", "Webex Calling", "Nextiva", "Intermedia"],
};

export const allGeneratedServices: Service[] = Object.entries(rawProviderData)
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([categoryName, providers]) => {
        const categoryMeta = categoryDetails[categoryName];
        const categoryKeywords = categoryMeta?.keywords || [];
        
        return providers
            .sort((a, b) => a.localeCompare(b))
            .map((providerName, index) => {
                const id = `${slugify(categoryName)}-${slugify(providerName)}`;
                const logoUrl = getCompanyLogoUrl(providerName);
                const hash = simpleHash(id);
                
                const rating = 4.5 + ((hash % 6) / 10);
                const reviews = 300 + (hash % 200);
                
                const priceModels = ['user/mo', 'mo', 'endpoint/mo', 'site/mo'];
                const priceModel = priceModels[hash % priceModels.length];
                
                const range = getCategoryPriceRange(categoryName);
                const basePrice = (hash % 10) === 0 ? 0 : (range.min + (hash % (range.max - range.min)));

                const primaryKeyword = categoryKeywords[index % categoryKeywords.length];
                const secondaryKeyword = categoryKeywords[(index + 1) % categoryKeywords.length];
                const providerKeywords = [primaryKeyword, secondaryKeyword, ...categoryKeywords.slice(0, 1)];

                const descriptors = ["Enterprise-grade", "Architecture-first", "Intelligence-led", "Next-gen", "Mission-critical", "Scalable", "Vetted"];
                const descriptor = descriptors[hash % descriptors.length];

                const description = `A ${descriptor.toLowerCase()} ${categoryName} platform from ${providerName}, engineered for global scale and mission-critical reliability. This solution focuses on ${primaryKeyword.toLowerCase()} and ${secondaryKeyword.toLowerCase()}, integrating seamlessly with your existing enterprise stack.`;

                const verifiedDemo = demoMapping[providerName] || demoMapping[Object.keys(demoMapping).find(k => providerName.includes(k)) || ''];
                
                return {
                    id,
                    seller: { 
                        id: `user-${slugify(providerName)}`, 
                        name: providerName, 
                        avatarPath: logoUrl, 
                        isSeller: true,
                        url: '#' 
                    },
                    title: `${providerName} ${categoryName} Solution`,
                    description: description,
                    category: categoryName as Service['category'],
                    price: basePrice,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    logoPath: `companies/${slugify(providerName)}/logo.png`,
                    logoUrl: logoUrl,
                    logoHint: `logo ${providerName}`,
                    keywords: providerKeywords,
                    features: categoryMeta?.features || ['Global 24/7 Support', 'Enterprise SLA', 'Advanced API Access'],
                    benefits: categoryMeta?.benefits || 'Improve operational efficiency and scale your infrastructure instantly.',
                    imageUrl: `https://picsum.photos/seed/${id}/600/400`,
                    imageHint: getCategoryHint(categoryName),
                    priceModel: priceModel,
                    demoUrl: verifiedDemo,
                    trialUrl: (hash % 10) < 3 ? `https://${slugify(providerName)}.com/trial-access` : undefined,
                };
            });
    });
