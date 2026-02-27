import type { Service } from './types';
import { categoryDetails } from './category-data';

const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * Generates a professional logo URL based on the company domain.
 * Uses Clearbit API with a fallback to high-quality placeholders.
 */
export const getCompanyLogoUrl = (name: string) => {
    const domainMap: Record<string, string> = {
        'Cisco': 'cisco.com',
        'AWS': 'aws.amazon.com',
        'Amazon Web Services': 'aws.amazon.com',
        'Microsoft': 'microsoft.com',
        'Google': 'google.com',
        'CrowdStrike': 'crowdstrike.com',
        'Palo Alto Networks': 'paloaltonetworks.com',
        'Palo Alto': 'paloaltonetworks.com',
        'Equinix': 'equinix.com',
        'AT&T': 'att.com',
        'Verizon': 'verizon.com',
        'Comcast': 'comcast.com',
        'Spectrum': 'spectrum.com',
        'RingCentral': 'ringcentral.com',
        'Zscaler': 'zscaler.com',
        'Fortinet': 'fortinet.com',
        'Checkpoint': 'checkpoint.com',
        'Dell': 'dell.com',
        'HP': 'hp.com',
        'HPE': 'hpe.com',
        'Lenovo': 'lenovo.com',
        'IBM': 'ibm.com',
        'Oracle': 'oracle.com',
        'SAP': 'sap.com',
        'Salesforce': 'salesforce.com',
        'HubSpot': 'hubspot.com',
        'Zoom': 'zoom.us',
        'NICE': 'nice.com',
        'Genesys': 'genesys.com',
        'Talkdesk': 'talkdesk.com',
        'Five9': 'five9.com',
        'Dialpad': 'dialpad.com',
        'Nextiva': 'nextiva.com',
        '8x8': '8x8.com',
        'LogMeIn': 'logmein.com',
        'GoTo': 'goto.com',
        'Vonage': 'vonage.com',
    };

    const domain = domainMap[name] || domainMap[Object.keys(domainMap).find(k => name.includes(k)) || ''] || `${slugify(name)}.com`;
    return `https://logo.clearbit.com/${domain}?size=200`;
}

export const highestRatedProviders = [
    {
        categoryName: "Accounting Firms",
        categoryIcon: "Users",
        providers: [
            {
                id: 'tax-deloitte', name: 'Deloitte', url: 'https://www.deloitte.com/', logoPath: 'companies/deloitte/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-deloitte-quote', name: 'Tax & Audit Services', description: 'Deloitte is one of the "Big Four" accounting firms and a global leader in providing audit, assurance, tax, and advisory services. Their services are designed for large, multinational corporations and help organizations navigate complex regulatory environments, manage risk, and build trust with stakeholders.' }] }
            },
            {
                id: 'tax-pwc', name: 'PwC', url: 'https://www.pwc.com/', logoPath: 'companies/pwc/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-pwc-quote', name: 'Tax & Audit Services', description: 'PwC is a global network of firms providing industry-focused assurance, tax, and consulting services. Their goal is to help organizations build trust and achieve sustained outcomes.' }] }
            },
            {
                id: 'tax-ey', name: 'Ernst & Young (EY)', url: 'https://www.ey.com/', logoPath: 'companies/ernst-young-ey/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-ey-quote', name: 'Tax & Audit Services', description: 'Ernst & Young (EY) is a global leader in assurance, tax, transaction, and advisory services. Their purpose is to build a better working world by helping their clients capitalize on new opportunities and manage risk.' }] }
            },
            {
                id: 'tax-kpmg', name: 'KPMG', url: 'https://kpmg.com/', logoPath: 'companies/kpmg/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-kpmg-quote', name: 'Tax & Audit Services', description: 'KPMG is a global network of professional firms providing audit, tax, and advisory services. They work with clients in a wide range of industries, helping them to mitigate risks and grasp opportunities.' }] }
            },
            {
                id: 'tax-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', logoPath: 'companies/bennett-thrasher/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-bt-quote', name: 'Tax & Audit Advisory', description: 'Bennett Thrasher is one of the largest full-service accounting and advisory firms in the United States. They offer a comprehensive range of tax, audit, and consulting services to businesses and high-net-worth individuals.' }] }
            },
        ]
    },
    {
        categoryName: "Audio Visual",
        categoryIcon: "Headset",
        providers: [
            {
                id: 'av-avi-spl', name: 'AVI-SPL', url: 'https://www.avispl.com/', logoPath: 'companies/avi-spl/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-avispl-quote', name: 'AV Integration Services', demoUrl: 'https://www.youtube.com/embed/UAvd_g4tA3I', description: 'As a global leader in digital workplace solutions, AVI-SPL provides comprehensive AV integration services tailored for the modern enterprise.' }] }
            },
            {
                id: 'av-diversified', name: 'Diversified', url: 'https://www.diversifiedus.com/', logoPath: 'companies/diversified/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-diversified-quote', name: 'AV Solutions', description: 'Diversified offers end-to-end technology solutions that drive connection and collaboration. Their expertise spans from corporate AV and digital signage to broadcast media.' }] }
            },
            {
                id: 'av-crestron', name: 'Crestron', url: 'https://www.crestron.com/', logoPath: 'companies/crestron/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-crestron-quote', name: 'AV Control Systems', description: 'Crestron provides premier control and automation systems that create seamless, intelligent environments for both commercial and residential spaces.' }] }
            },
             {
                id: 'av-extron', name: 'Extron', url: 'https://www.extron.com/', logoPath: 'companies/extron/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-extron-quote', name: 'AV Solutions', description: 'Extron is a leading manufacturer of professional AV system integration products, including AV control systems and computer-video interfaces.' }] }
            },
            {
                id: 'av-biamp', name: 'Biamp', url: 'https://www.biamp.com/', logoPath: 'companies/biamp/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-biamp-quote', name: 'Networked Audio & Video', description: 'Biamp is a leader in networked media systems for professional audio and video installations.' }] }
            }
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        categoryIcon: "Signal",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-comcast-100', name: 'Business Internet 100', price: 100, trialUrl: 'https://business.comcast.com/learn/internet', description: 'Reliable 100 Mbps download speeds for essential daily operations like email and web browsing.' },
                { id: 'bband-comcast-300', name: 'Business Internet 300', price: 150, description: 'Designed for growing businesses with multiple users and increasing cloud application usage.' },
                { id: 'bband-comcast-600', name: 'Business Internet 600', price: 200, description: 'Tailored for businesses with high-bandwidth requirements and data-intensive operations.' },
              ]}
            },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/', logoPath: 'companies/t-mobile/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-tmobile-unlimited', name: '5G Business Unlimited', price: 50, description: 'Unlimited, high-speed 5G connection with no data caps, providing a powerful and flexible connectivity solution.' },
                { id: 'fwa-tmobile-ultra', name: '5G Business Ultra', price: 70, description: 'Higher priority data on the network, ensuring you receive the fastest possible 5G speeds.' },
              ]}
            },
            { id: 'fwa-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-verizon-100', name: '100 Mbps Plan', price: 69, description: 'Dependable, high-speed internet connection with guaranteed speeds for small offices.' },
                { id: 'fwa-verizon-200', name: '200 Mbps Plan', price: 99, description: 'Supports multiple users engaged in video conferencing and cloud-based collaboration tools.' },
                { id: 'fwa-verizon-400', name: '400 Mbps Plan', price: 199, description: 'Designed for businesses with demanding applications and a high number of connected devices.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Cloud Solutions",
        categoryIcon: "Cloud",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', logoPath: 'companies/amazon-web-services/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-aws-quote', name: 'Pay-As-You-Go', trialUrl: 'https://aws.amazon.com/free/', description: 'The world\'s most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services.' }] }
            },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', logoPath: 'companies/microsoft-azure/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-azure-quote', name: 'Pay-As-You-Go', trialUrl: 'https://azure.microsoft.com/en-us/free/', description: 'An ever-expanding set of cloud services to help your organization meet your business challenges.' }] }
            },
            { id: 'cloud-gcp', name: 'Google Cloud Platform', url: 'https://cloud.google.com/', logoPath: 'companies/google-cloud/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-gcp-quote', name: 'Pay-As-You-Go', description: 'A suite of cloud computing services that runs on the same infrastructure that Google uses internally.' }] }
            },
        ]
    },
    {
        categoryName: "Cloud Security Services (SSE)",
        categoryIcon: "Shield",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/', logoPath: 'companies/zscaler/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-zscaler-pro', name: 'Professional', price: 50, demoUrl: 'https://www.youtube.com/embed/wF-m-j_h-uQ', description: 'Core cloud security services designed to secure your internet and SaaS access.' },
                { id: 'cs-zscaler-bus', name: 'Business', price: 75, description: 'Includes integrated Cloud Access Security Broker (CASB) and Data Loss Prevention (DLP).' },
                { id: 'cs-zscaler-ent', name: 'Enterprise', price: 100, description: 'Most comprehensive offering, providing a full Zero Trust Network Access (ZTNA) solution.' },
              ]}
            },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-pa-pro', name: 'Professional', price: 55, description: 'Prisma Access Professional delivers a unified security solution for branch offices and mobile workforce.' },
                { id: 'cs-pa-bus', name: 'Business', price: 80, description: 'Enhances the Professional offering with ZTNA 2.0 and advanced threat intelligence.' },
                { id: 'cs-pa-ent', name: 'Enterprise', price: 110, description: 'Offers the highest level of security, visibility, and control for large organizations.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Contact Center",
        categoryIcon: "Headset",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/', logoPath: 'companies/nice/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-nice-essentials', name: 'Essentials', price: 90, description: 'Powerful omnichannel routing capabilities for voice, email, and chat interactions.', demoUrl: 'https://www.youtube.com/embed/668nU4sgk-c' },
                { id: 'cc-nice-advanced', name: 'Advanced', price: 110, description: 'Integrates a full Workforce Optimization (WFO) suite for performance management.' },
                { id: 'cc-nice-complete', name: 'Complete', price: 130, description: 'Ultimate enterprise-grade suite, offering advanced analytics and AI-driven insights.' },
              ]}
            },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/', logoPath: 'companies/genesys/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-genesys-1', name: 'Cloud CX 1', price: 75, description: 'Voice-centric contact center solution perfect for phone-based interactions.' },
                { id: 'cc-genesys-2', name: 'Cloud CX 2', price: 110, description: 'Full omnichannel experience, integrating email, web chat, and SMS channels.' },
                { id: 'cc-genesys-3', name: 'Cloud CX 3', price: 140, description: 'Advanced suite designed for optimizing your entire contact center operation.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        categoryIcon: "ShieldAlert",
        providers: [
            { 
                id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/', logoPath: 'companies/crowdstrike/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-cs-50u', name: '50 Users', price: 1250, description: 'Falcon Complete provides 24/7 expert-driven threat monitoring and remediation.' },
                        { id: 'mdr-cs-100u', name: '100 Users', price: 2400, description: 'Round-the-clock protection and access to elite security expertise for growing businesses.' },
                        { id: 'mdr-cs-500u', name: '500 Users', price: 11500, description: 'Proactive threat hunting and investigation across your entire environment.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/', logoPath: 'companies/red-canary/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-rc-50u', name: '50 Users', price: 1500, description: '24/7 threat monitoring and investigation by expert Security Operations team.' },
                        { id: 'mdr-rc-100u', name: '100 Users', price: 2900, description: 'Expert-led threat hunting and guided response, acting as a force multiplier.' },
                    ]}
                ]}
            },
        ]
    },
    {
        categoryName: "SD-WAN",
        categoryIcon: "Globe",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cisco-50', name: 'Up to 50 Users', description: 'Secure, automated, and intelligent network management for small branch offices.', trialUrl: 'https://www.cisco.com/c/en/us/products/routers/sd-wan/index.html' },
                { id: 'sdwan-cisco-100', name: 'Up to 100 Users', description: 'Scalable SD-WAN solution designed for mid-sized deployments.' },
                { id: 'sdwan-cisco-500', name: '500+ Users', description: 'Enterprise-scale solution providing comprehensive security and analytics.' },
              ]}
            },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-fortinet-50', name: 'Up to 50 Users', description: 'Secure SD-WAN solution fully integrated into FortiGate firewalls.' },
                { id: 'sdwan-fortinet-100', name: 'Up to 100 Users', description: 'Application-aware routing to intelligently steer traffic and self-heal.' },
              ]}
            },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        categoryIcon: "Phone",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-rc-core', name: 'Core', price: 20, description: 'Essential, all-in-one business phone system with unlimited calling.', demoUrl: 'https://www.youtube.com/embed/DFR1A3p_a-g' },
                { id: 'voip-rc-advanced', name: 'Advanced', price: 25, description: 'Powerful capabilities for managing higher call volumes and complex workflows.' },
                { id: 'voip-rc-ultra', name: 'Ultra', price: 35, description: 'Top-tier plan designed for data-driven organizations with advanced analytics.' },
              ]}
            },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', logoPath: 'companies/nextiva/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-nextiva-essential', name: 'Essential', price: 23, description: 'Complete and reliable business phone system with all core features.' },
                { id: 'voip-nextiva-pro', name: 'Professional', price: 27, description: 'Designed for teams that need more collaboration and mobile tools.' },
                { id: 'voip-nextiva-enterprise', name: 'Enterprise', price: 37, description: 'Feature-rich experience for businesses with advanced CRM integrations.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Firewall",
        categoryIcon: "Shield",
        providers: [
            { id: 'fw-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'fw-fortinet-60f', name: 'FortiGate 60F Series', price: 150, description: 'Industry-leading Next-Generation Firewall (NGFW) for small offices and branches.' },
                { id: 'fw-fortinet-100f', name: 'FortiGate 100F Series', price: 450, description: 'High-performance NGFW with integrated SD-WAN and advanced threat protection for mid-sized organizations.' },
              ]}
            },
            { id: 'fw-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'fw-pa-440', name: 'PA-440 Series', price: 200, description: 'AI-powered Next-Generation Firewall designed for distributed enterprise branches and small businesses.' },
                { id: 'fw-pa-1410', name: 'PA-1410 Series', price: 800, description: 'Purpose-built hardware for campus and medium enterprise environments, delivering superior visibility and control.' },
              ]}
            },
            { id: 'fw-checkpoint', name: 'Check Point', url: 'https://www.checkpoint.com/', logoPath: 'companies/checkpoint/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'fw-cp-1500', name: 'Quantum Spark 1500', price: 180, description: 'All-in-one security gateway providing enterprise-grade security for small to medium businesses.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Internet Access",
        categoryIcon: "Globe",
        providers: [
            { id: 'dia-att', name: 'AT&T Business', url: 'https://www.business.att.com/', logoPath: 'companies/at-t/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'dia-att-100', name: 'Dedicated Internet 100M', price: 400, description: 'Symmetrical, reliable fiber internet with proactive monitoring and 99.99% uptime SLA.' },
                { id: 'dia-att-1g', name: 'Dedicated Internet 1G', price: 950, description: 'High-speed fiber connectivity for data-intensive enterprise applications and heavy cloud usage.' },
              ]}
            },
            { id: 'dia-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'dia-verizon-100', name: 'Business DIA 100M', price: 420, description: 'Premier dedicated fiber connectivity with guaranteed bandwidth and industry-leading SLAs.' },
              ]}
            }
        ]
    },
    {
        categoryName: "CPE",
        categoryIcon: "Router",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'cpe-cisco-isr', name: 'Cisco ISR 4000 Series', price: 120, description: 'Integrated Services Routers that provide a high-performance, secure, and reliable branch office experience.' },
                { id: 'cpe-cisco-cat', name: 'Cisco Catalyst 9300', price: 80, description: 'The next generation of industry-leading stackable enterprise switching for security, IoT, and cloud.' },
              ]}
            },
            { id: 'cpe-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'cpe-forti-ap', name: 'FortiAP Series', price: 40, description: 'High-performance wireless access points designed for secure and efficient indoor and outdoor deployments.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        categoryIcon: "ShieldCheck",
        providers: [
            { id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'xdr-pa-cortex', name: 'Cortex XDR', price: 45, description: 'The industry’s first extended detection and response platform that integrates endpoint, network and cloud data.' },
              ]}
            },
            { id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/', logoPath: 'companies/crowdstrike/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'xdr-cs-falcon', name: 'Falcon Insight XDR', price: 42, description: 'Unify detection and response across your entire enterprise with the world’s leading cloud-native XDR platform.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Data Center Services",
        categoryIcon: "Server",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/', logoPath: 'companies/equinix/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'dc-eq-colo', name: 'Retail Colocation', price: 1200, description: 'World-class colocation services in the world’s most interconnected data centers.' },
              ]}
            },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/', logoPath: 'companies/digital-realty/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'dc-dr-colo', name: 'Cloud-Enabled Colocation', price: 1100, description: 'Scalable data center solutions designed to support your hybrid cloud strategy and interconnection needs.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Mobile Services",
        categoryIcon: "Smartphone",
        providers: [
            { id: 'mob-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mob-verizon-unl', name: 'Business Unlimited Plus', price: 45, description: 'Essential unlimited talk, text, and data for business teams with premium network access.' },
              ]}
            },
            { id: 'mob-att', name: 'AT&T Business', url: 'https://www.business.att.com/', logoPath: 'companies/at-t/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mob-att-unl', name: 'Business Unlimited Elite', price: 50, description: 'High-speed unlimited data with the most hotspot data and advanced security features.' },
              ]}
            }
        ]
    },
    {
        categoryName: "POTS Solutions",
        categoryIcon: "Signal",
        providers: [
            { id: 'pots-granite', name: 'Granite Telecommunications', url: 'https://www.granitenet.com/', logoPath: 'companies/granite/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'pots-granite-epots', name: 'EPIK POTS Replacement', price: 40, description: 'Reliable, wireless POTS replacement solution for voice, fire, alarm, and elevator lines.' },
              ]}
            },
            { id: 'pots-mettel', name: 'MetTel', url: 'https://www.mettel.net/', logoPath: 'companies/mettel/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'pots-mettel-pots', name: 'MetTel POTS Transformation', price: 45, description: 'Digital transformation of legacy analog lines into secure, managed cloud-based connections.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Structured Cabling",
        categoryIcon: "Network",
        providers: [
            { id: 'cable-blackbox', name: 'Black Box', url: 'https://www.blackbox.com/', logoPath: 'companies/black-box/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'cable-bb-inst', name: 'Structured Cabling Services', price: 0, description: 'Global design and installation services for copper and fiber optic network infrastructure.' },
              ]}
            }
        ]
    },
    {
        categoryName: "Data Certifications & Attestations",
        categoryIcon: "BadgeCheck",
        providers: [
            { id: 'cert-vanta', name: 'Vanta', url: 'https://www.vanta.com/', logoPath: 'companies/vanta/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'cert-vanta-soc2', name: 'SOC 2 Automation', price: 500, description: 'Automate your SOC 2, ISO 27001, and HIPAA compliance readiness with continuous monitoring.' },
              ]}
            },
            { id: 'cert-drata', name: 'Drata', url: 'https://drata.com/', logoPath: 'companies/drata/logo.png',
              pricing: { model: 'quote-based', tiers: [
                { id: 'cert-drata-comp', name: 'Compliance Autopilot', price: 550, description: 'Streamline your audit readiness and maintain continuous compliance across multiple security frameworks.' },
              ]}
            }
        ]
    }
];

// Sort categories alphabetically by categoryName
highestRatedProviders.sort((a, b) => a.categoryName.localeCompare(b.categoryName));

// Sort providers within each category alphabetically by name
highestRatedProviders.forEach(category => {
    if (category.providers) {
        category.providers.sort((a, b) => a.name.localeCompare(b.name));
    }
});

// Helper function to create a consistent hash from a string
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

export const allGeneratedServices: Service[] = highestRatedProviders.flatMap(category => {
    const processProvider = (provider: any) => {
        const logoPath = provider.logoPath;
        const logoUrl = getCompanyLogoUrl(provider.name);

        const baseService = {
            seller: { 
              id: `user-${provider.id}`, 
              name: provider.name, 
              avatarPath: logoUrl, 
              isSeller: true,
              url: provider.url
            },
            category: category.categoryName as Service['category'],
            logoPath: logoPath,
            logoUrl: logoUrl,
            logoHint: `logo ${provider.name}`,
            keywords: categoryDetails[category.categoryName]?.keywords || [],
        };

        const createTitle = (providerName: string, tierName: string) => {
            const lowerTier = tierName.toLowerCase();
            const lowerProvider = providerName.toLowerCase();
            if (lowerTier.includes(lowerProvider)) return tierName;
            return `${providerName} - ${tierName}`;
        }

        const getFeatures = (seed: string): string[] => {
            const hash = simpleHash(seed);
            const featuresPool = [
                '24/7 Priority Support', 'Dedicated Account Manager', 'Advanced Analytics & Reporting',
                'Custom Integrations', 'Enhanced Security (SOC 2, ISO 27001)', 'API Access',
                'Comprehensive SLA', 'Automated Backups', 'Zero-Trust Architecture',
                'Compliance Automation', 'White-glove Onboarding', 'Custom Permissions'
            ];
            const numFeatures = 4 + (Math.abs(hash) % 3);
            const startIndex = Math.abs(hash) % (featuresPool.length - numFeatures + 1);
            return Array.from({ length: numFeatures }, (_, i) => featuresPool[startIndex + i]);
        }
        
        const getBenefits = (seed: string): string => {
            const hash = simpleHash(seed + 'benefits');
            const benefitsPool = [
                'Unleash your team\'s potential by streamlining complex workflows.',
                'Achieve unparalleled operational excellence with deep performance insights.',
                'Gain a decisive competitive advantage with real-time data analysis.',
                'Future-proof your business with a scalable and secure platform.',
                'Elevate your customer experience with fast and reliable services.',
                'Optimize your IT budget and reduce total cost of ownership (TCO).',
            ];
            const index = Math.abs(hash) % benefitsPool.length;
            return benefitsPool[index];
        }

        if (provider.pricing && provider.pricing.model === 'tiered' && provider.pricing.sections) {
            return provider.pricing.sections.flatMap((section: any) => 
                section.tiers.map((tier: any) => {
                    const serviceId = tier.id;
                    const hash = simpleHash(serviceId);
                    const rating = 4.5 + (Math.abs(hash % 6) / 10);
                    const reviews = 350 + Math.abs(hash % 150);

                    return {
                        ...baseService,
                        id: serviceId,
                        title: createTitle(provider.name, tier.name),
                        description: tier.description,
                        price: tier.price || 0,
                        rating: parseFloat(rating.toFixed(1)),
                        reviews: reviews,
                        features: getFeatures(serviceId),
                        benefits: getBenefits(serviceId),
                        imageUrl: `https://picsum.photos/seed/${serviceId}/600/400`,
                        imageHint: getCategoryHint(category.categoryName),
                        demoUrl: tier.demoUrl,
                        trialUrl: tier.trialUrl,
                        priceModel: section.unit || 'mo',
                    };
                })
            );
        }

        if (provider.pricing && provider.pricing.tiers) {
            return provider.pricing.tiers.map((tier: any) => {
                const serviceId = tier.id;
                const hash = simpleHash(serviceId);
                const rating = 4.5 + (Math.abs(hash % 6) / 10);
                const reviews = 350 + Math.abs(hash % 150);

                return {
                    ...baseService,
                    id: serviceId,
                    title: createTitle(provider.name, tier.name),
                    description: tier.description,
                    price: tier.price || 0,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    features: getFeatures(serviceId),
                    benefits: getBenefits(serviceId),
                    imageUrl: `https://picsum.photos/seed/${serviceId}/600/400`,
                    imageHint: getCategoryHint(category.categoryName),
                    demoUrl: tier.demoUrl,
                    trialUrl: tier.trialUrl,
                    priceModel: provider.pricing.model === 'per-user' ? 'user/mo' : 'mo',
                };
            });
        }
        
        const hash = simpleHash(provider.id);
        const rating = 4.8;
        const reviews = 420;
        return {
            ...baseService,
            id: provider.id,
            title: provider.name,
            description: provider.pricing?.tiers?.[0]?.description || provider.pricing?.sections?.[0]?.tiers?.[0]?.description || 'Verified enterprise infrastructure solution.',
            price: 0,
            rating: rating,
            reviews: reviews,
            features: getFeatures(provider.id),
            benefits: getBenefits(provider.id),
            imageUrl: `https://picsum.photos/seed/${provider.id}/600/400`,
            imageHint: getCategoryHint(category.categoryName),
            priceModel: 'mo',
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => b.reviews - a.reviews);
