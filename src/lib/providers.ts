
import type { Service } from './types';
import { categoryDetails } from './category-data';

export const highestRatedProviders = [
    {
        categoryName: "Audio Visual",
        categoryIcon: "Headset",
        providers: [
            {
                id: 'av-avi-spl', name: 'AVI-SPL', url: 'https://www.avispl.com/', imageUrl: 'https://picsum.photos/seed/avispl-logo/100/40', imageHint: 'video collaboration',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-avispl-quote', name: 'AV Integration Services', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'av-diversified', name: 'Diversified', url: 'https://www.diversifiedus.com/', imageUrl: 'https://picsum.photos/seed/diversified-logo/100/40', imageHint: 'media technology',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-diversified-quote', name: 'AV Solutions', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'av-crestron', name: 'Crestron', url: 'https://www.crestron.com/', imageUrl: 'https://picsum.photos/seed/crestron-logo/100/40', imageHint: 'automation control',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-crestron-quote', name: 'AV Control Systems', description: 'Contact an authorized dealer for pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        categoryIcon: "Signal",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', imageUrl: 'https://picsum.photos/seed/comcast-logo/100/40', imageHint: 'broadband modem',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-comcast-100', name: 'Business Internet 100', price: 100, description: '100 Mbps broadband internet.' },
                { id: 'bband-comcast-300', name: 'Business Internet 300', price: 150, description: '300 Mbps broadband internet.' },
                { id: 'bband-comcast-600', name: 'Business Internet 600', price: 200, description: '600 Mbps broadband internet.' },
              ]}
            },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', imageUrl: 'https://picsum.photos/seed/tmobile-logo/100/40', imageHint: '5g tower',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-tmobile-unlimited', name: '5G Business Unlimited', price: 50, description: 'Unlimited 5G business internet.' },
                { id: 'fwa-tmobile-ultra', name: '5G Business Ultra', price: 70, description: 'Ultra-fast 5G business internet.' },
              ]}
            },
            { id: 'fwa-verizon', name: 'Verizon Business FWA', url: 'https://www.verizon.com/business/products/networks/internet/5g-business-internet/', imageUrl: 'https://picsum.photos/seed/verizon-logo/100/40', imageHint: '5g wireless',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-verizon-100', name: '100 Mbps Plan', price: 69, description: '100 Mbps 5G fixed wireless access.' },
                { id: 'fwa-verizon-200', name: '200 Mbps Plan', price: 99, description: '200 Mbps 5G fixed wireless access.' },
                { id: 'fwa-verizon-400', name: '400 Mbps Plan', price: 199, description: '400 Mbps 5G fixed wireless access.' },
              ]}
            },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/business/internet', imageUrl: 'https://picsum.photos/seed/spectrum-logo/100/40', imageHint: 'cable internet',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-spectrum-300', name: 'Business Internet 300', price: 65, description: '300 Mbps broadband internet.' },
                { id: 'bband-spectrum-600', name: 'Business Internet 600', price: 125, description: '600 Mbps broadband internet.' },
                { id: 'bband-spectrum-1g', name: 'Business Internet 1 Gig', price: 185, description: '1 Gbps broadband internet.' },
              ]}
            },
            { id: 'bband-cox', name: 'Cox Business', url: 'https://www.cox.com/business/internet.html', imageUrl: 'https://picsum.photos/seed/cox-logo/100/40', imageHint: 'coax internet',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-cox-100', name: 'Business Internet 100', price: 90, description: '100 Mbps broadband internet.' },
                { id: 'bband-cox-250', name: 'Business Internet 250', price: 140, description: '250 Mbps broadband internet.' },
                { id: 'bband-cox-500', name: 'Business Internet 500', price: 190, description: '500 Mbps broadband internet.' },
              ]}
            },
            { id: 'fwa-att', name: 'AT&T Business FWA', url: 'https://www.business.att.com/products/internet-for-business.html', imageUrl: 'https://picsum.photos/seed/att-logo/100/40', imageHint: 'fixed wireless',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-att-50', name: 'Business Internet 50', price: 60, description: '50 Mbps fixed wireless access.' },
                { id: 'fwa-att-100', name: 'Business Internet 100', price: 80, description: '100 Mbps fixed wireless access.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        categoryIcon: "Cloud",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', imageUrl: 'https://picsum.photos/seed/aws-logo/100/40', imageHint: 'cloud infrastructure',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-aws-quote', name: 'Pay-As-You-Go', description: 'Pricing varies based on usage of services like EC2, S3, and RDS. Contact for estimate.' }] }
            },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', imageUrl: 'https://picsum.photos/seed/azure-logo/100/40', imageHint: 'cloud platform',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-azure-quote', name: 'Pay-As-You-Go', description: 'Pricing varies based on usage of VMs, Storage, and SQL Database. Contact for estimate.' }] }
            },
            { id: 'cloud-gcp', name: 'Google Cloud Platform', url: 'https://cloud.google.com/', imageUrl: 'https://picsum.photos/seed/gcp-logo/100/40', imageHint: 'google cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-gcp-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on Compute Engine, Cloud Storage, and BigQuery.' }] }
            },
            { id: 'cloud-oracle', name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud/', imageUrl: 'https://picsum.photos/seed/oracle-logo/100/40', imageHint: 'oracle database',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-oracle-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on OCI compute, storage, and database services.' }] }
            },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', imageUrl: 'https://picsum.photos/seed/ibm-logo/100/40', imageHint: 'enterprise cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-ibm-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on VPC, Bare Metal, and AI services.' }] }
            },
            { id: 'cloud-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', imageUrl: 'https://picsum.photos/seed/digitalocean-logo/100/40', imageHint: 'developer cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'cloud-do-droplet-basic', name: 'Basic Droplet', price: 5, description: 'Starting at $5/mo' },
                  { id: 'cloud-do-droplet-premium', name: 'Premium Droplet', price: 6, description: 'Starting at $6/mo' },
                  { id: 'cloud-do-k8s', name: 'Kubernetes', price: 12, description: 'Starting at $12/mo per node' },
              ]}
            },
            { id: 'cloud-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', imageUrl: 'https://picsum.photos/seed/linode-logo/100/40', imageHint: 'akamai cloud',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-linode-shared', name: 'Shared CPU', price: 5, description: 'Starting at $5/mo' },
                { id: 'cloud-linode-dedicated', name: 'Dedicated CPU', price: 36, description: 'Starting at $36/mo' },
              ]}
            },
             { id: 'cloud-vultr', name: 'Vultr', url: 'https://www.vultr.com/', imageUrl: 'https://picsum.photos/seed/vultr-logo/100/40', imageHint: 'independent cloud',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-vultr-compute', name: 'Cloud Compute', price: 6, description: 'Starting at $6/mo' },
                { id: 'cloud-vultr-bare-metal', name: 'Bare Metal', price: 120, description: 'Starting at $120/mo' },
              ]}
            },
        ]
    },
    {
        categoryName: "Cloud Security Services (SSE)",
        categoryIcon: "Shield",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', imageUrl: 'https://picsum.photos/seed/zscaler-logo/100/40', imageHint: 'cloud protection',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-zscaler-pro', name: 'Professional', price: 50, description: 'Professional cloud security service.' },
                { id: 'cs-zscaler-bus', name: 'Business', price: 75, description: 'Business cloud security service.' },
                { id: 'cs-zscaler-ent', name: 'Enterprise', price: 100, description: 'Enterprise cloud security service.' },
              ]}
            },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', imageUrl: 'https://picsum.photos/seed/paloalto-logo/100/40', imageHint: 'cloud firewall',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-pa-pro', name: 'Professional', price: 55, description: 'Professional cloud security service.' },
                { id: 'cs-pa-bus', name: 'Business', price: 80, description: 'Business cloud security service.' },
                { id: 'cs-pa-ent', name: 'Enterprise', price: 110, description: 'Enterprise cloud security service.' },
              ]}
            },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/', imageUrl: 'https://picsum.photos/seed/netskope-logo/100/40', imageHint: 'security cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-netskope-quote', name: 'Custom Quote', description: 'Contact for tailored SSE platform pricing.' }] }
            },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', imageUrl: 'https://picsum.photos/seed/cisco-logo/100/40', imageHint: 'dns security',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-cisco-dns', name: 'DNS Security Essentials', price: 2.70, description: 'DNS security essentials.' },
                { id: 'cs-cisco-sig', name: 'SIG Essentials', price: 5.40, description: 'SIG essentials.' },
              ]}
            },
            { id: 'cloudsec-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/', imageUrl: 'https://picsum.photos/seed/forcepoint-logo/100/40', imageHint: 'data-first sase',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-forcepoint-quote', name: 'Custom Quote', description: 'Contact for dynamic user and data protection pricing.' }] }
            },
            { id: 'cloudsec-iboss', name: 'iboss', url: 'https://www.iboss.com/', imageUrl: 'https://picsum.photos/seed/iboss-logo/100/40', imageHint: 'zero trust sase',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-iboss-quote', name: 'Custom Quote', description: 'Contact for tailored SSE pricing.' }] }
            },
            { id: 'cloudsec-fortinet-sse', name: 'Fortinet SSE', url: 'https://www.fortinet.com/products/sase', imageUrl: 'https://picsum.photos/seed/fortinet-logo/100/40', imageHint: 'converged security',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-fortinet-quote', name: 'Custom Quote', description: 'Contact for unified agent pricing.' }] }
            },
            { id: 'cloudsec-skyhigh-sse', name: 'Skyhigh Security', url: 'https://www.skyhighsecurity.com/', imageUrl: 'https://picsum.photos/seed/skyhigh-logo/100/40', imageHint: 'cloud access security',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-skyhigh-quote', name: 'Custom Quote', description: 'Contact for SSE portfolio pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Contact Center",
        categoryIcon: "Headset",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', imageUrl: 'https://picsum.photos/seed/nice-logo/100/40', imageHint: 'customer service',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-nice-essentials', name: 'Essentials', price: 90, description: 'Essentials contact center solution.' },
                { id: 'cc-nice-advanced', name: 'Advanced', price: 110, description: 'Advanced contact center solution.' },
                { id: 'cc-nice-complete', name: 'Complete', price: 130, description: 'Complete contact center solution.' },
              ]}
            },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', imageUrl: 'https://picsum.photos/seed/genesys-logo/100/40', imageHint: 'call center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-genesys-1', name: 'Cloud CX 1', price: 75, description: 'Cloud CX 1 contact center solution.' },
                { id: 'cc-genesys-2', name: 'Cloud CX 2', price: 110, description: 'Cloud CX 2 contact center solution.' },
                { id: 'cc-genesys-3', name: 'Cloud CX 3', price: 140, description: 'Cloud CX 3 contact center solution.' },
              ]}
            },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', imageUrl: 'https://picsum.photos/seed/talkdesk-logo/100/40', imageHint: 'ai contact center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-talkdesk-essentials', name: 'CX Cloud Essentials', price: 75, description: 'CX Cloud Essentials contact center solution.' },
                { id: 'cc-talkdesk-elevate', name: 'CX Cloud Elevate', price: 95, description: 'CX Cloud Elevate contact center solution.' },
                { id: 'cc-talkdesk-elite', name: 'CX Cloud Elite', price: 125, description: 'CX Cloud Elite contact center solution.' },
              ]}
            },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', imageUrl: 'https://picsum.photos/seed/five9-logo/100/40', imageHint: 'cloud contact center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-five9-core', name: 'Core', price: 149, description: 'Core contact center solution.' },
                { id: 'cc-five9-premium', name: 'Premium', price: 169, description: 'Premium contact center solution.' },
                { id: 'cc-five9-optimum', name: 'Optimum', price: 199, description: 'Optimum contact center solution.' },
              ]}
            },
            { id: 'cc-aws', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', imageUrl: 'https://picsum.photos/seed/aws-logo/100/40', imageHint: 'omnichannel cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-aws-quote', name: 'Pay-per-use', description: 'Contact for usage-based pricing details.' }] }
            },
            { id: 'cc-8x8', name: '8x8 Contact Center', url: 'https://www.8x8.com/products/contact-center', imageUrl: 'https://picsum.photos/seed/8x8-logo/100/40', imageHint: 'business communications',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-8x8-x6', name: 'X6', price: 85, description: 'X6 contact center solution.' },
                { id: 'cc-8x8-x7', name: 'X7', price: 110, description: 'X7 contact center solution.' },
                { id: 'cc-8x8-x8', name: 'X8', price: 140, description: 'X8 contact center solution.' },
              ]}
            },
            { id: 'cc-ringcentral', name: 'RingCentral Contact Center', url: 'https://www.ringcentral.com/contact-center/overview.html', imageUrl: 'https://picsum.photos/seed/ringcentral-logo/100/40', imageHint: 'ai-first center',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-ringcentral-quote', name: 'Custom Packages', description: 'Contact for a custom quote.' }] }
            },
            { id: 'cc-dialpad', name: 'Dialpad Contact Center', url: 'https://www.dialpad.com/contact-center/', imageUrl: 'https://picsum.photos/seed/dialpad-logo/100/40', imageHint: 'ai powered',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-dialpad-pro', name: 'Pro', price: 80, description: 'Pro contact center solution.' },
                { id: 'cc-dialpad-ent', name: 'Enterprise', price: 150, description: 'Enterprise contact center solution.' },
              ]}
            },
            { id: 'cc-zoom', name: 'Zoom', url: 'https://zoom.us/contact-center', imageUrl: 'https://picsum.photos/seed/zoom-logo/100/40', imageHint: 'video contact center',
              pricing: { model: 'per-user', tiers: [
                  { id: 'cc-zoom-standard', name: 'Contact Center', price: 69, description: 'Contact Center license with voice and video.' },
              ]}
            },
        ]
    },
    {
        categoryName: "CPE",
        categoryIcon: "Router",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/products/routers/index.html', imageUrl: 'https://picsum.photos/seed/cisco-logo/100/40', imageHint: 'network switch',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cisco-quote', name: 'Hardware Quote', description: 'Contact for pricing on specific router/switch models.' }] }
            },
            { id: 'cpe-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/products.html', imageUrl: 'https://picsum.photos/seed/juniper-logo/100/40', imageHint: 'enterprise router',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-juniper-quote', name: 'Hardware Quote', description: 'Contact for pricing on specific router/switch models.' }] }
            },
            { id: 'cpe-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/next-generation-firewall', imageUrl: 'https://picsum.photos/seed/fortinet-logo/100/40', imageHint: 'fortigate firewall',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-fortinet-quote', name: 'FortiGate Hardware', description: 'Contact for firewall appliance pricing.' }] }
            },
            { id: 'cpe-adtran', name: 'Adtran', url: 'https://www.adtran.com/en/products-and-services', imageUrl: 'https://picsum.photos/seed/adtran-logo/100/40', imageHint: 'network solutions',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-adtran-quote', name: 'Hardware Quote', description: 'Contact for pricing on routers, switches, and ONTs.' }] }
            },
            { id: 'cpe-aruba', name: 'Aruba (HPE)', url: 'https://www.arubanetworks.com/products/switches/', imageUrl: 'https://picsum.photos/seed/aruba-logo/100/40', imageHint: 'aruba switches',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-aruba-quote', name: 'Hardware Quote', description: 'Contact for pricing on access points and switches.' }] }
            },
            { id: 'cpe-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', imageUrl: 'https://picsum.photos/seed/versa-logo/100/40', imageHint: 'sase networking',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-versa-quote', name: 'Versa CSG', description: 'Contact for pricing on Secure SD-WAN gateways.' }] }
            },
            { id: 'cpe-cradlepoint', name: 'Cradlepoint', url: 'https://cradlepoint.com/', imageUrl: 'https://picsum.photos/seed/cradlepoint-logo/100/40', imageHint: 'wireless edge',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cradlepoint-quote', name: 'Wireless WAN Edge', description: 'Contact for pricing on 5G/LTE edge routers.' }] }
            },
        ]
    },
    {
        categoryName: "CRM",
        categoryIcon: "Users2",
        providers: [
            {
                id: 'crm-salesforce',
                name: 'Salesforce',
                url: 'https://www.salesforce.com/',
                imageUrl: 'https://picsum.photos/seed/salesforce-logo/100/40',
                imageHint: 'cloud crm',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-sf-essentials', name: 'Sales Essentials', price: 25, description: 'Sales Essentials CRM.' },
                    { id: 'crm-sf-professional', name: 'Professional', price: 75, description: 'Professional CRM.' },
                    { id: 'crm-sf-enterprise', name: 'Enterprise', price: 150, description: 'Enterprise CRM.' },
                ]}
            },
            {
                id: 'crm-hubspot',
                name: 'HubSpot',
                url: 'https://www.hubspot.com/',
                imageUrl: 'https://picsum.photos/seed/hubspot-logo/100/40',
                imageHint: 'marketing crm',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-hubspot-starter', name: 'Starter', price: 45, description: 'Starter CRM.' },
                    { id: 'crm-hubspot-pro', name: 'Professional', price: 800, description: 'for 5 users' },
                ]}
            },
            {
                id: 'crm-zoho',
                name: 'Zoho CRM',
                url: 'https://www.zoho.com/crm/',
                imageUrl: 'https://picsum.photos/seed/zoho-logo/100/40',
                imageHint: 'business apps',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-zoho-standard', name: 'Standard', price: 14, description: 'Standard CRM.' },
                    { id: 'crm-zoho-pro', name: 'Professional', price: 23, description: 'Professional CRM.' },
                    { id: 'crm-zoho-enterprise', name: 'Enterprise', price: 40, description: 'Enterprise CRM.' },
                ]}
            },
            {
                id: 'crm-msdynamics',
                name: 'Microsoft Dynamics 365',
                url: 'https://dynamics.microsoft.com/en-us/',
                imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40',
                imageHint: 'business crm',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-ms-sales-pro', name: 'Sales Professional', price: 65, description: 'Sales Professional CRM.' },
                    { id: 'crm-ms-sales-ent', name: 'Sales Enterprise', price: 95, description: 'Sales Enterprise CRM.' },
                ]}
            },
            {
                id: 'crm-freshworks',
                name: 'Freshworks',
                url: 'https://www.freshworks.com/crm/',
                imageUrl: 'https://picsum.photos/seed/freshworks-logo/100/40',
                imageHint: 'customer relationship',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-fresh-growth', name: 'Growth', price: 29, description: 'Growth CRM.' },
                    { id: 'crm-fresh-pro', name: 'Pro', price: 69, description: 'Pro CRM.' },
                    { id: 'crm-fresh-ent', name: 'Enterprise', price: 125, description: 'Enterprise CRM.' },
                ]}
            },
            {
                id: 'crm-oracle-netsuite',
                name: 'Oracle NetSuite CRM',
                url: 'https://www.netsuite.com/portal/products/crm.shtml',
                imageUrl: 'https://picsum.photos/seed/oracle-logo/100/40',
                imageHint: 'integrated crm',
                pricing: { model: 'quote-based', tiers: [{ id: 'crm-netsuite-quote', name: 'NetSuite CRM', description: 'Contact for custom pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Data Analytics",
        categoryIcon: "BarChart",
        providers: [
            { id: 'da-tableau', name: 'Tableau (Salesforce)', url: 'https://www.tableau.com/', imageUrl: 'https://picsum.photos/seed/tableau-logo/100/40', imageHint: 'data visualization',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-tableau-creator', name: 'Creator', price: 70, description: 'Creator license.' },
                { id: 'da-tableau-explorer', name: 'Explorer', price: 35, description: 'Explorer license.' },
                { id: 'da-tableau-viewer', name: 'Viewer', price: 12, description: 'Viewer license.' },
              ]}
            },
            { id: 'da-powerbi', name: 'Microsoft Power BI', url: 'https://powerbi.microsoft.com/en-us/', imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40', imageHint: 'business analytics',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-pbi-pro', name: 'Pro', price: 10, description: 'Pro license.' },
                { id: 'da-pbi-ppu', name: 'Premium Per User', price: 20, description: 'Premium per user license.' },
              ]}
            },
            { id: 'da-qlik', name: 'Qlik', url: 'https://www.qlik.com/us/', imageUrl: 'https://picsum.photos/seed/qlik-logo/100/40', imageHint: 'active intelligence',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-qlik-bus', name: 'Business', price: 30, description: 'Business license.' },
                { id: 'da-qlik-ent', name: 'Enterprise SaaS', price: 70, description: 'Enterprise SaaS license.' },
              ]}
            },
            { id: 'da-looker', name: 'Looker (Google)', url: 'https://cloud.google.com/looker', imageUrl: 'https://picsum.photos/seed/google-logo/100/40', imageHint: 'bi platform',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-looker-quote', name: 'Custom Platform', description: 'Contact for instance and user-based pricing.' }] }
            },
            { id: 'da-domo', name: 'Domo', url: 'https://www.domo.com/', imageUrl: 'https://picsum.photos/seed/domo-logo/100/40', imageHint: 'business cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-domo-quote', name: 'Enterprise Platform', description: 'Contact for consumption-based pricing.' }] }
            },
            { id: 'da-thoughtspot', name: 'ThoughtSpot', url: 'https://www.thoughtspot.com/', imageUrl: 'https://picsum.photos/seed/thoughtspot-logo/100/40', imageHint: 'ai analytics',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-thoughtspot-quote', name: 'AI-Powered Analytics', description: 'Contact for usage-based pricing.' }] }
            },
            { id: 'da-microstrategy', name: 'MicroStrategy', url: 'https://www.microstrategy.com/en', imageUrl: 'https://picsum.photos/seed/microstrategy-logo/100/40', imageHint: 'enterprise bi',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-microstrategy-quote', name: 'Enterprise Analytics', description: 'Contact for pricing.' }] }
            },
            { id: 'da-alteryx', name: 'Alteryx', url: 'https://www.alteryx.com/', imageUrl: 'https://picsum.photos/seed/alteryx-logo/100/40', imageHint: 'analytics automation',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-alteryx-designer', name: 'Designer', price: 5195, description: 'Per user, per year.' },
                { id: 'da-alteryx-server', name: 'Server', price: 0, description: 'Contact for pricing.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Data Center Services",
        categoryIcon: "Server",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', imageUrl: 'https://picsum.photos/seed/equinix-logo/100/40', imageHint: 'server racks',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-equinix-quote', name: 'Custom Quote', description: 'Contact for pricing on rack space, power, and connectivity.' }] }
            },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', imageUrl: 'https://picsum.photos/seed/digitalrealty-logo/100/40', imageHint: 'data center',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-digital-realty-quote', name: 'Custom Quote', description: 'Contact for pricing on colocation and interconnection services.' }] }
            },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', imageUrl: 'https://picsum.photos/seed/cyxtera-logo/100/40', imageHint: 'colocation server',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyxtera-quote', name: 'Colocation Quote', description: 'Contact for custom colocation solutions.' }] }
            },
            { id: 'dc-coresite', name: 'CoreSite', url: 'https://www.coresite.com/', imageUrl: 'https://picsum.photos/seed/coresite-logo/100/40', imageHint: 'hybrid it',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-coresite-quote', name: 'Custom Quote', description: 'Contact for data center and cloud connectivity pricing.' }] }
            },
            { id: 'dc-qts', name: 'QTS', url: 'https://www.qtsdatacenters.com/', imageUrl: 'https://picsum.photos/seed/qts-logo/100/40', imageHint: 'mega data center',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-qts-quote', name: 'Hybrid Colocation', description: 'Contact for scalable data center solutions.' }] }
            },
            { id: 'dc-cyrusone', name: 'CyrusOne', url: 'https://cyrusone.com/', imageUrl: 'https://picsum.photos/seed/cyrusone-logo/100/40', imageHint: 'enterprise colocation',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyrusone-quote', name: 'Enterprise Quote', description: 'Contact for enterprise data center services.' }] }
            },
            { id: 'dc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', imageUrl: 'https://picsum.photos/seed/flexential-logo/100/40', imageHint: 'interconnection data',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-flexential-quote', name: 'Custom Quote', description: 'Contact for pricing on colocation and hybrid IT.' }] }
            },
            { id: 'dc-tierpoint', name: 'TierPoint', url: 'https://www.tierpoint.com/', imageUrl: 'https://picsum.photos/seed/tierpoint-logo/100/40', imageHint: 'data center solutions',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-tierpoint-quote', name: 'Custom Quote', description: 'Contact for hybrid IT and data center services.' }] }
            },
        ]
    },
    {
        categoryName: "Dedicated Internet Access",
        categoryIcon: "Signal",
        providers: [
            { 
                id: 'dia-att', 
                name: 'AT&T', 
                url: 'https://www.business.att.com/products/att-dedicated-internet.html', 
                imageUrl: 'https://picsum.photos/seed/att-logo/100/40', 
                imageHint: 'internet connection',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-att-100m', name: '100 Mbps', price: 600, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-att-200m', name: '200 Mbps', price: 800, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-att-500m', name: '500 Mbps', price: 1200, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-att-1g', name: '1 Gbps', price: 2000, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-att-2g', name: '2 Gbps', price: 3500, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-att-10g', name: '10 Gbps', price: 8000, description: '10 Gbps dedicated internet access.' },
                ]}
            },
            { 
                id: 'dia-verizon', 
                name: 'Verizon', 
                url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', 
                imageUrl: 'https://picsum.photos/seed/verizon-logo/100/40', 
                imageHint: 'fiber optic',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-verizon-100m', name: '100 Mbps', price: 650, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-verizon-200m', name: '200 Mbps', price: 850, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-verizon-500m', name: '500 Mbps', price: 1300, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-verizon-1g', name: '1 Gbps', price: 2100, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-verizon-2g', name: '2 Gbps', price: 3800, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-verizon-10g', name: '10 Gbps', price: 8500, description: '10 Gbps dedicated internet access.' },
                ]}
            },
            { 
                id: 'dia-lumen', 
                name: 'Lumen', 
                url: 'https://www.lumen.com/en-us/internet/dedicated-internet-access.html', 
                imageUrl: 'https://picsum.photos/seed/lumen-logo/100/40', 
                imageHint: 'network fiber',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-lumen-100m', name: '100 Mbps', price: 580, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-lumen-200m', name: '200 Mbps', price: 780, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-lumen-500m', name: '500 Mbps', price: 1150, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-lumen-1g', name: '1 Gbps', price: 1900, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-lumen-2g', name: '2 Gbps', price: 3400, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-lumen-10g', name: '10 Gbps', price: 7800, description: '10 Gbps dedicated internet access.' },
                ]}
            },
            { 
                id: 'dia-comcast', 
                name: 'Comcast Business', 
                url: 'https://business.comcast.com/learn/internet/dedicated-internet', 
                imageUrl: 'https://picsum.photos/seed/comcast-logo/100/40', 
                imageHint: 'business internet',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-comcast-100m', name: '100 Mbps', price: 620, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-comcast-200m', name: '200 Mbps', price: 820, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-comcast-500m', name: '500 Mbps', price: 1250, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-comcast-1g', name: '1 Gbps', price: 2050, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-comcast-2g', name: '2 Gbps', price: 3600, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-comcast-10g', name: '10 Gbps', price: 8200, description: '10 Gbps dedicated internet access.' },
                ]}
            },
            { 
                id: 'dia-spectrum', 
                name: 'Spectrum Enterprise', 
                url: 'https://enterprise.spectrum.com/services/internet/fiber-internet-access.html', 
                imageUrl: 'https://picsum.photos/seed/spectrum-logo/100/40', 
                imageHint: 'enterprise fiber',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-spectrum-100m', name: '100 Mbps', price: 630, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-spectrum-200m', name: '200 Mbps', price: 830, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-spectrum-500m', name: '500 Mbps', price: 1275, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-spectrum-1g', name: '1 Gbps', price: 2075, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-spectrum-2g', name: '2 Gbps', price: 3650, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-spectrum-10g', name: '10 Gbps', price: 8300, description: '10 Gbps dedicated internet access.' },
                ]}
            },
             { 
                id: 'dia-cox', 
                name: 'Cox Business', 
                url: 'https://www.cox.com/business/internet/dedicated-internet.html', 
                imageUrl: 'https://picsum.photos/seed/cox-logo/100/40', 
                imageHint: 'business connection',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-cox-100m', name: '100 Mbps', price: 610, description: '100 Mbps dedicated internet access.' },
                    { id: 'dia-cox-200m', name: '200 Mbps', price: 810, description: '200 Mbps dedicated internet access.' },
                    { id: 'dia-cox-500m', name: '500 Mbps', price: 1225, description: '500 Mbps dedicated internet access.' },
                    { id: 'dia-cox-1g', name: '1 Gbps', price: 2025, description: '1 Gbps dedicated internet access.' },
                    { id: 'dia-cox-2g', name: '2 Gbps', price: 3550, description: '2 Gbps dedicated internet access.' },
                    { id: 'dia-cox-10g', name: '10 Gbps', price: 8100, description: '10 Gbps dedicated internet access.' },
                ]}
            },
        ]
    },
    {
        categoryName: "ERP",
        categoryIcon: "Building",
        providers: [
            {
                id: 'erp-netsuite',
                name: 'Oracle NetSuite',
                url: 'https://www.netsuite.com/portal/home.shtml',
                imageUrl: 'https://picsum.photos/seed/netsuite-logo/100/40',
                imageHint: 'cloud erp',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-netsuite-quote', name: 'NetSuite ERP', description: 'Contact for custom pricing.' }] }
            },
            {
                id: 'erp-sap-s4hana',
                name: 'SAP S/4HANA Cloud',
                url: 'https://www.sap.com/products/erp/s4hana.html',
                imageUrl: 'https://picsum.photos/seed/sap-logo/100/40',
                imageHint: 'enterprise erp',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-sap-quote', name: 'S/4HANA Cloud', description: 'Contact for custom pricing.' }] }
            },
            {
                id: 'erp-ms-business-central',
                name: 'Microsoft Dynamics 365 Business Central',
                url: 'https://dynamics.microsoft.com/en-us/business-central/overview/',
                imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40',
                imageHint: 'business central erp',
                pricing: { model: 'per-user', tiers: [
                    { id: 'erp-ms-essentials', name: 'Essentials', price: 70, description: 'Essentials ERP.' },
                    { id: 'erp-ms-premium', name: 'Premium', price: 100, description: 'Premium ERP.' },
                ]}
            },
            {
                id: 'erp-infor',
                name: 'Infor CloudSuite',
                url: 'https://www.infor.com/',
                imageUrl: 'https://picsum.photos/seed/infor-logo/100/40',
                imageHint: 'industry erp',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-infor-quote', name: 'Infor CloudSuite', description: 'Contact for industry-specific pricing.' }] }
            },
            {
                id: 'erp-acumatica',
                name: 'Acumatica',
                url: 'https://www.acumatica.com/',
                imageUrl: 'https://picsum.photos/seed/acumatica-logo/100/40',
                imageHint: 'cloud erp solution',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-acumatica-quote', name: 'Acumatica Cloud ERP', description: 'Contact for consumption-based pricing.' }] }
            },
            {
                id: 'erp-epicor',
                name: 'Epicor',
                url: 'https://www.epicor.com/en-us/',
                imageUrl: 'https://picsum.photos/seed/epicor-logo/100/40',
                imageHint: 'manufacturing erp',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-epicor-quote', name: 'Kinetic ERP', description: 'Contact for custom pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        categoryIcon: "ShieldCheck",
        providers: [
            { 
                id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', imageUrl: 'https://picsum.photos/seed/paloalto-logo/100/40', imageHint: 'cyber defense',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-pa-50u', name: '50 Users', price: 2000, description: 'XDR for 50 users.' },
                        { id: 'xdr-pa-100u', name: '100 Users', price: 4000, description: 'XDR for 100 users.' },
                        { id: 'xdr-pa-500u', name: '500 Users', price: 18000, description: 'XDR for 500 users.' },
                        { id: 'xdr-pa-1000u', name: '1000 Users', price: 35000, description: 'XDR for 1000 users.' },
                        { id: 'xdr-pa-5000u', name: '5000 Users', price: 150000, description: 'XDR for 5000 users.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-pa-1g', name: '1GB Data', price: 150, description: 'XDR for 1GB of data.' },
                        { id: 'xdr-pa-50g', name: '50GB Data', price: 6000, description: 'XDR for 50GB of data.' },
                        { id: 'xdr-pa-100g', name: '100GB Data', price: 11000, description: 'XDR for 100GB of data.' },
                        { id: 'xdr-pa-1t', name: '1TB Data', price: 100000, description: 'XDR for 1TB of data.' },
                        { id: 'xdr-pa-2t', name: '2TB Data', price: 190000, description: 'XDR for 2TB of data.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', imageUrl: 'https://picsum.photos/seed/crowdstrike-logo/100/40', imageHint: 'security platform',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-cs-50u', name: '50 Users', price: 2250, description: 'XDR for 50 users.' },
                        { id: 'xdr-cs-100u', name: '100 Users', price: 4500, description: 'XDR for 100 users.' },
                        { id: 'xdr-cs-500u', name: '500 Users', price: 20250, description: 'XDR for 500 users.' },
                        { id: 'xdr-cs-1000u', name: '1000 Users', price: 39000, description: 'XDR for 1000 users.' },
                        { id: 'xdr-cs-5000u', name: '5000 Users', price: 175000, description: 'XDR for 5000 users.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-cs-1g', name: '1GB Data', price: 160, description: 'XDR for 1GB of data.' },
                        { id: 'xdr-cs-50g', name: '50GB Data', price: 6500, description: 'XDR for 50GB of data.' },
                        { id: 'xdr-cs-100g', name: '100GB Data', price: 12000, description: 'XDR for 100GB of data.' },
                        { id: 'xdr-cs-1t', name: '1TB Data', price: 110000, description: 'XDR for 1TB of data.' },
                        { id: 'xdr-cs-2t', name: '2TB Data', price: 210000, description: 'XDR for 2TB of data.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/', imageUrl: 'https://picsum.photos/seed/sentinelone-logo/100/40', imageHint: 'ai security',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-sentinelone-quote', name: 'Singularity Platform', description: 'Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-cybereason', name: 'Cybereason', url: 'https://www.cybereason.com/', imageUrl: 'https://picsum.photos/seed/cybereason-logo/100/40', imageHint: 'malicious operations',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-cybereason-quote', name: 'Defense Platform', description: 'Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-microsoft', name: 'Microsoft 365 Defender', url: 'https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-365-defender', imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40', imageHint: 'integrated threat protection',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-ms-e5', name: 'Microsoft 365 E5', price: 57, description: 'Microsoft 365 E5 license.' },
                    { id: 'xdr-ms-e5sec', name: 'E5 Security Add-on', price: 12, description: 'E5 security add-on license.' },
                ]}
            },
            { 
                id: 'xdr-trellix', name: 'Trellix', url: 'https://www.trellix.com/en-us/platform/xdr.html', imageUrl: 'https://picsum.photos/seed/trellix-logo/100/40', imageHint: 'living security',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-trellix-quote', name: 'XDR Platform', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'xdr-fortinet', name: 'Fortinet FortiXDR', url: 'https://www.fortinet.com/products/endpoint-security/fortixdr', imageUrl: 'https://picsum.photos/seed/fortinet-logo/100/40', imageHint: 'ai-powered xdr',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-fortinet-quote', name: 'FortiXDR', description: 'Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-sophos', name: 'Sophos Intercept X', url: 'https://www.sophos.com/en-us/products/endpoint-antivirus', imageUrl: 'https://picsum.photos/seed/sophos-logo/100/40', imageHint: 'endpoint protection',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-sophos-adv', name: 'Intercept X Advanced', price: 28, description: 'Advanced endpoint protection.' },
                    { id: 'xdr-sophos-xdr', name: 'Intercept X with XDR', price: 45, description: 'Endpoint protection with XDR.' },
                ]}
            },
        ]
    },
    {
        categoryName: "Firewall",
        categoryIcon: "Flame",
        providers: [
            { id: 'fw-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/network-security/next-generation-firewall', imageUrl: 'https://picsum.photos/seed/paloalto-logo/100/40', imageHint: 'network firewall',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-paloalto-quote', name: 'PA-Series', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/next-generation-firewall', imageUrl: 'https://picsum.photos/seed/fortinet-logo/100/40', imageHint: 'fortigate firewall',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-fortinet-quote', name: 'FortiGate', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/products/security/firewalls/index.html', imageUrl: 'https://picsum.photos/seed/cisco-logo/100/40', imageHint: 'secure firewall',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-cisco-quote', name: 'Secure Firewall', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/products/security/srx-series.html', imageUrl: 'https://picsum.photos/seed/juniper-logo/100/40', imageHint: 'srx firewall',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-juniper-quote', name: 'SRX Series', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-checkpoint', name: 'Check Point', url: 'https://www.checkpoint.com/quantum/next-generation-firewall/', imageUrl: 'https://picsum.photos/seed/checkpoint-logo/100/40', imageHint: 'security gateway',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-checkpoint-quote', name: 'Quantum NGFW', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-watchguard', name: 'WatchGuard', url: 'https://www.watchguard.com/wgrd-products/firewall-appliances', imageUrl: 'https://picsum.photos/seed/watchguard-logo/100/40', imageHint: 'utm appliance',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-watchguard-quote', name: 'Firebox', description: 'Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-sonicwall', name: 'SonicWall', url: 'https://www.sonicwall.com/products/firewalls/', imageUrl: 'https://picsum.photos/seed/sonicwall-logo/100/40', imageHint: 'network security appliance',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-sonicwall-quote', name: 'TZ/NSa/NSp Series', description: 'Contact for hardware and subscription pricing.' }] }
            },
        ]
    },
    {
        categoryName: "IT Outsourcing",
        categoryIcon: "Globe",
        providers: [
            { id: 'ito-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', imageUrl: 'https://picsum.photos/seed/bennett-thrasher-logo/100/40', imageHint: 'advisory firm',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-bt-quote', name: 'Technology Services', description: 'Contact for IT outsourcing and advisory services.' }] }
            },
            { id: 'ito-ibm', name: 'IBM', url: 'https://www.ibm.com/services/it-outsourcing', imageUrl: 'https://picsum.photos/seed/ibm-logo/100/40', imageHint: 'global business',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-ibm-quote', name: 'Custom Solution', description: 'Contact for a managed services quote.' }] }
            },
            { id: 'ito-accenture', name: 'Accenture', url: 'https://www.accenture.com/us-en/services/technology/it-outsourcing', imageUrl: 'https://picsum.photos/seed/accenture-logo/100/40', imageHint: 'business consulting',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-accenture-quote', name: 'Custom Solution', description: 'Contact for a managed services quote.' }] }
            },
            { id: 'ito-dxc', name: 'DXC Technology', url: 'https://dxc.com/us/en/services/applications/application-services', imageUrl: 'https://picsum.photos/seed/dxc-logo/100/40', imageHint: 'it services',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-dxc-quote', name: 'Application Services', description: 'Contact for a custom quote.' }] }
            },
            { id: 'ito-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/', imageUrl: 'https://picsum.photos/seed/rackspace-logo/100/40', imageHint: 'managed cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-rackspace-quote', name: 'Managed Services', description: 'Contact for a custom quote.' }] }
            },
            { id: 'ito-insight', name: 'Insight', url: 'https://www.insight.com/en_US/what-we-do/managed-services.html', imageUrl: 'https://picsum.photos/seed/insight-logo/100/40', imageHint: 'digital innovation',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-insight-quote', name: 'Managed Services', description: 'Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "IT Support",
        categoryIcon: "Wrench",
        providers: [
            { id: 'its-geeksquad', name: 'Geek Squad Business', url: 'https://www.bestbuy.com/site/business/geek-squad/pcmcat1523308293354.c', imageUrl: 'https://picsum.photos/seed/bestbuy-logo/100/40', imageHint: 'tech support',
              pricing: { model: 'per-user', tiers: [
                  { id: 'its-gs-basic', name: 'Basic Support', price: 50, description: 'Basic IT support.' },
                  { id: 'its-gs-advanced', name: 'Advanced Support', price: 75, description: 'Advanced IT support.' },
                  { id: 'its-gs-premium', name: 'Premium 24/7 Support', price: 100, description: 'Premium 24/7 IT support.' },
              ]}
            },
            { id: 'its-compucom', name: 'CompuCom', url: 'https://www.compucom.com/', imageUrl: 'https://picsum.photos/seed/compucom-logo/100/40', imageHint: 'managed it',
              pricing: { model: 'per-device', tiers: [
                  { id: 'its-compucom-desktop', name: 'Per Desktop', price: 70, description: 'Per-desktop IT support.' },
                  { id: 'its-compucom-server', name: 'Per Server', price: 200, description: 'Per-server IT support.' },
              ]}
            },
            { id: 'its-cdw', name: 'CDW', url: 'https://www.cdw.com/content/cdw/en/services.html', imageUrl: 'https://picsum.photos/seed/cdw-logo/100/40', imageHint: 'it solutions',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-cdw-quote', name: 'Managed Services', description: 'Contact for custom IT support packages.' }] }
            },
            { id: 'its-insight', name: 'Insight', url: 'https://www.insight.com/en_US/what-we-do/managed-services.html', imageUrl: 'https://picsum.photos/seed/insight-logo/100/40', imageHint: 'intelligent technology',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-insight-quote', name: 'Managed Workplace', description: 'Contact for end-user support and device management pricing.' }] }
            },
            { id: 'its-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/services/managed-it-services', imageUrl: 'https://picsum.photos/seed/rackspace-logo/100/40', imageHint: 'fanatical experience',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-rackspace-quote', name: 'Managed Services', description: 'Contact for custom support packages.' }] }
            },
            { id: 'its-connectwise', name: 'ConnectWise', url: 'https://www.connectwise.com/', imageUrl: 'https://picsum.photos/seed/connectwise-logo/100/40', imageHint: 'msp software',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-connectwise-quote', name: 'IT Nation', description: 'Connect with MSPs for support services.' }] }
            },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        categoryIcon: "ShieldAlert",
        providers: [
            { 
                id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', imageUrl: 'https://picsum.photos/seed/crowdstrike-logo/100/40', imageHint: 'threat detection',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-cs-50u', name: '50 Users', price: 1250, description: 'MDR for 50 users.' },
                        { id: 'mdr-cs-100u', name: '100 Users', price: 2400, description: 'MDR for 100 users.' },
                        { id: 'mdr-cs-500u', name: '500 Users', price: 11500, description: 'MDR for 500 users.' },
                        { id: 'mdr-cs-1000u', name: '1000 Users', price: 22000, description: 'MDR for 1000 users.' },
                        { id: 'mdr-cs-5000u', name: '5000 Users', price: 100000, description: 'MDR for 5000 users.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-cs-1g', name: '1GB Data', price: 100, description: 'MDR for 1GB of data.' },
                        { id: 'mdr-cs-50g', name: '50GB Data', price: 4500, description: 'MDR for 50GB of data.' },
                        { id: 'mdr-cs-100g', name: '100GB Data', price: 8000, description: 'MDR for 100GB of data.' },
                        { id: 'mdr-cs-1t', name: '1TB Data', price: 75000, description: 'MDR for 1TB of data.' },
                        { id: 'mdr-cs-2t', name: '2TB Data', price: 140000, description: 'MDR for 2TB of data.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', imageUrl: 'https://picsum.photos/seed/redcanary-logo/100/40', imageHint: 'security monitoring',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-rc-50u', name: '50 Users', price: 1500, description: 'MDR for 50 users.' },
                        { id: 'mdr-rc-100u', name: '100 Users', price: 2900, description: 'MDR for 100 users.' },
                        { id: 'mdr-rc-500u', name: '500 Users', price: 14000, description: 'MDR for 500 users.' },
                        { id: 'mdr-rc-1000u', name: '1000 Users', price: 27000, description: 'MDR for 1000 users.' },
                        { id: 'mdr-rc-5000u', name: '5000 Users', price: 125000, description: 'MDR for 5000 users.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-rc-1g', name: '1GB Data', price: 120, description: 'MDR for 1GB of data.' },
                        { id: 'mdr-rc-50g', name: '50GB Data', price: 5500, description: 'MDR for 50GB of data.' },
                        { id: 'mdr-rc-100g', name: '100GB Data', price: 10000, description: 'MDR for 100GB of data.' },
                        { id: 'mdr-rc-1t', name: '1TB Data', price: 95000, description: 'MDR for 1TB of data.' },
                        { id: 'mdr-rc-2t', name: '2TB Data', price: 180000, description: 'MDR for 2TB of data.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-arcticwolf', name: 'Arctic Wolf', url: 'https://arcticwolf.com/', imageUrl: 'https://picsum.photos/seed/arcticwolf-logo/100/40', imageHint: 'security operations',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-arcticwolf-quote', name: 'Custom Quote', description: 'Contact for tailored MDR pricing.' }] }
            },
            { 
                id: 'mdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/en-us/products/managed-detection-and-response', imageUrl: 'https://picsum.photos/seed/sophos-logo/100/40', imageHint: '24/7 cybersecurity',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-sophos-bus', name: 'Business', price: 40, description: 'Business MDR service.' },
                    { id: 'mdr-sophos-ent', name: 'Enterprise', price: 65, description: 'Enterprise MDR service.' },
                ]}
            },
            { 
                id: 'mdr-rapid7', name: 'Rapid7', url: 'https://www.rapid7.com/services/managed-detection-and-response/', imageUrl: 'https://picsum.photos/seed/rapid7-logo/100/40', imageHint: 'insight platform',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-rapid7-quote', name: 'Custom Quote', description: 'Contact for pricing based on endpoints.' }] }
            },
            { 
                id: 'mdr-secureworks', name: 'Secureworks', url: 'https://www.secureworks.com/products/taegis/managedxdr', imageUrl: 'https://picsum.photos/seed/secureworks-logo/100/40', imageHint: 'taegis xdr',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-secureworks-quote', name: 'Custom Quote', description: 'Contact for pricing on Taegis ManagedXDR.' }] }
            },
            { 
                id: 'mdr-huntress', name: 'Huntress', url: 'https://www.huntress.com/managed-security-platform', imageUrl: 'https://picsum.photos/seed/huntress-logo/100/40', imageHint: 'threat hunting',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-huntress-essentials', name: 'Essentials', price: 4, description: 'Essentials MDR service.' },
                    { id: 'mdr-huntress-advanced', name: 'Advanced', price: 6, description: 'Advanced MDR service.' },
                    { id: 'mdr-huntress-complete', name: 'Complete', price: 8, description: 'Complete MDR service.' },
                ]}
            },
            { 
                id: 'mdr-esentire', name: 'eSentire', url: 'https://www.esentire.com/what-we-do/managed-detection-and-response', imageUrl: 'https://picsum.photos/seed/esentire-logo/100/40', imageHint: 'atlas xdr',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-esentire-quote', name: 'Custom Quote', description: 'Contact for pricing on Atlas XDR platform.' }] }
            },
        ]
    },
    {
        categoryName: "Managed PBX",
        categoryIcon: "Phone",
        providers: [
            {
                id: 'mpbx-continuant',
                name: 'Continuant',
                url: 'https://www.continuant.com/',
                imageUrl: 'https://picsum.photos/seed/continuant-logo/100/40',
                imageHint: 'managed services',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-continuant-quote', name: 'Managed Voice Services', description: 'Contact for custom managed PBX and UC services.' }] }
            },
            {
                id: 'mpbx-weareaura',
                name: 'Aura',
                url: 'https://weareaura.com/',
                imageUrl: 'https://picsum.photos/seed/aura-logo/100/40',
                imageHint: 'collaboration services',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-aura-quote', name: 'Unified Communications', description: 'Contact for global managed UC services.' }] }
            },
            {
                id: 'mpbx-nextiva',
                name: 'Nextiva',
                url: 'https://www.nextiva.com/',
                imageUrl: 'https://picsum.photos/seed/nextiva-logo/100/40',
                imageHint: 'business communication',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-nextiva-essential', name: 'Managed Essential', price: 30, description: 'Fully managed essential PBX solution.' },
                    { id: 'mpbx-nextiva-pro', name: 'Managed Professional', price: 35, description: 'Fully managed professional PBX solution.' },
                    { id: 'mpbx-nextiva-enterprise', name: 'Managed Enterprise', price: 45, description: 'Fully managed enterprise PBX solution.' },
                ]}
            },
            {
                id: 'mpbx-ringcentral',
                name: 'RingCentral',
                url: 'https://www.ringcentral.com/',
                imageUrl: 'https://picsum.photos/seed/ringcentral-logo/100/40',
                imageHint: 'office phone',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-rc-core', name: 'Managed Core', price: 28, description: 'Managed Core PBX solution.' },
                    { id: 'mpbx-rc-advanced', name: 'Managed Advanced', price: 33, description: 'Managed Advanced PBX solution.' },
                    { id: 'mpbx-rc-ultra', name: 'Managed Ultra', price: 43, description: 'Managed Ultra PBX solution.' },
                ]}
            },
            {
                id: 'mpbx-ooma',
                name: 'Ooma Office',
                url: 'https://www.ooma.com/business/',
                imageUrl: 'https://picsum.photos/seed/ooma-logo/100/40',
                imageHint: 'business phone service',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-ooma-pro', name: 'Ooma Office Pro', price: 24.95, description: 'Professional managed PBX solution.' },
                    { id: 'mpbx-ooma-pro-plus', name: 'Ooma Office Pro Plus', price: 29.95, description: 'Pro Plus managed PBX solution.' },
                ]}
            },
            {
                id: 'mpbx-mitel',
                name: 'Mitel',
                url: 'https://www.mitel.com/products/business-phone-systems',
                imageUrl: 'https://picsum.photos/seed/mitel-logo/100/40',
                imageHint: 'collaboration software',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-mitel-quote', name: 'MiCloud Connect', description: 'Contact for a custom managed PBX quote.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Development",
        categoryIcon: "Smartphone",
        providers: [
            { id: 'mob-fueled', name: 'Fueled', url: 'https://fueled.com/', imageUrl: 'https://picsum.photos/seed/fueled-logo/100/40', imageHint: 'app development',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-fueled-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-utility', name: 'Utility', url: 'https://www.utility.com/', imageUrl: 'https://picsum.photos/seed/utility-logo/100/40', imageHint: 'mobile apps',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-utility-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-toptal', name: 'Toptal', url: 'https://www.toptal.com/', imageUrl: 'https://picsum.photos/seed/toptal-logo/100/40', imageHint: 'freelance talent',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-toptal-quote', name: 'Hire Freelancer', description: 'Contact for hourly/weekly rates for developers.' }] }
            },
            { id: 'mob-andela', name: 'Andela', url: 'https://andela.com/', imageUrl: 'https://picsum.photos/seed/andela-logo/100/40', imageHint: 'global talent',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-andela-quote', name: 'Hire Talent', description: 'Contact for long-term engineering team pricing.' }] }
            },
            { id: 'mob-bairesdev', name: 'BairesDev', url: 'https://www.bairesdev.com/', imageUrl: 'https://picsum.photos/seed/bairesdev-logo/100/40', imageHint: 'software outsourcing',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-bairesdev-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-intellectsoft', name: 'Intellectsoft', url: 'https://www.intellectsoft.net/', imageUrl: 'https://picsum.photos/seed/intellectsoft-logo/100/40', imageHint: 'mobile solutions',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-intellectsoft-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device",
        categoryIcon: "TabletSmartphone",
        providers: [
            { id: 'md-apple', name: 'Apple', url: 'https://www.apple.com/business/', imageUrl: 'https://picsum.photos/seed/apple-logo/100/40', imageHint: 'iphone business',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-apple-iphone-pro', name: 'iPhone 17 Pro', price: 1199, description: 'The latest professional iPhone model, featuring advanced camera systems and ProMotion display technology for unparalleled performance and visuals.' },
                { id: 'md-apple-iphone-pro-max', name: 'iPhone 17 Pro Max', price: 1299, description: 'The largest and most advanced iPhone, featuring a massive ProMotion display, the best battery life ever in an iPhone, and a cinematic camera system.' },
                { id: 'md-apple-iphone', name: 'iPhone 17', price: 899, description: 'The latest standard iPhone model, offering a perfect blend of power and efficiency with an advanced dual-camera system.' },
                { id: 'md-apple-ipad-pro', name: 'iPad Pro', price: 999, description: 'The ultimate iPad experience, with the powerful M4 chip, a stunning Liquid Retina XDR display, and pro-level cameras.' },
                { id: 'md-apple-ipad-air', name: 'iPad Air', price: 599, description: 'Thin, light, and powerful, the iPad Air features the M2 chip, a beautiful Liquid Retina display, and support for the Apple Pencil Pro.' },
              ]}
            },
            { id: 'md-samsung', name: 'Samsung', url: 'https://www.samsung.com/us/business/', imageUrl: 'https://picsum.photos/seed/samsung-logo/100/40', imageHint: 'galaxy phone',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-samsung-s25-ultra', name: 'Galaxy S25 Ultra', price: 1399, description: 'The pinnacle of mobile technology with a pro-grade camera, built-in S Pen, and a dynamic display for ultimate productivity.' },
                { id: 'md-samsung-s25', name: 'Galaxy S25', price: 999, description: 'The latest Galaxy S model, featuring a powerful processor, intelligent camera, and an all-day battery life.' },
                { id: 'md-samsung-fold', name: 'Galaxy Z Fold7', price: 1899, description: 'Unfold a massive screen for a tablet-like experience in a phone, perfect for multitasking and immersive viewing.' },
                { id: 'md-samsung-tab-s10', name: 'Galaxy Tab S10', price: 1099, description: 'A premium tablet with a stunning AMOLED display, powerful performance, and seamless ecosystem connectivity.' },
              ]}
            },
            { id: 'md-google', name: 'Google Pixel', url: 'https://pixel.google.com/', imageUrl: 'https://picsum.photos/seed/google-logo/100/40', imageHint: 'pixel phone',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-google-pixel10-pro', name: 'Pixel 10 Pro', price: 999, description: 'The smartest Pixel yet, with Google AI built-in, a pro-level camera system, and the powerful new Tensor G5 chip.' },
                { id: 'md-google-pixel10', name: 'Pixel 10', price: 699, description: 'Experience the best of Google in a phone, with an amazing camera, helpful AI features, and a sleek, modern design.' },
                { id: 'md-google-fold', name: 'Pixel Fold 2', price: 1799, description: 'A foldable phone that combines the utility of a Pixel with a large, immersive display for multitasking and entertainment.' },
                { id: 'md-google-tablet', name: 'Pixel Tablet 2', price: 499, description: 'The only tablet with a charging speaker dock, it’s a smart home hub and an entertainment device all in one.' },
              ]}
            },
            { id: 'md-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/us/en/business/c/smart-devices', imageUrl: 'https://picsum.photos/seed/lenovo-logo/100/40', imageHint: 'thinkpad laptop',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-lenovo-thinkphone', name: 'ThinkPhone by Motorola', price: 699, description: 'Engineered for business with enterprise-grade security, seamless PC integration, and a rugged, durable design.' },
                { id: 'md-lenovo-tab-p12', name: 'Tab P12', price: 349, description: 'A large-screen tablet for productivity and entertainment, featuring a 3K display and optional keyboard and pen.' },
              ]}
            },
            { id: 'md-motorola', name: 'Motorola', url: 'https://www.motorola.com/us/business', imageUrl: 'https://picsum.photos/seed/motorola-logo/100/40', imageHint: 'business phone',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-moto-thinkphone', name: 'ThinkPhone', price: 699, description: 'Enterprise-ready phone with ThinkPad integration.' },
                { id: 'md-moto-edge', name: 'Motorola Edge+', price: 799, description: 'Flagship phone with a premium display and camera.' },
              ]}
            },
            { id: 'md-honeywell', name: 'Honeywell', url: 'https://sps.honeywell.com/us/en/products/productivity/mobile-computers', imageUrl: 'https://picsum.photos/seed/honeywell-logo/100/40', imageHint: 'supply chain scanner',
              pricing: { model: 'quote-based', tiers: [{ id: 'md-honeywell-quote', name: 'Mobility Edge', description: 'Contact for pricing on enterprise mobile computers.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device Management",
        categoryIcon: "Settings",
        providers: [
            { id: 'mdm-aspis', name: 'Aspis Cyber Security', url: 'https://aspiscyber.com/', imageUrl: 'https://picsum.photos/seed/aspis-logo/100/40', imageHint: 'cyber security',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-aspis-quote', name: 'Managed MDM', description: 'Contact for secure mobile device management services.' }] }
            },
            { id: 'mdm-vmware-ws1', name: 'VMware Workspace ONE', url: 'https://www.vmware.com/products/workspace-one.html', imageUrl: 'https://picsum.photos/seed/vmware-logo/100/40', imageHint: 'digital workspace',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-ws1-standard', name: 'Standard', price: 5, description: 'Standard MDM service.' },
                  { id: 'mdm-ws1-advanced', name: 'Advanced', price: 8, description: 'Advanced MDM service.' },
              ]}
            },
            { id: 'mdm-ms-intune', name: 'Microsoft Intune', url: 'https://www.microsoft.com/en-us/security/business/microsoft-intune', imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40', imageHint: 'endpoint management',
              pricing: { model: 'per-user', tiers: [
                  { id: 'mdm-intune-p1', name: 'Plan 1', price: 6, description: 'Intune Plan 1.' },
                  { id: 'mdm-intune-p2', name: 'Plan 2', price: 10, description: 'Intune Plan 2.' },
              ]}
            },
            { id: 'mdm-jamf', name: 'Jamf', url: 'https://www.jamf.com/', imageUrl: 'https://picsum.photos/seed/jamf-logo/100/40', imageHint: 'apple management',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-jamf-pro', name: 'Jamf Pro', price: 4, description: 'Jamf Pro for Apple device management.' },
                  { id: 'mdm-jamf-now', name: 'Jamf Now', price: 2, description: 'Jamf Now for Apple device management.' },
              ]}
            },
            { id: 'mdm-soti', name: 'SOTI', url: 'https://soti.net/', imageUrl: 'https://picsum.photos/seed/soti-logo/100/40', imageHint: 'mobile device control',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-soti-mobicontrol', name: 'MobiControl', price: 4, description: 'SOTI MobiControl MDM service.' },
              ]}
            },
            { id: 'mdm-mobileiron', name: 'Ivanti', url: 'https://www.ivanti.com/products/ivanti-neurons-for-mdm', imageUrl: 'https://picsum.photos/seed/ivanti-logo/100/40', imageHint: 'unified endpoint management',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-mobileiron-quote', name: 'Custom Quote', description: 'Contact for pricing.' }] }
            },
            { id: 'mdm-ibm-maas360', name: 'IBM MaaS360', url: 'https://www.ibm.com/products/maas360', imageUrl: 'https://picsum.photos/seed/ibm-logo/100/40', imageHint: 'ai endpoint management',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-maas360-essentials', name: 'Essentials', price: 4, description: 'Essentials MDM.' },
                  { id: 'mdm-maas360-deluxe', name: 'Deluxe', price: 5, description: 'Deluxe MDM.' },
                  { id: 'mdm-maas360-premier', name: 'Premier', price: 6, description: 'Premier MDM.' },
              ]}
            },
            { id: 'mdm-blackberry-uem', name: 'BlackBerry UEM', url: 'https://www.blackberry.com/us/en/products/unified-endpoint-management', imageUrl: 'https://picsum.photos/seed/blackberry-logo/100/40', imageHint: 'secure uem',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-blackberry-quote', name: 'Custom Quote', description: 'Contact for pricing.' }] }
            },
            { id: 'mdm-hexnode', name: 'Hexnode', url: 'https://www.hexnode.com/', imageUrl: 'https://picsum.photos/seed/hexnode-logo/100/40', imageHint: 'device management',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-hexnode-express', name: 'Express', price: 1, description: 'Express MDM.' },
                  { id: 'mdm-hexnode-pro', name: 'Pro', price: 1.8, description: 'Pro MDM.' },
                  { id: 'mdm-hexnode-ultimate', name: 'Ultimate', price: 3.6, description: 'Ultimate MDM.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Mobile Services",
        categoryIcon: "Signal",
        providers: [
            { id: 'mobs-verizon', name: 'Verizon Wireless', url: 'https://www.verizon.com/business/products/mobility/', imageUrl: 'https://picsum.photos/seed/verizon-logo/100/40', imageHint: 'wireless network',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-vz-unlimited', name: 'Unlimited Plus', price: 45, description: 'Unlimited Plus mobile plan.' },
                { id: 'mobs-vz-welcome', name: 'Unlimited Welcome', price: 30, description: 'Unlimited Welcome mobile plan.' },
              ]}
            },
            { id: 'mobs-att', name: 'AT&T Business', url: 'https://www.business.att.com/products/wireless.html', imageUrl: 'https://picsum.photos/seed/att-logo/100/40', imageHint: 'mobile connection',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-att-unlimited', name: 'Unlimited Premium', price: 50, description: 'Unlimited Premium mobile plan.' },
                { id: 'mobs-att-standard', name: 'Unlimited Standard', price: 40, description: 'Unlimited Standard mobile plan.' },
              ]}
            },
            { id: 'mobs-tmobile', name: 'T-Mobile for Business', url: 'https://www.t-mobile.com/business', imageUrl: 'https://picsum.photos/seed/tmobile-logo/100/40', imageHint: '5g network',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-tmo-go5g', name: 'Go5G Business Plus', price: 40, description: 'Go5G Business Plus mobile plan.' },
                { id: 'mobs-tmo-essentials', name: 'Business Unlimited Essentials', price: 25, description: 'Business Unlimited Essentials mobile plan.' },
              ]}
            },
            { id: 'mobs-comcast', name: 'Comcast Business Mobile', url: 'https://business.comcast.com/learn/mobile', imageUrl: 'https://picsum.photos/seed/comcast-logo/100/40', imageHint: 'business mobile',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-comcast-unlimited', name: 'Unlimited Mobile', price: 24, description: 'Unlimited data per line.' },
              ]}
            },
            { id: 'mobs-consumercell', name: 'Consumer Cellular', url: 'https://www.consumercellular.com/business', imageUrl: 'https://picsum.photos/seed/consumercell-logo/100/40', imageHint: 'cellular service',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-cc-5gb', name: '5 GB Plan', price: 25, description: '5 GB data plan.' },
                { id: 'mobs-cc-unlimited', name: 'Unlimited Plan', price: 50, description: 'Unlimited data plan.' },
              ]}
            },
            { id: 'mobs-mint', name: 'Mint Mobile', url: 'https://www.mintmobile.com/business/', imageUrl: 'https://picsum.photos/seed/mint-logo/100/40', imageHint: 'mobile plan',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-mint-5gb', name: '5GB Plan', price: 15, description: '5GB monthly data plan (prepaid).' },
                { id: 'mobs-mint-unlimited', name: 'Unlimited Plan', price: 30, description: 'Unlimited data plan (prepaid).' },
              ]}
            },
        ]
    },
    {
        categoryName: "Neo Cloud Providers",
        categoryIcon: "Database",
        providers: [
            { id: 'neoc-vultr', name: 'Vultr', url: 'https://www.vultr.com/', imageUrl: 'https://picsum.photos/seed/vultr-logo/100/40', imageHint: 'cloud hosting',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-vultr-cloud', name: 'Cloud Compute', price: 5, description: 'Starting at $5/mo' },
                  { id: 'neoc-vultr-bare', name: 'Bare Metal', price: 120, description: 'Starting at $120/mo' },
              ]}
            },
            { id: 'neoc-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', imageUrl: 'https://picsum.photos/seed/digitalocean-logo/100/40', imageHint: 'developer cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-do-droplet', name: 'Droplets', price: 4, description: 'Starting at $4/mo' },
                  { id: 'neoc-do-k8s', name: 'Kubernetes', price: 12, description: 'Starting at $12/mo per node' },
              ]}
            },
            { id: 'neoc-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', imageUrl: 'https://picsum.photos/seed/linode-logo/100/40', imageHint: 'alternative cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-linode-shared', name: 'Shared CPU', price: 5, description: 'Starting at $5/mo' },
                  { id: 'neoc-linode-dedicated', name: 'Dedicated CPU', price: 30, description: 'Starting at $30/mo' },
              ]}
            },
            { id: 'neoc-upcloud', name: 'UpCloud', url: 'https://upcloud.com/', imageUrl: 'https://picsum.photos/seed/upcloud-logo/100/40', imageHint: 'performance cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-upcloud-1cpu', name: '1 CPU, 1GB RAM', price: 5, description: '1 CPU, 1GB RAM server.' },
                  { id: 'neoc-upcloud-2cpu', name: '2 CPU, 2GB RAM', price: 10, description: '2 CPU, 2GB RAM server.' },
              ]}
            },
        ]
    },
    {
        categoryName: "SD-WAN",
        categoryIcon: "Globe",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', imageUrl: 'https://picsum.photos/seed/cisco-logo/100/40', imageHint: 'network router',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cisco-50', name: 'Up to 50 Users', price: 150, description: 'Service for up to 50 users.' },
                { id: 'sdwan-cisco-100', name: 'Up to 100 Users', price: 140, description: 'Service for up to 100 users.' },
                { id: 'sdwan-cisco-500', name: '500+ Users', price: 125, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', imageUrl: 'https://picsum.photos/seed/fortinet-logo/100/40', imageHint: 'firewall security',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-fortinet-50', name: 'Up to 50 Users', price: 130, description: 'Service for up to 50 users.' },
                { id: 'sdwan-fortinet-100', name: 'Up to 100 Users', price: 120, description: 'Service for up to 100 users.' },
                { id: 'sdwan-fortinet-500', name: '500+ Users', price: 110, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', imageUrl: 'https://picsum.photos/seed/paloalto-logo/100/40', imageHint: 'network security',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-paloalto-50', name: 'Up to 50 Users', price: 160, description: 'Service for up to 50 users.' },
                { id: 'sdwan-paloalto-100', name: 'Up to 100 Users', price: 150, description: 'Service for up to 100 users.' },
                { id: 'sdwan-paloalto-500', name: '500+ Users', price: 140, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', imageUrl: 'https://picsum.photos/seed/vmware-logo/100/40', imageHint: 'cloud networking',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-vmware-50', name: 'Up to 50 Users', price: 145, description: 'Service for up to 50 users.' },
                { id: 'sdwan-vmware-100', name: 'Up to 100 Users', price: 135, description: 'Service for up to 100 users.' },
                { id: 'sdwan-vmware-500', name: '500+ Users', price: 125, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', imageUrl: 'https://picsum.photos/seed/versa-logo/100/40', imageHint: 'sase networking',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-versa-50', name: 'Up to 50 Users', price: 140, description: 'Service for up to 50 users.' },
                { id: 'sdwan-versa-100', name: 'Up to 100 Users', price: 130, description: 'Service for up to 100 users.' },
                { id: 'sdwan-versa-500', name: '500+ Users', price: 115, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', imageUrl: 'https://picsum.photos/seed/aryaka-logo/100/40', imageHint: 'global network',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-aryaka-quote', name: 'Managed SD-WAN', description: 'Contact for managed service pricing.' }] }
            },
            { id: 'sdwan-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/solutions/sd-wan.html', imageUrl: 'https://picsum.photos/seed/juniper-logo/100/40', imageHint: 'secure network',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-juniper-50', name: 'Up to 50 Users', price: 155, description: 'Service for up to 50 users.' },
                { id: 'sdwan-juniper-100', name: 'Up to 100 Users', price: 145, description: 'Service for up to 100 users.' },
                { id: 'sdwan-juniper-500', name: '500+ Users', price: 130, description: 'Service for 500+ users.' },
              ]}
            },
            { id: 'sdwan-silverpeak', name: 'HPE/Aruba (Silver Peak)', url: 'https://www.arubanetworks.com/products/sd-wan/', imageUrl: 'https://picsum.photos/seed/aruba-logo/100/40', imageHint: 'edge connect',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-silverpeak-quote', name: 'EdgeConnect', description: 'Contact for appliance and license pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Security Professional Services",
        categoryIcon: "Lock",
        providers: [
            { id: 'secpro-bishopfox', name: 'Bishop Fox', url: 'https://bishopfox.com/', imageUrl: 'https://picsum.photos/seed/bishopfox-logo/100/40', imageHint: 'security consulting',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-bf-pentest', name: 'Penetration Test', price: 15000, description: 'Penetration testing service.' },
                  { id: 'secpro-bf-redteam', name: 'Red Team Exercise', price: 50000, description: 'Red team exercise service.' },
              ]}
            },
            { id: 'secpro-kudelski', name: 'Kudelski Security', url: 'https://www.kudelskisecurity.com/', imageUrl: 'https://picsum.photos/seed/kudelski-logo/100/40', imageHint: 'cybersecurity services',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-ks-assessment', name: 'Security Assessment', price: 10000, description: 'Security assessment service.' },
                  { id: 'secpro-ks-vciso', name: 'vCISO Retainer', price: 5000, description: 'vCISO retainer service.' },
              ]}
            },
            { id: 'secpro-optiv', name: 'Optiv', url: 'https://www.optiv.com/services', imageUrl: 'https://picsum.photos/seed/optiv-logo/100/40', imageHint: 'cyber advisory',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-optiv-quote', name: 'Advisory Services', description: 'Contact for strategy and assessment pricing.' }] }
            },
            { id: 'secpro-guidepoint', name: 'GuidePoint Security', url: 'https://www.guidepointsecurity.com/services/', imageUrl: 'https://picsum.photos/seed/guidepoint-logo/100/40', imageHint: 'threat intelligence',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-gp-ir', name: 'Incident Response Retainer', price: 20000, description: 'Incident response retainer service.' },
                  { id: 'secpro-gp-pentest', name: 'Cloud Penetration Test', price: 18000, description: 'Cloud penetration testing service.' },
              ]}
            },
            { id: 'secpro-crowdstrike-svcs', name: 'CrowdStrike Services', url: 'https://www.crowdstrike.com/services/', imageUrl: 'https://picsum.photos/seed/crowdstrike-logo/100/40', imageHint: 'incident response',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-cs-quote', name: 'Proactive & Incident Response', description: 'Contact for service pricing.' }] }
            },
            { id: 'secpro-mandiant', name: 'Mandiant (Google)', url: 'https://cloud.google.com/mandiant', imageUrl: 'https://picsum.photos/seed/google-logo/100/40', imageHint: 'security validation',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-mandiant-quote', name: 'Consulting Services', description: 'Contact for service pricing.' }] }
            },
            { id: 'secpro-rapid7-svcs', name: 'Rapid7 Services', url: 'https://www.rapid7.com/services/', imageUrl: 'https://picsum.photos/seed/rapid7-logo/100/40', imageHint: 'security assessment',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-r7-pentest', name: 'Penetration Testing', price: 12000, description: 'Penetration testing service.' },
                  { id: 'secpro-r7-assessment', name: 'Security Assessment', price: 8000, description: 'Security assessment service.' },
              ]}
            },
            { id: 'secpro-ncc', name: 'NCC Group', url: 'https://www.nccgroup.com/us/our-services/cyber-security/', imageUrl: 'https://picsum.photos/seed/ncc-logo/100/40', imageHint: 'technical assurance',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-ncc-quote', name: 'Security Consulting', description: 'Contact for project pricing.' }] }
            },
            { id: 'secpro-beazley', name: 'Beazley', url: 'https://www.beazley.com/usa/cyber_services.html', imageUrl: 'https://picsum.photos/seed/beazley-logo/100/40', imageHint: 'cyber insurance',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-beazley-quote', name: 'Cyber & Tech Insurance', description: 'Contact for policy and service pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Server Hardware",
        categoryIcon: "Server",
        providers: [
            { id: 'shw-dell', name: 'Dell Technologies', url: 'https://www.dell.com/en-us/shop/servers-storage-and-networking/sc/servers', imageUrl: 'https://picsum.photos/seed/dell-logo/100/40', imageHint: 'server rack',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-dell-quote', name: 'PowerEdge Servers', description: 'Contact for a custom server quote.' }] }
            },
            { id: 'shw-hpe', name: 'HPE', url: 'https://www.hpe.com/us/en/servers.html', imageUrl: 'https://picsum.photos/seed/hpe-logo/100/40', imageHint: 'proliant server',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-hpe-quote', name: 'ProLiant Servers', description: 'Contact for a custom server quote.' }] }
            },
            { id: 'shw-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/us/en/c/servers-storage/servers/', imageUrl: 'https://picsum.photos/seed/lenovo-logo/100/40', imageHint: 'thinksystem server',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-lenovo-quote', name: 'ThinkSystem Servers', description: 'Contact for a custom server quote.' }] }
            },
            { id: 'shw-supermicro', name: 'Supermicro', url: 'https://www.supermicro.com/en/', imageUrl: 'https://picsum.photos/seed/supermicro-logo/100/40', imageHint: 'server technology',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-supermicro-quote', name: 'Custom Servers', description: 'Contact for pricing on server solutions.' }] }
            },
            { id: 'shw-cisco-ucs', name: 'Cisco UCS', url: 'https://www.cisco.com/c/en/us/products/servers-unified-computing/index.html', imageUrl: 'https://picsum.photos/seed/cisco-logo/100/40', imageHint: 'blade server',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-cisco-quote', name: 'UCS Servers', description: 'Contact for pricing on blade and rack servers.' }] }
            },
            { id: 'shw-ibm-power', name: 'IBM Power', url: 'https://www.ibm.com/power', imageUrl: 'https://picsum.photos/seed/ibm-logo/100/40', imageHint: 'enterprise server',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-ibm-power-quote', name: 'Power Systems', description: 'Contact for pricing on enterprise servers.' }] }
            },
            { id: 'shw-oracle-x86', name: 'Oracle', url: 'https://www.oracle.com/servers/x86/', imageUrl: 'https://picsum.photos/seed/oracle-logo/100/40', imageHint: 'database server',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-oracle-x86-quote', name: 'X86 Servers', description: 'Contact for pricing on Oracle servers.' }] }
            },
        ]
    },
    {
        categoryName: "Tax and Audit",
        categoryIcon: "Users",
        providers: [
            {
                id: 'tax-deloitte', name: 'Deloitte', url: 'https://www2.deloitte.com/us/en/services/tax.html', imageUrl: 'https://picsum.photos/seed/deloitte-logo/100/40', imageHint: 'professional services',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-deloitte-quote', name: 'Tax & Audit Services', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tax-pwc', name: 'PwC', url: 'https://www.pwc.com/us/en/services/tax.html', imageUrl: 'https://picsum.photos/seed/pwc-logo/100/40', imageHint: 'consulting firm',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-pwc-quote', name: 'Tax & Audit Services', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tax-ey', name: 'Ernst & Young (EY)', url: 'https://www.ey.com/en_us/tax', imageUrl: 'https://picsum.photos/seed/ey-logo/100/40', imageHint: 'global consulting',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-ey-quote', name: 'Tax & Audit Services', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tax-kpmg', name: 'KPMG', url: 'https://kpmg.com/us/en/home/services/tax.html', imageUrl: 'https://picsum.photos/seed/kpmg-logo/100/40', imageHint: 'advisory firm',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-kpmg-quote', name: 'Tax & Audit Services', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tax-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', imageUrl: 'https://picsum.photos/seed/bennett-thrasher-logo/100/40', imageHint: 'cpa advisory',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-bt-quote', name: 'Tax & Audit Advisory', description: 'Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "Telecom Expense Management",
        categoryIcon: "Contact",
        providers: [
            {
                id: 'tem-tangoe', name: 'Tangoe', url: 'https://www.tangoe.com/', imageUrl: 'https://picsum.photos/seed/tangoe-logo/100/40', imageHint: 'expense management',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-tangoe-quote', name: 'TEM Platform', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tem-calero', name: 'Calero', url: 'https://www.calero.com/', imageUrl: 'https://picsum.photos/seed/calero-logo/100/40', imageHint: 'telecom management',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-calero-quote', name: 'TEM Solutions', description: 'Contact for a custom quote.' }] }
            },
            {
                id: 'tem-sakon', name: 'Sakon', url: 'https://www.sakon.com/', imageUrl: 'https://picsum.photos/seed/sakon-logo/100/40', imageHint: 'mobile management',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-sakon-quote', name: 'TEM & MDM Platform', description: 'Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        categoryIcon: "Phone",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', imageUrl: 'https://picsum.photos/seed/ringcentral-logo/100/40', imageHint: 'office phone',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-rc-core', name: 'Core', price: 20, description: 'Core VoIP solution.' },
                { id: 'voip-rc-advanced', name: 'Advanced', price: 25, description: 'Advanced VoIP solution.' },
                { id: 'voip-rc-ultra', name: 'Ultra', price: 35, description: 'Ultra VoIP solution.' },
              ]}
            },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', imageUrl: 'https://picsum.photos/seed/microsoft-logo/100/40', imageHint: 'video conference',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-ms-phone', name: 'Teams Phone Standard', price: 15, description: 'Teams phone service.' },
                { id: 'voip-ms-domestic', name: 'Teams Phone with Calling Plan', price: 20, description: 'Teams phone with domestic calling plan.' },
              ]}
            },
            { id: 'voip-zoom', name: 'Zoom', url: 'https://zoom.us/pricing', imageUrl: 'https://picsum.photos/seed/zoom-logo/100/40', imageHint: 'video meeting',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-zoom-pro', name: 'Zoom One Pro', price: 15.99, description: 'Pro VoIP plan.' },
                { id: 'voip-zoom-bus', name: 'Zoom One Business', price: 19.99, description: 'Business VoIP plan.' },
              ]}
            },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', imageUrl: 'https://picsum.photos/seed/nextiva-logo/100/40', imageHint: 'business communication',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-nextiva-essential', name: 'Essential', price: 23, description: 'Essential VoIP solution.' },
                { id: 'voip-nextiva-pro', name: 'Professional', price: 27, description: 'Professional VoIP solution.' },
                { id: 'voip-nextiva-enterprise', name: 'Enterprise', price: 37, description: 'Enterprise VoIP solution.' },
              ]}
            },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', imageUrl: 'https://picsum.photos/seed/8x8-logo/100/40', imageHint: 'business communications',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-8x8-x2', name: 'X2', price: 24, description: 'X2 VoIP solution.' },
                { id: 'voip-8x8-x4', name: 'X4', price: 44, description: 'X4 VoIP solution.' },
              ]}
            },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', imageUrl: 'https://picsum.photos/seed/dialpad-logo/100/40', imageHint: 'ai phone system',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-dialpad-standard', name: 'Standard', price: 15, description: 'Standard VoIP solution.' },
                { id: 'voip-dialpad-pro', name: 'Pro', price: 25, description: 'Pro VoIP solution.' },
                { id: 'voip-dialpad-enterprise', name: 'Enterprise', price: 35, description: 'Enterprise VoIP solution.' },
              ]}
            },
            { id: 'voip-goto', name: 'GoTo Connect', url: 'https://www.goto.com/connect', imageUrl: 'https://picsum.photos/seed/goto-logo/100/40', imageHint: 'unified communications',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-goto-basic', name: 'Basic', price: 24, description: 'Basic VoIP solution.' },
                { id: 'voip-goto-standard', name: 'Standard', price: 29, description: 'Standard VoIP solution.' },
                { id: 'voip-goto-premium', name: 'Premium', price: 39, description: 'Premium VoIP solution.' },
              ]}
            },
            { id: 'voip-vonage', name: 'Vonage', url: 'https://www.vonage.com/unified-communications/', imageUrl: 'https://picsum.photos/seed/vonage-logo/100/40', imageHint: 'cloud pbx',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-vonage-mobile', name: 'Mobile', price: 20, description: 'Mobile VoIP solution.' },
                { id: 'voip-vonage-premium', name: 'Premium', price: 30, description: 'Premium VoIP solution.' },
                { id: 'voip-vonage-advanced', name: 'Advanced', price: 40, description: 'Advanced VoIP solution.' },
              ]}
            },
            { id: 'voip-webex', name: 'Webex Calling', url: 'https://www.webex.com/calling', imageUrl: 'https://picsum.photos/seed/webex-logo/100/40', imageHint: 'collaboration tools',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-webex-call', name: 'Call Plan', price: 17, description: 'Webex calling plan.' },
                { id: 'voip-webex-suite', name: 'Meet + Call Plan', price: 25, description: 'Webex meeting and calling suite.' },
              ]}
            },
        ]
    },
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
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
};

export const allGeneratedServices: Service[] = highestRatedProviders.flatMap(category => {
    const processProvider = (provider: any) => {
        const baseService = {
            seller: { 
              id: `user-${provider.id}`, 
              name: provider.name, 
              avatarUrl: `https://picsum.photos/seed/${provider.id}/48/48`, 
              isSeller: true,
              url: provider.url
            },
            category: category.categoryName as Service['category'],
            imageUrl: provider.imageUrl,
            imageHint: provider.imageHint,
            keywords: categoryDetails[category.categoryName]?.keywords || [],
        };

        const createTitle = (providerName: string, tierName: string) => {
            const lowerProviderName = providerName.toLowerCase();
            const lowerTierName = tierName.toLowerCase();
            const providerFirstName = lowerProviderName.split(' ')[0];

            if (lowerTierName.startsWith(providerFirstName) || lowerTierName.includes(providerFirstName)) {
                 return tierName;
            }
            if (lowerTierName.includes(lowerProviderName)) {
                return tierName;
            }
             if (lowerProviderName.includes(lowerTierName)) {
                return providerName;
            }

            return `${providerName} - ${tierName}`;
        }

        const getFeatures = (tierName: string): string[] => {
            const hash = simpleHash(tierName);
            const features = [
                '24/7 Priority Support',
                'Dedicated Account Manager',
                'Advanced Analytics & Reporting',
                'Custom Integrations',
                'Enhanced Security (SOC 2, ISO 27001)',
                'On-demand Training Resources & Workshops',
                'Quarterly Strategic Business Reviews',
                'Globally-Distributed, Scalable Infrastructure',
                'API Access for Custom Development',
                'Comprehensive Service Level Agreement (SLA)',
                'Automated Backup and Disaster Recovery',
                'Proactive Threat Monitoring and Response'
            ];
             // Deterministic selection of 4 to 6 features
            const numFeatures = 4 + (Math.abs(hash) % 3);
            const startIndex = Math.abs(hash) % (features.length - numFeatures + 1);
            return features.slice(startIndex, startIndex + numFeatures);
        }

        const getBenefits = (tierName: string): string => {
            const hash = simpleHash(tierName + 'benefits'); // Use a different seed for benefits
            const benefitsOptions = [
                'Unleash your team\'s potential by streamlining complex workflows, which cuts down on manual effort and frees up valuable time for strategic initiatives that drive growth.',
                'Achieve unparalleled operational excellence with a solution that offers deep insights into performance metrics, empowering you to optimize processes and significantly boost productivity.',
                'Gain a decisive competitive advantage. Our platform provides the real-time data and actionable analytics needed to make smarter, faster decisions in a rapidly changing market.',
                'Future-proof your business with a scalable and secure platform. It’s designed to grow with you, ensuring consistent, reliable performance even during peak demand cycles.',
                'Elevate your customer experience by delivering exceptionally fast and reliable services. This commitment to quality builds trust and fosters long-term customer loyalty and retention.',
                'Optimize your IT budget and reduce total cost of ownership (TCO). Transition from heavy capital expenditures to a predictable, subscription-based model for better financial planning.',
                'Strengthen your security posture and navigate regulatory landscapes with ease. Our service includes built-in, enterprise-grade security and automated compliance reporting tools.',
                'Drive innovation from within by leveraging a flexible, API-first architecture. Empower your development teams to build custom solutions and integrations that meet your unique business needs.',
            ];
            // Select two distinct benefits
            const index1 = Math.abs(hash) % benefitsOptions.length;
            let index2 = (index1 + 1 + (Math.abs(simpleHash(tierName)) % (benefitsOptions.length - 1))) % benefitsOptions.length;
            if (index1 === index2) {
              index2 = (index1 + 1) % benefitsOptions.length;
            }
            
            return `${benefitsOptions[index1]} ${benefitsOptions[index2]}`;
        }

        const getFullDescription = (tierName: string, singleLineDescription: string): string => {
            const firstParagraph = getBenefits(tierName);
            const hash = simpleHash(tierName + 'description');
            const secondParagraphOptions = [
                `This solution is engineered for enterprise-grade reliability, offering robust performance and scalability to meet the most demanding workloads. With a focus on security and compliance, it provides peace of mind through advanced threat detection and data protection features. From the core to the edge, our platform ensures your data is secure and available when you need it most.`,
                `Designed for agility, this service enables rapid deployment and integration with your existing technology stack. It empowers teams to innovate faster by automating key workflows and providing a flexible, API-driven platform for custom development. Break down silos and accelerate your digital transformation journey with a tool that adapts to your processes.`,
                `Leveraging a global, low-latency infrastructure, this offering ensures a superior end-user experience, regardless of location. It combines high-availability architecture with proactive monitoring to guarantee uptime and consistent performance for your critical applications. Deliver services with the speed and reliability your customers expect.`,
                `Built with the user in mind, this service features an intuitive interface and comprehensive self-service tools, reducing the learning curve and minimizing reliance on IT support. The included analytics dashboard provides clear, actionable visibility into performance and usage, allowing you to make informed decisions without technical barriers.`,
                `Unlock strategic value with a platform that combines powerful automation with deep analytical capabilities. Go beyond simple task execution and discover opportunities for process optimization and cost savings. This service is a catalyst for operational efficiency, helping you do more with less while improving service quality.`,
                `Our platform provides a holistic view of your operations, consolidating data from disparate sources into a single, unified command center. This comprehensive visibility is critical for effective decision-making, risk management, and identifying new avenues for business growth. Get the full picture and take control of your IT ecosystem.`
            ];
            const secondParagraph = secondParagraphOptions[Math.abs(hash) % secondParagraphOptions.length];

            return `${firstParagraph}\n\n${secondParagraph}`;
        }


        if (provider.pricing && provider.pricing.model === 'tiered' && provider.pricing.sections) {
            return provider.pricing.sections.flatMap((section: any) => 
                section.tiers.map((tier: any) => {
                    const serviceId = tier.id;
                    const hash = simpleHash(serviceId);
                    const rating = 4.0 + (Math.abs(hash % 11) / 10);
                    const reviews = 50 + Math.abs(hash % 450);

                    return {
                        ...baseService,
                        id: serviceId,
                        title: createTitle(provider.name, tier.name),
                        description: getFullDescription(tier.name, tier.description),
                        price: tier.price || 0,
                        rating: parseFloat(rating.toFixed(1)),
                        reviews: reviews,
                        features: getFeatures(tier.name),
                        benefits: getBenefits(tier.name),
                    };
                })
            );
        }

        if (provider.pricing && provider.pricing.tiers) {
            return provider.pricing.tiers.map((tier: any) => {
                const serviceId = tier.id;
                const hash = simpleHash(serviceId);
                const rating = 4.0 + (Math.abs(hash % 11) / 10);
                const reviews = 50 + Math.abs(hash % 450);

                return {
                    ...baseService,
                    id: serviceId,
                    title: createTitle(provider.name, tier.name),
                    description: getFullDescription(tier.name, tier.description),
                    price: tier.price || 0,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    features: getFeatures(tier.name),
                    benefits: getBenefits(tier.name),
                };
            });
        }
        
        const hash = simpleHash(provider.id);
        const rating = 4.0 + (Math.abs(hash % 10) / 10);
        const reviews = 50 + Math.abs(hash % 450);
        return {
            id: provider.id,
            ...baseService,
            title: provider.name,
            description: getFullDescription(provider.name, `Leading ${category.categoryName} solution. Contact for more details.`),
            price: 0,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
            features: getFeatures(provider.name),
            benefits: getBenefits(provider.name),
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => a.title.localeCompare(b.title));
