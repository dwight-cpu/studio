
import type { Service } from './types';
import { categoryDetails } from './category-data';

export const highestRatedProviders = [
    {
        categoryName: "SD-WAN",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', imageUrl: 'https://picsum.photos/seed/cisco-sdwan/600/400', imageHint: 'network router',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cisco-50', name: 'Up to 50 Users', price: 150 },
                { id: 'sdwan-cisco-100', name: 'Up to 100 Users', price: 140 },
                { id: 'sdwan-cisco-500', name: '500+ Users', price: 125 },
              ]}
            },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', imageUrl: 'https://picsum.photos/seed/fortinet-sdwan/600/400', imageHint: 'firewall security',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-fortinet-50', name: 'Up to 50 Users', price: 130 },
                { id: 'sdwan-fortinet-100', name: 'Up to 100 Users', price: 120 },
                { id: 'sdwan-fortinet-500', name: '500+ Users', price: 110 },
              ]}
            },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', imageUrl: 'https://picsum.photos/seed/paloalto-sdwan/600/400', imageHint: 'network security',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-paloalto-50', name: 'Up to 50 Users', price: 160 },
                { id: 'sdwan-paloalto-100', name: 'Up to 100 Users', price: 150 },
                { id: 'sdwan-paloalto-500', name: '500+ Users', price: 140 },
              ]}
            },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', imageUrl: 'https://picsum.photos/seed/vmware-sdwan/600/400', imageHint: 'cloud networking',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-vmware-50', name: 'Up to 50 Users', price: 145 },
                { id: 'sdwan-vmware-100', name: 'Up to 100 Users', price: 135 },
                { id: 'sdwan-vmware-500', name: '500+ Users', price: 125 },
              ]}
            },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', imageUrl: 'https://picsum.photos/seed/versa-sdwan/600/400', imageHint: 'sase networking',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-versa-50', name: 'Up to 50 Users', price: 140 },
                { id: 'sdwan-versa-100', name: 'Up to 100 Users', price: 130 },
                { id: 'sdwan-versa-500', name: '500+ Users', price: 115 },
              ]}
            },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', imageUrl: 'https://picsum.photos/seed/aryaka-sdwan/600/400', imageHint: 'global network',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-aryaka-quote', name: 'Managed SD-WAN', description: 'Contact for managed service pricing.' }] }
            },
            { id: 'sdwan-cato', name: 'Cato Networks', url: 'https://www.catonetworks.com/', imageUrl: 'https://picsum.photos/seed/cato-sdwan/600/400', imageHint: 'secure network',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cato-50', name: 'Up to 50 Users', price: 155 },
                { id: 'sdwan-cato-100', name: 'Up to 100 Users', price: 145 },
                { id: 'sdwan-cato-500', name: '500+ Users', price: 130 },
              ]}
            },
            { id: 'sdwan-silverpeak', name: 'HPE/Aruba (Silver Peak)', url: 'https://www.arubanetworks.com/products/sd-wan/', imageUrl: 'https://picsum.photos/seed/silverpeak-sdwan/600/400', imageHint: 'edge connect',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-silverpeak-quote', name: 'EdgeConnect', description: 'Contact for appliance and license pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Data Center Services",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', imageUrl: 'https://picsum.photos/seed/equinix-dc/600/400', imageHint: 'server racks',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-equinix-quote', name: 'Custom Quote', description: 'Contact for pricing on rack space, power, and connectivity.' }] }
            },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', imageUrl: 'https://picsum.photos/seed/digital-realty-dc/600/400', imageHint: 'data center',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-digital-realty-quote', name: 'Custom Quote', description: 'Contact for pricing on colocation and interconnection services.' }] }
            },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', imageUrl: 'https://picsum.photos/seed/cyxtera-dc/600/400', imageHint: 'colocation server',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyxtera-quote', name: 'Colocation Quote', description: 'Contact for custom colocation solutions.' }] }
            },
            { id: 'dc-coresite', name: 'CoreSite', url: 'https://www.coresite.com/', imageUrl: 'https://picsum.photos/seed/coresite-dc/600/400', imageHint: 'hybrid it',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-coresite-quote', name: 'Custom Quote', description: 'Contact for data center and cloud connectivity pricing.' }] }
            },
            { id: 'dc-qts', name: 'QTS', url: 'https://www.qtsdatacenters.com/', imageUrl: 'https://picsum.photos/seed/qts-dc/600/400', imageHint: 'mega data center',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-qts-quote', name: 'Hybrid Colocation', description: 'Contact for scalable data center solutions.' }] }
            },
            { id: 'dc-cyrusone', name: 'CyrusOne', url: 'https://cyrusone.com/', imageUrl: 'https://picsum.photos/seed/cyrusone-dc/600/400', imageHint: 'enterprise colocation',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyrusone-quote', name: 'Enterprise Quote', description: 'Contact for enterprise data center services.' }] }
            },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', imageUrl: 'https://picsum.photos/seed/aws-cloud/600/400', imageHint: 'cloud infrastructure',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-aws-quote', name: 'Pay-As-You-Go', description: 'Pricing varies based on usage of services like EC2, S3, and RDS. Contact for estimate.' }] }
            },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', imageUrl: 'https://picsum.photos/seed/azure-cloud/600/400', imageHint: 'cloud platform',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-azure-quote', name: 'Pay-As-You-Go', description: 'Pricing varies based on usage of VMs, Storage, and SQL Database. Contact for estimate.' }] }
            },
            { id: 'cloud-gcp', name: 'Google Cloud Platform', url: 'https://cloud.google.com/', imageUrl: 'https://picsum.photos/seed/gcp-cloud/600/400', imageHint: 'google cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-gcp-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on Compute Engine, Cloud Storage, and BigQuery.' }] }
            },
            { id: 'cloud-oracle', name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud/', imageUrl: 'https://picsum.photos/seed/oracle-cloud/600/400', imageHint: 'oracle database',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-oracle-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on OCI compute, storage, and database services.' }] }
            },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', imageUrl: 'https://picsum.photos/seed/ibm-cloud/600/400', imageHint: 'enterprise cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-ibm-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on VPC, Bare Metal, and AI services.' }] }
            },
            { id: 'cloud-alibaba', name: 'Alibaba Cloud', url: 'https://www.alibabacloud.com/', imageUrl: 'https://picsum.photos/seed/alibaba-cloud/600/400', imageHint: 'global cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-alibaba-quote', name: 'Pay-As-You-Go', description: 'Contact for pricing on ECS, OSS, and database services.' }] }
            },
        ]
    },
    {
        categoryName: "Dedicated Internet Access",
        providers: [
            { 
                id: 'dia-att', 
                name: 'AT&T', 
                url: 'https://www.business.att.com/products/att-dedicated-internet.html', 
                imageUrl: 'https://picsum.photos/seed/att-dia/600/400', 
                imageHint: 'internet connection',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-att-100m', name: '100 Mbps', price: 600 },
                    { id: 'dia-att-200m', name: '200 Mbps', price: 800 },
                    { id: 'dia-att-500m', name: '500 Mbps', price: 1200 },
                    { id: 'dia-att-1g', name: '1 Gbps', price: 2000 },
                    { id: 'dia-att-2g', name: '2 Gbps', price: 3500 },
                    { id: 'dia-att-10g', name: '10 Gbps', price: 8000 },
                ]}
            },
            { 
                id: 'dia-verizon', 
                name: 'Verizon', 
                url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', 
                imageUrl: 'https://picsum.photos/seed/verizon-dia/600/400', 
                imageHint: 'fiber optic',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-verizon-100m', name: '100 Mbps', price: 650 },
                    { id: 'dia-verizon-200m', name: '200 Mbps', price: 850 },
                    { id: 'dia-verizon-500m', name: '500 Mbps', price: 1300 },
                    { id: 'dia-verizon-1g', name: '1 Gbps', price: 2100 },
                    { id: 'dia-verizon-2g', name: '2 Gbps', price: 3800 },
                    { id: 'dia-verizon-10g', name: '10 Gbps', price: 8500 },
                ]}
            },
            { 
                id: 'dia-lumen', 
                name: 'Lumen', 
                url: 'https://www.lumen.com/en-us/internet/dedicated-internet-access.html', 
                imageUrl: 'https://picsum.photos/seed/lumen-dia/600/400', 
                imageHint: 'network fiber',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-lumen-100m', name: '100 Mbps', price: 580 },
                    { id: 'dia-lumen-200m', name: '200 Mbps', price: 780 },
                    { id: 'dia-lumen-500m', name: '500 Mbps', price: 1150 },
                    { id: 'dia-lumen-1g', name: '1 Gbps', price: 1900 },
                    { id: 'dia-lumen-2g', name: '2 Gbps', price: 3400 },
                    { id: 'dia-lumen-10g', name: '10 Gbps', price: 7800 },
                ]}
            },
            { 
                id: 'dia-comcast', 
                name: 'Comcast Business', 
                url: 'https://business.comcast.com/learn/internet/dedicated-internet', 
                imageUrl: 'https://picsum.photos/seed/comcast-dia/600/400', 
                imageHint: 'business internet',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-comcast-100m', name: '100 Mbps', price: 620 },
                    { id: 'dia-comcast-200m', name: '200 Mbps', price: 820 },
                    { id: 'dia-comcast-500m', name: '500 Mbps', price: 1250 },
                    { id: 'dia-comcast-1g', name: '1 Gbps', price: 2050 },
                    { id: 'dia-comcast-2g', name: '2 Gbps', price: 3600 },
                    { id: 'dia-comcast-10g', name: '10 Gbps', price: 8200 },
                ]}
            },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', imageUrl: 'https://picsum.photos/seed/comcast-bband/600/400', imageHint: 'broadband modem',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-comcast-100', name: 'Business Internet 100', price: 100 },
                { id: 'bband-comcast-300', name: 'Business Internet 300', price: 150 },
                { id: 'bband-comcast-600', name: 'Business Internet 600', price: 200 },
              ]}
            },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', imageUrl: 'https://picsum.photos/seed/tmobile-fwa/600/400', imageHint: '5g tower',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-tmobile-unlimited', name: '5G Business Unlimited', price: 50 },
                { id: 'fwa-tmobile-ultra', name: '5G Business Ultra', price: 70 },
              ]}
            },
            { id: 'fwa-verizon', name: 'Verizon Business FWA', url: 'https://www.verizon.com/business/products/networks/internet/5g-business-internet/', imageUrl: 'https://picsum.photos/seed/verizon-fwa/600/400', imageHint: '5g wireless',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-verizon-100', name: '100 Mbps Plan', price: 69 },
                { id: 'fwa-verizon-200', name: '200 Mbps Plan', price: 99 },
                { id: 'fwa-verizon-400', name: '400 Mbps Plan', price: 199 },
              ]}
            },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/business/internet', imageUrl: 'https://picsum.photos/seed/spectrum-bband/600/400', imageHint: 'cable internet',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-spectrum-300', name: 'Business Internet 300', price: 65 },
                { id: 'bband-spectrum-600', name: 'Business Internet 600', price: 125 },
                { id: 'bband-spectrum-1g', name: 'Business Internet 1 Gig', price: 185 },
              ]}
            },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', imageUrl: 'https://picsum.photos/seed/ringcentral-voip/600/400', imageHint: 'office phone',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-rc-core', name: 'Core', price: 20 },
                { id: 'voip-rc-advanced', name: 'Advanced', price: 25 },
                { id: 'voip-rc-ultra', name: 'Ultra', price: 35 },
              ]}
            },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', imageUrl: 'https://picsum.photos/seed/msteams-voip/600/400', imageHint: 'video conference',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-ms-phone', name: 'Teams Phone Standard', price: 15 },
                { id: 'voip-ms-domestic', name: 'Teams Phone with Calling Plan', price: 20 },
              ]}
            },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', imageUrl: 'https://picsum.photos/seed/nextiva-voip/600/400', imageHint: 'business communication',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-nextiva-essential', name: 'Essential', price: 23 },
                { id: 'voip-nextiva-pro', name: 'Professional', price: 27 },
                { id: 'voip-nextiva-enterprise', name: 'Enterprise', price: 37 },
              ]}
            },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', imageUrl: 'https://picsum.photos/seed/8x8-voip/600/400', imageHint: 'cloud communications',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-8x8-x2', name: 'X2', price: 24 },
                { id: 'voip-8x8-x4', name: 'X4', price: 44 },
              ]}
            },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', imageUrl: 'https://picsum.photos/seed/dialpad-voip/600/400', imageHint: 'ai phone system',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-dialpad-standard', name: 'Standard', price: 15 },
                { id: 'voip-dialpad-pro', name: 'Pro', price: 25 },
                { id: 'voip-dialpad-enterprise', name: 'Enterprise', price: 35 },
              ]}
            },
        ]
    },
     {
        categoryName: "Contact Center",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', imageUrl: 'https://picsum.photos/seed/nice-cc/600/400', imageHint: 'customer service',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-nice-essentials', name: 'Essentials', price: 90 },
                { id: 'cc-nice-advanced', name: 'Advanced', price: 110 },
                { id: 'cc-nice-complete', name: 'Complete', price: 130 },
              ]}
            },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', imageUrl: 'https://picsum.photos/seed/genesys-cc/600/400', imageHint: 'call center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-genesys-1', name: 'Cloud CX 1', price: 75 },
                { id: 'cc-genesys-2', name: 'Cloud CX 2', price: 110 },
                { id: 'cc-genesys-3', name: 'Cloud CX 3', price: 140 },
              ]}
            },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', imageUrl: 'https://picsum.photos/seed/talkdesk-cc/600/400', imageHint: 'ai contact center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-talkdesk-essentials', name: 'CX Cloud Essentials', price: 75 },
                { id: 'cc-talkdesk-elevate', name: 'CX Cloud Elevate', price: 95 },
                { id: 'cc-talkdesk-elite', name: 'CX Cloud Elite', price: 125 },
              ]}
            },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', imageUrl: 'https://picsum.photos/seed/five9-cc/600/400', imageHint: 'cloud contact center',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-five9-core', name: 'Core', price: 149 },
                { id: 'cc-five9-premium', name: 'Premium', price: 169 },
                { id: 'cc-five9-optimum', name: 'Optimum', price: 199 },
              ]}
            },
            { id: 'cc-aws', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', imageUrl: 'https://picsum.photos/seed/aws-cc/600/400', imageHint: 'omnichannel cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-aws-quote', name: 'Pay-per-use', description: 'Contact for usage-based pricing details.' }] }
            },
        ]
    },
     {
        categoryName: "Cloud Security Services (SSE)",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', imageUrl: 'https://picsum.photos/seed/zscaler-sse/600/400', imageHint: 'cloud protection',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-zscaler-pro', name: 'Professional', price: 50 },
                { id: 'cs-zscaler-bus', name: 'Business', price: 75 },
                { id: 'cs-zscaler-ent', name: 'Enterprise', price: 100 },
              ]}
            },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', imageUrl: 'https://picsum.photos/seed/paloalto-sse/600/400', imageHint: 'cloud firewall',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-pa-pro', name: 'Professional', price: 55 },
                { id: 'cs-pa-bus', name: 'Business', price: 80 },
                { id: 'cs-pa-ent', name: 'Enterprise', price: 110 },
              ]}
            },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/', imageUrl: 'https://picsum.photos/seed/netskope-sse/600/400', imageHint: 'security cloud',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-netskope-quote', name: 'Custom Quote', description: 'Contact for tailored SSE platform pricing.' }] }
            },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', imageUrl: 'https://picsum.photos/seed/cisco-umbrella-sse/600/400', imageHint: 'dns security',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-cisco-dns', name: 'DNS Security Essentials', price: 2.70 },
                { id: 'cs-cisco-sig', name: 'SIG Essentials', price: 5.40 },
              ]}
            },
            { id: 'cloudsec-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/', imageUrl: 'https://picsum.photos/seed/forcepoint-sse/600/400', imageHint: 'data-first sase',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-forcepoint-quote', name: 'Custom Quote', description: 'Contact for dynamic user and data protection pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        providers: [
            { 
                id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', imageUrl: 'https://picsum.photos/seed/crowdstrike-mdr/600/400', imageHint: 'threat detection',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-cs-50u', name: '50 Users', price: 1250 },
                        { id: 'mdr-cs-100u', name: '100 Users', price: 2400 },
                        { id: 'mdr-cs-500u', name: '500 Users', price: 11500 },
                        { id: 'mdr-cs-1000u', name: '1000 Users', price: 22000 },
                        { id: 'mdr-cs-5000u', name: '5000 Users', price: 100000 },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-cs-1g', name: '1GB Data', price: 100 },
                        { id: 'mdr-cs-50g', name: '50GB Data', price: 4500 },
                        { id: 'mdr-cs-100g', name: '100GB Data', price: 8000 },
                        { id: 'mdr-cs-1t', name: '1TB Data', price: 75000 },
                        { id: 'mdr-cs-2t', name: '2TB Data', price: 140000 },
                    ]}
                ]}
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', imageUrl: 'https://picsum.photos/seed/redcanary-mdr/600/400', imageHint: 'security monitoring',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-rc-50u', name: '50 Users', price: 1500 },
                        { id: 'mdr-rc-100u', name: '100 Users', price: 2900 },
                        { id: 'mdr-rc-500u', name: '500 Users', price: 14000 },
                        { id: 'mdr-rc-1000u', name: '1000 Users', price: 27000 },
                        { id: 'mdr-rc-5000u', name: '5000 Users', price: 125000 },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-rc-1g', name: '1GB Data', price: 120 },
                        { id: 'mdr-rc-50g', name: '50GB Data', price: 5500 },
                        { id: 'mdr-rc-100g', name: '100GB Data', price: 10000 },
                        { id: 'mdr-rc-1t', name: '1TB Data', price: 95000 },
                        { id: 'mdr-rc-2t', name: '2TB Data', price: 180000 },
                    ]}
                ]}
            },
            { 
                id: 'mdr-arcticwolf', name: 'Arctic Wolf', url: 'https://arcticwolf.com/', imageUrl: 'https://picsum.photos/seed/arcticwolf-mdr/600/400', imageHint: 'security operations',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-arcticwolf-quote', name: 'Custom Quote', description: 'Contact for tailored MDR pricing.' }] }
            },
            { 
                id: 'mdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/en-us/products/managed-detection-and-response', imageUrl: 'https://picsum.photos/seed/sophos-mdr/600/400', imageHint: '24/7 cybersecurity',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-sophos-bus', name: 'Business', price: 40 },
                    { id: 'mdr-sophos-ent', name: 'Enterprise', price: 65 },
                ]}
            },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        providers: [
            { 
                id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', imageUrl: 'https://picsum.photos/seed/paloalto-xdr/600/400', imageHint: 'cyber defense',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-pa-50u', name: '50 Users', price: 2000 },
                        { id: 'xdr-pa-100u', name: '100 Users', price: 4000 },
                        { id: 'xdr-pa-500u', name: '500 Users', price: 18000 },
                        { id: 'xdr-pa-1000u', name: '1000 Users', price: 35000 },
                        { id: 'xdr-pa-5000u', name: '5000 Users', price: 150000 },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-pa-1g', name: '1GB Data', price: 150 },
                        { id: 'xdr-pa-50g', name: '50GB Data', price: 6000 },
                        { id: 'xdr-pa-100g', name: '100GB Data', price: 11000 },
                        { id: 'xdr-pa-1t', name: '1TB Data', price: 100000 },
                        { id: 'xdr-pa-2t', name: '2TB Data', price: 190000 },
                    ]}
                ]}
            },
            { 
                id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', imageUrl: 'https://picsum.photos/seed/crowdstrike-xdr/600/400', imageHint: 'security platform',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-cs-50u', name: '50 Users', price: 2250 },
                        { id: 'xdr-cs-100u', name: '100 Users', price: 4500 },
                        { id: 'xdr-cs-500u', name: '500 Users', price: 20250 },
                        { id: 'xdr-cs-1000u', name: '1000 Users', price: 39000 },
                        { id: 'xdr-cs-5000u', name: '5000 Users', price: 175000 },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-cs-1g', name: '1GB Data', price: 160 },
                        { id: 'xdr-cs-50g', name: '50GB Data', price: 6500 },
                        { id: 'xdr-cs-100g', name: '100GB Data', price: 12000 },
                        { id: 'xdr-cs-1t', name: '1TB Data', price: 110000 },
                        { id: 'xdr-cs-2t', name: '2TB Data', price: 210000 },
                    ]}
                ]}
            },
            { 
                id: 'xdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/', imageUrl: 'https://picsum.photos/seed/sentinelone-xdr/600/400', imageHint: 'ai security',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-sentinelone-quote', name: 'Singularity Platform', description: 'Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-cybereason', name: 'Cybereason', url: 'https://www.cybereason.com/', imageUrl: 'https://picsum.photos/seed/cybereason-xdr/600/400', imageHint: 'malicious operations',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-cybereason-quote', name: 'Defense Platform', description: 'Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "IT Support",
        providers: [
            { id: 'its-geeksquad', name: 'Geek Squad Business', url: 'https://www.bestbuy.com/site/business/geek-squad/pcmcat1523308293354.c', imageUrl: 'https://picsum.photos/seed/geeksquad-its/600/400', imageHint: 'tech support',
              pricing: { model: 'per-user', tiers: [
                  { id: 'its-gs-basic', name: 'Basic Support', price: 50 },
                  { id: 'its-gs-advanced', name: 'Advanced Support', price: 75 },
                  { id: 'its-gs-premium', name: 'Premium 24/7 Support', price: 100 },
              ]}
            },
            { id: 'its-compucom', name: 'CompuCom', url: 'https://www.compucom.com/', imageUrl: 'https://picsum.photos/seed/compucom-its/600/400', imageHint: 'managed it',
              pricing: { model: 'per-device', tiers: [
                  { id: 'its-compucom-desktop', name: 'Per Desktop', price: 70 },
                  { id: 'its-compucom-server', name: 'Per Server', price: 200 },
              ]}
            },
            { id: 'its-cdw', name: 'CDW', url: 'https://www.cdw.com/content/cdw/en/services.html', imageUrl: 'https://picsum.photos/seed/cdw-its/600/400', imageHint: 'it solutions',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-cdw-quote', name: 'Managed Services', description: 'Contact for custom IT support packages.' }] }
            },
            { id: 'its-insight', name: 'Insight', url: 'https://www.insight.com/en_US/what-we-do/managed-services.html', imageUrl: 'https://picsum.photos/seed/insight-its/600/400', imageHint: 'intelligent technology',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-insight-quote', name: 'Managed Workplace', description: 'Contact for end-user support and device management pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Security Professional Services",
        providers: [
            { id: 'secpro-bishopfox', name: 'Bishop Fox', url: 'https://bishopfox.com/', imageUrl: 'https://picsum.photos/seed/bishopfox-secpro/600/400', imageHint: 'security consulting',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-bf-pentest', name: 'Penetration Test', price: 15000 },
                  { id: 'secpro-bf-redteam', name: 'Red Team Exercise', price: 50000 },
              ]}
            },
            { id: 'secpro-kudelski', name: 'Kudelski Security', url: 'https://www.kudelskisecurity.com/', imageUrl: 'https://picsum.photos/seed/kudelski-secpro/600/400', imageHint: 'cybersecurity services',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-ks-assessment', name: 'Security Assessment', price: 10000 },
                  { id: 'secpro-ks-vciso', name: 'vCISO Retainer', price: 5000 },
              ]}
            },
            { id: 'secpro-optiv', name: 'Optiv', url: 'https://www.optiv.com/services', imageUrl: 'https://picsum.photos/seed/optiv-secpro/600/400', imageHint: 'cyber advisory',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-optiv-quote', name: 'Advisory Services', description: 'Contact for strategy and assessment pricing.' }] }
            },
            { id: 'secpro-guidepoint', name: 'GuidePoint Security', url: 'https://www.guidepointsecurity.com/services/', imageUrl: 'https://picsum.photos/seed/guidepoint-secpro/600/400', imageHint: 'threat intelligence',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-gp-ir', name: 'Incident Response Retainer', price: 20000 },
                  { id: 'secpro-gp-pentest', name: 'Cloud Penetration Test', price: 18000 },
              ]}
            },
        ]
    },
    {
        categoryName: "Data Analytics",
        providers: [
            { id: 'da-tableau', name: 'Tableau', url: 'https://www.tableau.com/', imageUrl: 'https://picsum.photos/seed/tableau-da/600/400', imageHint: 'data visualization',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-tableau-creator', name: 'Creator', price: 70 },
                { id: 'da-tableau-explorer', name: 'Explorer', price: 35 },
                { id: 'da-tableau-viewer', name: 'Viewer', price: 12 },
              ]}
            },
            { id: 'da-powerbi', name: 'Microsoft Power BI', url: 'https://powerbi.microsoft.com/en-us/', imageUrl: 'https://picsum.photos/seed/powerbi-da/600/400', imageHint: 'business analytics',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-pbi-pro', name: 'Pro', price: 10 },
                { id: 'da-pbi-ppu', name: 'Premium Per User', price: 20 },
              ]}
            },
            { id: 'da-qlik', name: 'Qlik', url: 'https://www.qlik.com/us/', imageUrl: 'https://picsum.photos/seed/qlik-da/600/400', imageHint: 'active intelligence',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-qlik-bus', name: 'Business', price: 30 },
                { id: 'da-qlik-ent', name: 'Enterprise SaaS', price: 70 },
              ]}
            },
            { id: 'da-looker', name: 'Looker (Google)', url: 'https://cloud.google.com/looker', imageUrl: 'https://picsum.photos/seed/looker-da/600/400', imageHint: 'bi platform',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-looker-quote', name: 'Custom Platform', description: 'Contact for instance and user-based pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Development",
        providers: [
            { id: 'mob-fueled', name: 'Fueled', url: 'https://fueled.com/', imageUrl: 'https://picsum.photos/seed/fueled-mob/600/400', imageHint: 'app development',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-fueled-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-utility', name: 'Utility', url: 'https://www.utility.com/', imageUrl: 'https://picsum.photos/seed/utility-mob/600/400', imageHint: 'mobile apps',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-utility-quote', name: 'Project Quote', description: 'Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-toptal', name: 'Toptal', url: 'https://www.toptal.com/', imageUrl: 'https://picsum.photos/seed/toptal-mob/600/400', imageHint: 'freelance talent',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-toptal-quote', name: 'Hire Freelancer', description: 'Contact for hourly/weekly rates for developers.' }] }
            },
            { id: 'mob-andela', name: 'Andela', url: 'https://andela.com/', imageUrl: 'https://picsum.photos/seed/andela-mob/600/400', imageHint: 'global talent',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-andela-quote', name: 'Hire Talent', description: 'Contact for long-term engineering team pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device",
        providers: [
            { id: 'md-apple', name: 'Apple', url: 'https://www.apple.com/business/', imageUrl: 'https://picsum.photos/seed/apple-md/600/400', imageHint: 'iphone business',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-apple-iphone', name: 'iPhone 15 Pro', price: 999 },
                { id: 'md-apple-ipad', name: 'iPad Pro', price: 799 },
              ]}
            },
            { id: 'md-samsung', name: 'Samsung', url: 'https://www.samsung.com/us/business/', imageUrl: 'https://picsum.photos/seed/samsung-md/600/400', imageHint: 'galaxy phone',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-samsung-s23', name: 'Galaxy S23 Ultra', price: 1199 },
                { id: 'md-samsung-tab', name: 'Galaxy Tab S9', price: 899 },
              ]}
            },
            { id: 'md-google', name: 'Google Pixel', url: 'https://pixel.google.com/', imageUrl: 'https://picsum.photos/seed/google-md/600/400', imageHint: 'pixel phone',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-google-pixel8', name: 'Pixel 8 Pro', price: 999 },
                { id: 'md-google-fold', name: 'Pixel Fold', price: 1799 },
              ]}
            },
        ]
    },
    {
        categoryName: "CPE",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/products/routers/index.html', imageUrl: 'https://picsum.photos/seed/cisco-cpe/600/400', imageHint: 'network switch',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cisco-quote', name: 'Hardware Quote', description: 'Contact for pricing on specific router/switch models.' }] }
            },
            { id: 'cpe-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/products.html', imageUrl: 'https://picsum.photos/seed/juniper-cpe/600/400', imageHint: 'enterprise router',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-juniper-quote', name: 'Hardware Quote', description: 'Contact for pricing on specific router/switch models.' }] }
            },
            { id: 'cpe-arista', name: 'Arista', url: 'https://www.arista.com/en/products', imageUrl: 'https://picsum.photos/seed/arista-cpe/600/400', imageHint: 'cloud networking switch',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-arista-quote', name: 'Hardware Quote', description: 'Contact for pricing on specific data center switches.' }] }
            },
            { id: 'cpe-ubiquiti', name: 'Ubiquiti', url: 'https://www.ui.com/', imageUrl: 'https://picsum.photos/seed/ubiquiti-cpe/600/400', imageHint: 'unifi network',
              pricing: { model: 'feature', tiers: [
                  { id: 'cpe-ubiquiti-udm', name: 'UniFi Dream Machine', price: 379 },
                  { id: 'cpe-ubiquiti-ap', name: 'U6+ Access Point', price: 129 },
              ]}
            },
        ]
    },
    {
        categoryName: "Mobile Device Management",
        providers: [
            { id: 'mdm-vmware-ws1', name: 'VMware Workspace ONE', url: 'https://www.vmware.com/products/workspace-one.html', imageUrl: 'https://picsum.photos/seed/ws1-mdm/600/400', imageHint: 'digital workspace',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-ws1-standard', name: 'Standard', price: 5 },
                  { id: 'mdm-ws1-advanced', name: 'Advanced', price: 8 },
              ]}
            },
            { id: 'mdm-ms-intune', name: 'Microsoft Intune', url: 'https://www.microsoft.com/en-us/security/business/microsoft-intune', imageUrl: 'https://picsum.photos/seed/intune-mdm/600/400', imageHint: 'endpoint management',
              pricing: { model: 'per-user', tiers: [
                  { id: 'mdm-intune-p1', name: 'Plan 1', price: 6 },
                  { id: 'mdm-intune-p2', name: 'Plan 2', price: 10 },
              ]}
            },
            { id: 'mdm-jamf', name: 'Jamf', url: 'https://www.jamf.com/', imageUrl: 'https://picsum.photos/seed/jamf-mdm/600/400', imageHint: 'apple management',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-jamf-pro', name: 'Jamf Pro', price: 4 },
                  { id: 'mdm-jamf-now', name: 'Jamf Now', price: 2 },
              ]}
            },
            { id: 'mdm-soti', name: 'SOTI', url: 'https://soti.net/', imageUrl: 'https://picsum.photos/seed/soti-mdm/600/400', imageHint: 'mobile device control',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-soti-mobicontrol', name: 'MobiControl', price: 4 },
              ]}
            },
        ]
    },
    {
        categoryName: "Mobile Services",
        providers: [
            { id: 'mobs-verizon', name: 'Verizon Wireless', url: 'https://www.verizon.com/business/products/mobility/', imageUrl: 'https://picsum.photos/seed/verizon-mobs/600/400', imageHint: 'wireless network',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-vz-unlimited', name: 'Unlimited Plus', price: 45 },
                { id: 'mobs-vz-welcome', name: 'Unlimited Welcome', price: 30 },
              ]}
            },
            { id: 'mobs-att', name: 'AT&T Business', url: 'https://www.business.att.com/products/wireless.html', imageUrl: 'https://picsum.photos/seed/att-mobs/600/400', imageHint: 'mobile connection',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-att-unlimited', name: 'Unlimited Premium', price: 50 },
                { id: 'mobs-att-standard', name: 'Unlimited Standard', price: 40 },
              ]}
            },
            { id: 'mobs-tmobile', name: 'T-Mobile for Business', url: 'https://www.t-mobile.com/business', imageUrl: 'https://picsum.photos/seed/tmobile-mobs/600/400', imageHint: '5g network',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-tmo-go5g', name: 'Go5G Business Plus', price: 40 },
                { id: 'mobs-tmo-essentials', name: 'Business Unlimited Essentials', price: 25 },
              ]}
            },
        ]
    },
    {
        categoryName: "Neo Cloud Providers",
        providers: [
            { id: 'neoc-vultr', name: 'Vultr', url: 'https://www.vultr.com/', imageUrl: 'https://picsum.photos/seed/vultr-neoc/600/400', imageHint: 'cloud hosting',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-vultr-cloud', name: 'Cloud Compute', price: 5, description: 'Starting at $5/mo' },
                  { id: 'neoc-vultr-bare', name: 'Bare Metal', price: 120, description: 'Starting at $120/mo' },
              ]}
            },
            { id: 'neoc-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', imageUrl: 'https://picsum.photos/seed/digitalocean-neoc/600/400', imageHint: 'developer cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-do-droplet', name: 'Droplets', price: 4, description: 'Starting at $4/mo' },
                  { id: 'neoc-do-k8s', name: 'Kubernetes', price: 12, description: 'Starting at $12/mo per node' },
              ]}
            },
            { id: 'neoc-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', imageUrl: 'https://picsum.photos/seed/linode-neoc/600/400', imageHint: 'alternative cloud',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-linode-shared', name: 'Shared CPU', price: 5, description: 'Starting at $5/mo' },
                  { id: 'neoc-linode-dedicated', name: 'Dedicated CPU', price: 30, description: 'Starting at $30/mo' },
              ]}
            },
            { id: 'neoc-hetzner', name: 'Hetzner', url: 'https://www.hetzner.com/cloud', imageUrl: 'https://picsum.photos/seed/hetzner-neoc/600/400', imageHint: 'cloud server',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-hetzner-cpx11', name: 'CPX11 Server', price: 5.25 },
                  { id: 'neoc-hetzner-storage', name: 'Storage Box', price: 3.80 },
              ]}
            },
        ]
    },
    {
        categoryName: "IT Outsourcing",
        providers: [
            { id: 'ito-ibm', name: 'IBM', url: 'https://www.ibm.com/services/it-outsourcing', imageUrl: 'https://picsum.photos/seed/ibm-ito/600/400', imageHint: 'global business',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-ibm-quote', name: 'Custom Solution', description: 'Contact for a managed services quote.' }] }
            },
            { id: 'ito-accenture', name: 'Accenture', url: 'https://www.accenture.com/us-en/services/technology/it-outsourcing', imageUrl: 'https://picsum.photos/seed/accenture-ito/600/400', imageHint: 'business consulting',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-accenture-quote', name: 'Custom Solution', description: 'Contact for a managed services quote.' }] }
            },
            { id: 'ito-tcs', name: 'Tata Consultancy Services', url: 'https://www.tcs.com/', imageUrl: 'https://picsum.photos/seed/tcs-ito/600/400', imageHint: 'it services',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-tcs-quote', name: 'Full Service', description: 'Contact for end-to-end IT outsourcing.' }] }
            },
            { id: 'ito-infosys', name: 'Infosys', url: 'https://www.infosys.com/', imageUrl: 'https://picsum.photos/seed/infosys-ito/600/400', imageHint: 'digital transformation',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-infosys-quote', name: 'Cobalt Cloud', description: 'Contact for cloud outsourcing services.' }] }
            },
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
            seller: { id: `user-${provider.id}`, name: provider.name, avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'), isSeller: true },
            category: category.categoryName as Service['category'],
            imageUrl: provider.imageUrl,
            imageHint: provider.imageHint,
            keywords: categoryDetails[category.categoryName]?.keywords || [],
        };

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
                        title: `${provider.name} - ${tier.name}`,
                        description: tier.description || `Service package: ${tier.name} from ${provider.name}.`,
                        price: tier.price || 0,
                        rating: parseFloat(rating.toFixed(1)),
                        reviews: reviews,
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
                    title: `${provider.name} - ${tier.name}`,
                    description: tier.description || `Service package: ${tier.name} for ${provider.name}.`,
                    price: tier.price || 0,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                };
            });
        }
        
        // Fallback for providers without a detailed pricing structure (should not happen with new structure)
        const hash = simpleHash(provider.id);
        const rating = 4.0 + (Math.abs(hash % 10) / 10);
        const reviews = 50 + Math.abs(hash % 450);
        return {
            id: provider.id,
            ...baseService,
            title: provider.name,
            description: `Leading ${category.categoryName} solution from ${provider.name}.`,
            price: 0,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => a.title.localeCompare(b.title));
