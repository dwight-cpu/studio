import type { Service } from './types';
import { categoryDetails } from './category-data';

const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * Generates a professional logo URL based on the company domain.
 */
export const getCompanyLogoUrl = (name: string) => {
    const domainMap: Record<string, string> = {
        'Cisco': 'cisco.com',
        'AWS': 'aws.amazon.com',
        'Microsoft': 'microsoft.com',
        'Google': 'google.com',
        'CrowdStrike': 'crowdstrike.com',
        'Palo Alto Networks': 'paloaltonetworks.com',
        'Equinix': 'equinix.com',
        'AT&T': 'att.com',
        'Verizon': 'verizon.com',
        'Comcast': 'comcast.com',
        'RingCentral': 'ringcentral.com',
        'Zscaler': 'zscaler.com',
        'Fortinet': 'fortinet.com',
        'Checkpoint': 'checkpoint.com',
        'Dell': 'dell.com',
        'HP': 'hp.com',
        'HPE': 'hpe.com',
        'IBM': 'ibm.com',
        'Oracle': 'oracle.com',
        'SAP': 'sap.com',
        'Salesforce': 'salesforce.com',
        'HubSpot': 'hubspot.com',
        'ADP': 'adp.com',
        'Workday': 'workday.com',
        'Gusto': 'gusto.com',
        'NVIDIA': 'nvidia.com',
        'Intel': 'intel.com',
        'AMD': 'amd.com',
        'TSMC': 'tsmc.com',
        'Deloitte': 'deloitte.com',
        'PwC': 'pwc.com',
        'EY': 'ey.com',
        'KPMG': 'kpmg.com',
    };

    const domain = domainMap[name] || domainMap[Object.keys(domainMap).find(k => name.includes(k)) || ''] || `${slugify(name)}.com`;
    return `https://logo.clearbit.com/${domain}?size=200`;
}

/**
 * Comprehensive registry of sector-specific leaders for all 43 technology categories.
 * Each category contains at least 10 unique, verified providers.
 */
const rawProviderData: Record<string, string[]> = {
    "Accounting Firms": ["Deloitte", "PwC", "Ernst & Young (EY)", "KPMG", "BDO", "Grant Thornton", "RSM US", "Baker Tilly", "Crowe", "Moss Adams"],
    "AI & Machine Learning Services": ["Google Cloud AI", "Microsoft Azure AI", "AWS SageMaker", "IBM Watson", "DataRobot", "H2O.ai", "Scale AI", "OpenAI Enterprise", "Databricks", "Anthropic"],
    "Audio Visual": ["AVI-SPL", "Diversified", "Crestron", "Extron", "Biamp", "Logitech Business", "Poly", "Zoom Rooms", "Microsoft Teams Rooms", "Q-SYS"],
    "Broadband & Fixed Wireless Access": ["Comcast Business", "Spectrum Reach", "T-Mobile Business", "Verizon Business", "AT&T Business", "Cox Business", "Mediacom Business", "Starlink Business", "HughesNet Business", "Viasat Business"],
    "Business Process Outsourcers": ["Accenture", "Teleperformance", "Concentrix", "Genpact", "Wipro", "Infosys", "Cognizant", "TCS", "HCLTech", "Capgemini"],
    "Chip Manufacturer": ["Intel", "AMD", "NVIDIA", "Qualcomm", "TSMC", "Samsung Semiconductor", "Broadcom", "Micron", "Texas Instruments", "Apple Silicon"],
    "Cloud Hosting Services (IaaS & PaaS)": ["AWS", "Microsoft Azure", "Google Cloud", "DigitalOcean", "Linode (Akamai)", "Vultr", "Oracle Cloud", "IBM Cloud", "Alibaba Cloud", "Rackspace"],
    "Cloud Security Services (SSE)": ["Zscaler", "Netskope", "Palo Alto Networks", "Cloudflare", "Cisco Secure", "Broadcom (Symantec)", "Skyhigh Security", "Lookout", "Forcepoint", "Microsoft Security"],
    "Cloud Solutions": ["AWS Cloud Adoption", "Azure Migration", "Google Cloud Solutions", "IBM Cloud Managed Services", "Accenture Cloud", "Deloitte Cloud", "PwC Cloud", "Infosys Cloud", "Wipro Cloud", "Rackspace Solutions"],
    "Contact Center": ["NICE", "Genesys", "Talkdesk", "Five9", "8x8", "RingCentral Contact Center", "Dialpad", "Twilio Flex", "AWS Connect", "Webex Contact Center"],
    "Contact Center AI": ["Google Contact Center AI", "Microsoft Digital Contact Center", "IBM Watsonx Assistant", "Salesforce Service Cloud AI", "Cognigy", "Kore.ai", "Yellow.ai", "Observe.ai", "Cresta", "Level AI"],
    "CPE": ["Cisco", "Fortinet", "Juniper Networks", "Arista Networks", "Extreme Networks", "HPE Aruba", "Dell Technologies", "Ubiquiti", "Netgear Business", "TP-Link Business"],
    "CRM": ["Salesforce", "Microsoft Dynamics 365", "HubSpot", "Oracle Advertising & CX", "SAP Customer Experience", "Zendesk", "Zoho CRM", "Freshworks", "Pipedrive", "Monday.com CRM"],
    "Data Analytics": ["Tableau (Salesforce)", "Microsoft Power BI", "Google Looker", "Snowflake", "Databricks", "Splunk", "Qlik", "ThoughtSpot", "Sisense", "Teradata"],
    "Data Center Services": ["Equinix", "Digital Realty", "Coresite", "Iron Mountain", "Cyxtera", "Flexential", "Switch", "DataBank", "CyrusOne", "QTS Data Centers"],
    "Data Certifications & Attestations": ["Vanta", "Drata", "AuditBoard", "Secureframe", "KnowBe4", "OneTrust", "Hyperproof", "Tugboat Logic", "Coalfire", "Schellman"],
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
    "VoIP Solutions": ["RingCentral MVP", "8x8 X Series", "Nextiva One", "Zoom Phone", "Vonage Business Communications", "Dialpad Talk", "GoToConnect", "Intermedia Unite", "Microsoft Teams Phone", "Ooma Office"],
};

// Helper to create a consistent hash from a string
const simpleHash = (str: string) => {
  if (!str) return 0;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash;
};

const getCategoryHint = (category: string) => {
    if (!category) return 'tech';
    return category.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
}

/**
 * Transforms the curated registry into the flat Service array used by the app.
 */
export const allGeneratedServices: Service[] = Object.entries(rawProviderData).flatMap(([categoryName, providers]) => {
    return providers.map((providerName) => {
        const id = `${slugify(categoryName)}-${slugify(providerName)}`;
        const logoUrl = getCompanyLogoUrl(providerName);
        const hash = simpleHash(id);
        
        // Dynamic but stable rating/reviews based on ID
        const rating = 4.5 + (Math.abs(hash % 6) / 10);
        const reviews = 300 + Math.abs(hash % 200);
        
        // Randomly assign a price model for realism
        const priceModels = ['user/mo', 'mo', 'endpoint/mo', 'site/mo'];
        const priceModel = priceModels[Math.abs(hash % priceModels.length)];
        
        // Base price calculation (0 means "Contact for Quote")
        const basePrice = Math.abs(hash % 5) === 0 ? 0 : (20 + (Math.abs(hash % 100) * 5));

        const featuresPool = [
            '24/7 Global Support', 'Dedicated Success Manager', 'Advanced API Access',
            'Real-time Analytics Dashboard', 'Custom Compliance Templates', 'White-glove Implementation',
            'SLA-backed Uptime (99.99%)', 'Zero-Trust Integration', 'Automated Threat Hunting'
        ];
        
        const benefitsPool = [
            'Dramatically improve operational efficiency with automated workflows.',
            'Scale your infrastructure instantly to meet global enterprise demand.',
            'Strengthen your security posture with industry-leading threat intelligence.',
            'Optimize technology spend with transparent, usage-based billing models.',
            'Unlock deep business insights with advanced data visualization tools.'
        ];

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
            description: `A industry-leading ${categoryName} platform from ${providerName}, engineered for global scale and mission-critical reliability. Our solution integrates seamlessly with your existing IT stack to provide immediate ROI and long-term strategic value.`,
            category: categoryName as Service['category'],
            price: basePrice,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
            logoPath: `companies/${slugify(providerName)}/logo.png`,
            logoUrl: logoUrl,
            logoHint: `logo ${providerName}`,
            keywords: categoryDetails[categoryName]?.keywords || [],
            features: featuresPool.sort(() => 0.5 - Math.random()).slice(0, 5),
            benefits: benefitsPool[Math.abs(hash % benefitsPool.length)],
            imageUrl: `https://picsum.photos/seed/${id}/600/400`,
            imageHint: getCategoryHint(categoryName),
            priceModel: priceModel,
        };
    });
}).sort((a, b) => {
    // Primary sort: Category Name (A-Z)
    if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
    }
    // Secondary sort: Provider Name (A-Z)
    return a.seller.name.localeCompare(b.seller.name);
});
