
import type { Service } from './types';
import { categoryDetails } from './category-data';

export const highestRatedProviders = [
    {
        categoryName: "SD-WAN",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', price: 150, imageUrl: 'https://picsum.photos/seed/cisco-sdwan/600/400', imageHint: 'network router' },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', price: 130, imageUrl: 'https://picsum.photos/seed/fortinet-sdwan/600/400', imageHint: 'firewall security' },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', price: 160, imageUrl: 'https://picsum.photos/seed/paloalto-sdwan/600/400', imageHint: 'network security' },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', price: 145, imageUrl: 'https://picsum.photos/seed/vmware-sdwan/600/400', imageHint: 'cloud networking' },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', price: 140, imageUrl: 'https://picsum.photos/seed/versa-sdwan/600/400', imageHint: 'secure network' },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', price: 155, imageUrl: 'https://picsum.photos/seed/aryaka-sdwan/600/400', imageHint: 'global network' },
            { id: 'sdwan-cato', name: 'Cato Networks', url: 'https://www.catonetworks.com/', price: 135, imageUrl: 'https://picsum.photos/seed/cato-sdwan/600/400', imageHint: 'sase platform' },
        ]
    },
    {
        categoryName: "Data Center Services",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', price: 5000, imageUrl: 'https://picsum.photos/seed/equinix-dc/600/400', imageHint: 'server racks' },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', price: 4800, imageUrl: 'https://picsum.photos/seed/digital-realty-dc/600/400', imageHint: 'data center' },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', price: 4700, imageUrl: 'https://picsum.photos/seed/cyxtera-dc/600/400', imageHint: 'colocation services' },
            { id: 'dc-ntt', name: 'NTT Global Data Centers', url: 'https://datacenter.hello.global.ntt/', price: 5100, imageUrl: 'https://picsum.photos/seed/ntt-dc/600/400', imageHint: 'global data' },
            { id: 'dc-coresite', name: 'CoreSite', url: 'https://www.coresite.com/', price: 4900, imageUrl: 'https://picsum.photos/seed/coresite-dc/600/400', imageHint: 'hybrid cloud' },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', price: 1000, imageUrl: 'https://picsum.photos/seed/aws-cloud/600/400', imageHint: 'cloud infrastructure' },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', price: 1100, imageUrl: 'https://picsum.photos/seed/azure-cloud/600/400', imageHint: 'cloud platform' },
            { id: 'cloud-gcp', name: 'Google Cloud', url: 'https://cloud.google.com/', price: 1050, imageUrl: 'https://picsum.photos/seed/gcp-cloud/600/400', imageHint: 'cloud services' },
            { id: 'cloud-oracle', name: 'Oracle Cloud Infrastructure', url: 'https://www.oracle.com/cloud/', price: 950, imageUrl: 'https://picsum.photos/seed/oracle-cloud/600/400', imageHint: 'enterprise cloud' },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', price: 980, imageUrl: 'https://picsum.photos/seed/ibm-cloud/600/400', imageHint: 'business cloud' },
            { id: 'cloud-alibaba', name: 'Alibaba Cloud', url: 'https://www.alibabacloud.com/', price: 900, imageUrl: 'https://picsum.photos/seed/alibaba-cloud/600/400', imageHint: 'asia cloud' },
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
                bandwidthOptions: [
                    { id: 'dia-att-100m', speed: '100 MB', price: 600 },
                    { id: 'dia-att-200m', speed: '200 MB', price: 800 },
                    { id: 'dia-att-500m', speed: '500 MB', price: 1200 },
                    { id: 'dia-att-1g', speed: '1 GB', price: 2000 },
                    { id: 'dia-att-2g', speed: '2 GB', price: 3500 },
                    { id: 'dia-att-10g', speed: '10 GB', price: 8000 },
                ]
            },
            { 
                id: 'dia-verizon', 
                name: 'Verizon', 
                url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', 
                imageUrl: 'https://picsum.photos/seed/verizon-dia/600/400', 
                imageHint: 'fiber optic',
                bandwidthOptions: [
                    { id: 'dia-verizon-100m', speed: '100 MB', price: 650 },
                    { id: 'dia-verizon-200m', speed: '200 MB', price: 850 },
                    { id: 'dia-verizon-500m', speed: '500 MB', price: 1300 },
                    { id: 'dia-verizon-1g', speed: '1 GB', price: 2100 },
                    { id: 'dia-verizon-2g', speed: '2 GB', price: 3800 },
                    { id: 'dia-verizon-10g', speed: '10 GB', price: 8500 },
                ]
            },
            { 
                id: 'dia-lumen', 
                name: 'Lumen', 
                url: 'https://www.lumen.com/en-us/internet/dedicated-internet-access.html', 
                imageUrl: 'https://picsum.photos/seed/lumen-dia/600/400', 
                imageHint: 'business internet',
                bandwidthOptions: [
                    { id: 'dia-lumen-100m', speed: '100 MB', price: 580 },
                    { id: 'dia-lumen-200m', speed: '200 MB', price: 780 },
                    { id: 'dia-lumen-500m', speed: '500 MB', price: 1150 },
                    { id: 'dia-lumen-1g', speed: '1 GB', price: 1900 },
                    { id: 'dia-lumen-2g', speed: '2 GB', price: 3300 },
                    { id: 'dia-lumen-10g', speed: '10 GB', price: 7800 },
                ]
            },
            { 
                id: 'dia-comcast', 
                name: 'Comcast Business', 
                url: 'https://business.comcast.com/learn/internet/dedicated-internet', 
                imageUrl: 'https://picsum.photos/seed/comcast-dia/600/400', 
                imageHint: 'enterprise internet',
                bandwidthOptions: [
                    { id: 'dia-comcast-100m', speed: '100 MB', price: 550 },
                    { id: 'dia-comcast-200m', speed: '200 MB', price: 750 },
                    { id: 'dia-comcast-500m', speed: '500 MB', price: 1100 },
                    { id: 'dia-comcast-1g', speed: '1 GB', price: 1800 },
                    { id: 'dia-comcast-2g', speed: '2 GB', price: 3200 },
                    { id: 'dia-comcast-10g', speed: '10 GB', price: 7500 },
                ]
            },
            { 
                id: 'dia-spectrum', 
                name: 'Spectrum Enterprise', 
                url: 'https://enterprise.spectrum.com/services/internet-data/fiber-internet-access.html', 
                imageUrl: 'https://picsum.photos/seed/spectrum-dia/600/400', 
                imageHint: 'dedicated fiber',
                bandwidthOptions: [
                    { id: 'dia-spectrum-100m', speed: '100 MB', price: 570 },
                    { id: 'dia-spectrum-200m', speed: '200 MB', price: 770 },
                    { id: 'dia-spectrum-500m', speed: '500 MB', price: 1120 },
                    { id: 'dia-spectrum-1g', speed: '1 GB', price: 1850 },
                    { id: 'dia-spectrum-2g', speed: '2 GB', price: 3250 },
                    { id: 'dia-spectrum-10g', speed: '10 GB', price: 7600 },
                ]
            },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', price: 100, imageUrl: 'https://picsum.photos/seed/comcast-bband/600/400', imageHint: 'broadband modem' },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', price: 50, imageUrl: 'https://picsum.photos/seed/tmobile-fwa/600/400', imageHint: '5g tower' },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/business/internet', price: 110, imageUrl: 'https://picsum.photos/seed/spectrum-bband/600/400', imageHint: 'business wifi' },
            { id: 'fwa-verizon-fwa', name: 'Verizon 5G Business Internet', url: 'https://www.verizon.com/business/products/networks/internet/5g-business-internet/', price: 70, imageUrl: 'https://picsum.photos/seed/verizon-fwa/600/400', imageHint: '5g internet' },
            { id: 'bband-cox', name: 'Cox Business', url: 'https://www.cox.com/business/internet.html', price: 105, imageUrl: 'https://picsum.photos/seed/cox-bband/600/400', imageHint: 'cable internet' },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', price: 25, imageUrl: 'https://picsum.photos/seed/ringcentral-voip/600/400', imageHint: 'office phone' },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', price: 15, imageUrl: 'https://picsum.photos/seed/msteams-voip/600/400', imageHint: 'video conference' },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', price: 22, imageUrl: 'https://picsum.photos/seed/nextiva-voip/600/400', imageHint: 'business communication' },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', price: 28, imageUrl: 'https://picsum.photos/seed/8x8-voip/600/400', imageHint: 'cloud communication' },
            { id: 'voip-vonage', name: 'Vonage', url: 'https://www.vonage.com/business/', price: 20, imageUrl: 'https://picsum.photos/seed/vonage-voip/600/400', imageHint: 'voip system' },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', price: 18, imageUrl: 'https://picsum.photos/seed/dialpad-voip/600/400', imageHint: 'ai phone' },
            { id: 'voip-zoom', name: 'Zoom Phone', url: 'https://zoom.us/phon-us', price: 17, imageUrl: 'https://picsum.photos/seed/zoom-voip/600/400', imageHint: 'video call' },
            { id: 'voip-goto', name: 'GoTo Connect', url: 'https://www.goto.com/connect', price: 24, imageUrl: 'https://picsum.photos/seed/goto-voip/600/400', imageHint: 'unified communications' }
        ]
    },
     {
        categoryName: "Contact Center",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', price: 100, imageUrl: 'https://picsum.photos/seed/nice-cc/600/400', imageHint: 'customer service' },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', price: 95, imageUrl: 'https://picsum.photos/seed/genesys-cc/600/400', imageHint: 'call center' },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', price: 110, imageUrl: 'https://picsum.photos/seed/five9-cc/600/400', imageHint: 'cloud contact' },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', price: 105, imageUrl: 'https://picsum.photos/seed/talkdesk-cc/600/400', imageHint: 'ai contact' },
            { id: 'cc-aws-connect', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', price: 80, imageUrl: 'https://picsum.photos/seed/aws-connect-cc/600/400', imageHint: 'cloud callcenter' },
            { id: 'cc-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/contact-center/overview.html', price: 120, imageUrl: 'https://picsum.photos/seed/ringcentral-cc/600/400', imageHint: 'omnichannel support' },
            { id: 'cc-twilio', name: 'Twilio Flex', url: 'https://www.twilio.com/flex', price: 150, imageUrl: 'https://picsum.photos/seed/twilio-cc/600/400', imageHint: 'api communication' },
            { id: 'cc-cisco-cc', name: 'Webex Contact Center', url: 'https://www.webex.com/contact-center.html', price: 130, imageUrl: 'https://picsum.photos/seed/cisco-cc/600/400', imageHint: 'collaborative contact' }
        ]
    },
     {
        categoryName: "Cloud Security Services (SSE)",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', price: 50, imageUrl: 'https://picsum.photos/seed/zscaler-sse/600/400', imageHint: 'cloud protection' },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', price: 55, imageUrl: 'https://picsum.photos/seed/paloalto-sse/600/400', imageHint: 'cloud firewall' },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/', price: 52, imageUrl: 'https://picsum.photos/seed/netskope-sse/600/400', imageHint: 'network visibility' },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', price: 48, imageUrl: 'https://picsum.photos/seed/cisco-umbrella-sse/600/400', imageHint: 'secure gateway' },
            { id: 'cloudsec-mcafee', name: 'McAfee Skyhigh', url: 'https://www.skyhighsecurity.com/', price: 45, imageUrl: 'https://picsum.photos/seed/mcafee-sse/600/400', imageHint: 'data security' },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        providers: [
            { 
                id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', imageUrl: 'https://picsum.photos/seed/crowdstrike-mdr/600/400', imageHint: 'threat detection',
                userOptions: [
                    { id: 'mdr-cs-50u', count: 50, unit: 'users', price: 1250 },
                    { id: 'mdr-cs-100u', count: 100, unit: 'users', price: 2400 },
                    { id: 'mdr-cs-500u', count: 500, unit: 'users', price: 11500 },
                    { id: 'mdr-cs-1000u', count: 1000, unit: 'users', price: 22000 },
                    { id: 'mdr-cs-5000u', count: 5000, unit: 'users', price: 100000 },
                ],
                dataOptions: [
                    { id: 'mdr-cs-1g', size: '1GB', price: 100 },
                    { id: 'mdr-cs-50g', size: '50GB', price: 4500 },
                    { id: 'mdr-cs-100g', size: '100GB', price: 8000 },
                    { id: 'mdr-cs-1t', size: '1TB', price: 75000 },
                    { id: 'mdr-cs-2t', size: '2TB', price: 140000 },
                ]
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', imageUrl: 'https://picsum.photos/seed/redcanary-mdr/600/400', imageHint: 'security monitoring',
                userOptions: [
                    { id: 'mdr-rc-50u', count: 50, unit: 'users', price: 1500 },
                    { id: 'mdr-rc-100u', count: 100, unit: 'users', price: 2900 },
                    { id: 'mdr-rc-500u', count: 500, unit: 'users', price: 14000 },
                    { id: 'mdr-rc-1000u', count: 1000, unit: 'users', price: 27000 },
                    { id: 'mdr-rc-5000u', count: 5000, unit: 'users', price: 125000 },
                ],
                dataOptions: [
                    { id: 'mdr-rc-1g', size: '1GB', price: 120 },
                    { id: 'mdr-rc-50g', size: '50GB', price: 5500 },
                    { id: 'mdr-rc-100g', size: '100GB', price: 10000 },
                    { id: 'mdr-rc-1t', size: '1TB', price: 95000 },
                    { id: 'mdr-rc-2t', size: '2TB', price: 180000 },
                ]
            },
            { 
                id: 'mdr-rapid7', name: 'Rapid7', url: 'https://www.rapid7.com/services/managed-detection-and-response/', imageUrl: 'https://picsum.photos/seed/rapid7-mdr/600/400', imageHint: 'incident response',
                userOptions: [
                    { id: 'mdr-r7-50u', count: 50, unit: 'users', price: 1400 },
                    { id: 'mdr-r7-100u', count: 100, unit: 'users', price: 2700 },
                    { id: 'mdr-r7-500u', count: 500, unit: 'users', price: 13000 },
                    { id: 'mdr-r7-1000u', count: 1000, unit: 'users', price: 25000 },
                    { id: 'mdr-r7-5000u', count: 5000, unit: 'users', price: 115000 },
                ],
                dataOptions: [
                    { id: 'mdr-r7-1g', size: '1GB', price: 110 },
                    { id: 'mdr-r7-50g', size: '50GB', price: 5000 },
                    { id: 'mdr-r7-100g', size: '100GB', price: 9000 },
                    { id: 'mdr-r7-1t', size: '1TB', price: 85000 },
                    { id: 'mdr-r7-2t', size: '2TB', price: 160000 },
                ]
            },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        providers: [
            { 
                id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', imageUrl: 'https://picsum.photos/seed/paloalto-xdr/600/400', imageHint: 'cyber defense',
                userOptions: [
                    { id: 'xdr-pa-50u', count: 50, unit: 'users', price: 2000 },
                    { id: 'xdr-pa-100u', count: 100, unit: 'users', price: 4000 },
                    { id: 'xdr-pa-500u', count: 500, unit: 'users', price: 18000 },
                    { id: 'xdr-pa-1000u', count: 1000, unit: 'users', price: 35000 },
                    { id: 'xdr-pa-5000u', count: 5000, unit: 'users', price: 150000 },
                ],
                dataOptions: [
                    { id: 'xdr-pa-1g', size: '1GB', price: 150 },
                    { id: 'xdr-pa-50g', size: '50GB', price: 6000 },
                    { id: 'xdr-pa-100g', size: '100GB', price: 11000 },
                    { id: 'xdr-pa-1t', size: '1TB', price: 100000 },
                    { id: 'xdr-pa-2t', size: '2TB', price: 190000 },
                ]
            },
            { 
                id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', imageUrl: 'https://picsum.photos/seed/crowdstrike-xdr/600/400', imageHint: 'security platform',
                userOptions: [
                    { id: 'xdr-cs-50u', count: 50, unit: 'users', price: 2250 },
                    { id: 'xdr-cs-100u', count: 100, unit: 'users', price: 4500 },
                    { id: 'xdr-cs-500u', count: 500, unit: 'users', price: 20250 },
                    { id: 'xdr-cs-1000u', count: 1000, unit: 'users', price: 39000 },
                    { id: 'xdr-cs-5000u', count: 5000, unit: 'users', price: 175000 },
                ],
                dataOptions: [
                    { id: 'xdr-cs-1g', size: '1GB', price: 160 },
                    { id: 'xdr-cs-50g', size: '50GB', price: 6500 },
                    { id: 'xdr-cs-100g', size: '100GB', price: 12000 },
                    { id: 'xdr-cs-1t', size: '1TB', price: 110000 },
                    { id: 'xdr-cs-2t', size: '2TB', price: 210000 },
                ]
            },
            { 
                id: 'xdr-microsoft', name: 'Microsoft 365 Defender', url: 'https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-365-defender', imageUrl: 'https://picsum.photos/seed/microsoft-xdr/600/400', imageHint: 'integrated defense',
                userOptions: [
                    { id: 'xdr-ms-50u', count: 50, unit: 'users', price: 1900 },
                    { id: 'xdr-ms-100u', count: 100, unit: 'users', price: 3800 },
                    { id: 'xdr-ms-500u', count: 500, unit: 'users', price: 17000 },
                    { id: 'xdr-ms-1000u', count: 1000, unit: 'users', price: 33000 },
                    { id: 'xdr-ms-5000u', count: 5000, unit: 'users', price: 145000 },
                ],
                dataOptions: [
                    { id: 'xdr-ms-1g', size: '1GB', price: 140 },
                    { id: 'xdr-ms-50g', size: '50GB', price: 5800 },
                    { id: 'xdr-ms-100g', size: '100GB', price: 10500 },
                    { id: 'xdr-ms-1t', size: '1TB', price: 98000 },
                    { id: 'xdr-ms-2t', size: '2TB', price: 185000 },
                ]
            },
            { 
                id: 'xdr-trellix', name: 'Trellix', url: 'https://www.trellix.com/en-us/platform/xdr.html', imageUrl: 'https://picsum.photos/seed/trellix-xdr/600/400', imageHint: 'living security',
                userOptions: [
                    { id: 'xdr-tr-50u', count: 50, unit: 'users', price: 2100 },
                    { id: 'xdr-tr-100u', count: 100, unit: 'users', price: 4200 },
                    { id: 'xdr-tr-500u', count: 500, unit: 'users', price: 19000 },
                    { id: 'xdr-tr-1000u', count: 1000, unit: 'users', price: 37000 },
                    { id: 'xdr-tr-5000u', count: 5000, unit: 'users', price: 165000 },
                ],
                dataOptions: [
                    { id: 'xdr-tr-1g', size: '1GB', price: 155 },
                    { id: 'xdr-tr-50g', size: '50GB', price: 6200 },
                    { id: 'xdr-tr-100g', size: '100GB', price: 11500 },
                    { id: 'xdr-tr-1t', size: '1TB', price: 105000 },
                    { id: 'xdr-tr-2t', size: '2TB', price: 200000 },
                ]
            },
            { 
                id: 'xdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/platform/singularity-xdr/', imageUrl: 'https://picsum.photos/seed/sentinelone-xdr/600/400', imageHint: 'ai cybersecurity',
                userOptions: [
                    { id: 'xdr-s1-50u', count: 50, unit: 'users', price: 2200 },
                    { id: 'xdr-s1-100u', count: 100, unit: 'users', price: 4400 },
                    { id: 'xdr-s1-500u', count: 500, unit: 'users', price: 20000 },
                    { id: 'xdr-s1-1000u', count: 1000, unit: 'users', price: 38500 },
                    { id: 'xdr-s1-5000u', count: 5000, unit: 'users', price: 170000 },
                ],
                dataOptions: [
                    { id: 'xdr-s1-1g', size: '1GB', price: 158 },
                    { id: 'xdr-s1-50g', size: '50GB', price: 6400 },
                    { id: 'xdr-s1-100g', size: '100GB', price: 11800 },
                    { id: 'xdr-s1-1t', size: '1TB', price: 108000 },
                    { id: 'xdr-s1-2t', size: '2TB', price: 205000 },
                ]
            },
        ]
    },
    {
        categoryName: "IT Support",
        providers: [
            { id: 'its-geeksquad', name: 'Geek Squad Business', url: 'https://www.bestbuy.com/site/business/geek-squad/pcmcat1523308293354.c', price: 50, imageUrl: 'https://picsum.photos/seed/geeksquad-its/600/400', imageHint: 'tech support' },
            { id: 'its-compucom', name: 'CompuCom', url: 'https://www.compucom.com/', price: 75, imageUrl: 'https://picsum.photos/seed/compucom-its/600/400', imageHint: 'managed it' },
            { id: 'its-rightsize', name: 'Rightsize Technology', url: 'https://www.rightsit.com/', price: 80, imageUrl: 'https://picsum.photos/seed/rightsize-its/600/400', imageHint: 'it solutions' },
            { id: 'its-fidelus', name: 'Fidelus', url: 'https://www.fidelus.com/', price: 90, imageUrl: 'https://picsum.photos/seed/fidelus-its/600/400', imageHint: 'business technology' },
            { id: 'its-itcubed', name: 'ITCubed', url: 'https://www.itcubed.com/', price: 65, imageUrl: 'https://picsum.photos/seed/itcubed-its/600/400', imageHint: 'it services' },
        ]
    },
    {
        categoryName: "Security Professional Services",
        providers: [
            { id: 'secpro-bishopfox', name: 'Bishop Fox', url: 'https://bishopfox.com/', price: 300, imageUrl: 'https://picsum.photos/seed/bishopfox-secpro/600/400', imageHint: 'security consulting' },
            { id: 'secpro-kudelski', name: 'Kudelski Security', url: 'https://www.kudelskisecurity.com/', price: 250, imageUrl: 'https://picsum.photos/seed/kudelski-secpro/600/400', imageHint: 'cybersecurity services' },
            { id: 'secpro-optiv', name: 'Optiv', url: 'https://www.optiv.com/', price: 275, imageUrl: 'https://picsum.photos/seed/optiv-secpro/600/400', imageHint: 'security solutions' },
            { id: 'secpro-guidepoint', name: 'GuidePoint Security', url: 'https://www.guidepointsecurity.com/', price: 280, imageUrl: 'https://picsum.photos/seed/guidepoint-secpro/600/400', imageHint: 'threat intelligence' },
        ]
    },
    {
        categoryName: "Data Analytics",
        providers: [
            { id: 'da-tableau', name: 'Tableau', url: 'https://www.tableau.com/', price: 70, imageUrl: 'https://picsum.photos/seed/tableau-da/600/400', imageHint: 'data visualization' },
            { id: 'da-powerbi', name: 'Microsoft Power BI', url: 'https://powerbi.microsoft.com/en-us/', price: 10, imageUrl: 'https://picsum.photos/seed/powerbi-da/600/400', imageHint: 'business analytics' },
            { id: 'da-qlik', name: 'Qlik', url: 'https://www.qlik.com/us/', price: 30, imageUrl: 'https://picsum.photos/seed/qlik-da/600/400', imageHint: 'data analytics' },
            { id: 'da-looker', name: 'Looker (Google)', url: 'https://looker.google.com/', price: 5000, imageUrl: 'https://picsum.photos/seed/looker-da/600/400', imageHint: 'business intelligence' },
        ]
    },
    {
        categoryName: "Mobile Development",
        providers: [
            { id: 'mob-fueled', name: 'Fueled', url: 'https://fueled.com/', price: 25000, imageUrl: 'https://picsum.photos/seed/fueled-mob/600/400', imageHint: 'app development' },
            { id: 'mob-utility', name: 'Utility', url: 'https://www.utility.com/', price: 20000, imageUrl: 'https://picsum.photos/seed/utility-mob/600/400', imageHint: 'mobile apps' },
            { id: 'mob-toptal', name: 'Toptal', url: 'https://www.toptal.com/', price: 80, imageUrl: 'https://picsum.photos/seed/toptal-mob/600/400', imageHint: 'freelance developer' },
            { id: 'mob-bluefountain', name: 'Blue Fountain Media', url: 'https://www.bluefountainmedia.com/', price: 30000, imageUrl: 'https://picsum.photos/seed/bluefountain-mob/600/400', imageHint: 'digital agency' },
        ]
    },
    {
        categoryName: "Mobile Device",
        providers: [
            { id: 'md-apple', name: 'Apple', url: 'https://www.apple.com/business/', price: 999, imageUrl: 'https://picsum.photos/seed/apple-md/600/400', imageHint: 'iphone business' },
            { id: 'md-samsung', name: 'Samsung', url: 'https://www.samsung.com/us/business/', price: 899, imageUrl: 'https://picsum.photos/seed/samsung-md/600/400', imageHint: 'galaxy phone' },
            { id: 'md-google', name: 'Google Pixel', url: 'https://pixel.google.com/business/', price: 799, imageUrl: 'https://picsum.photos/seed/pixel-md/600/400', imageHint: 'pixel phone' },
            { id: 'md-motorola', name: 'Motorola', url: 'https://www.motorola.com/us/business', price: 750, imageUrl: 'https://picsum.photos/seed/motorola-md/600/400', imageHint: 'motorola phone' }
        ]
    },
    {
        categoryName: "CPE",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/products/routers/index.html', price: 500, imageUrl: 'https://picsum.photos/seed/cisco-cpe/600/400', imageHint: 'network switch' },
            { id: 'cpe-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/products.html', price: 450, imageUrl: 'https://picsum.photos/seed/juniper-cpe/600/400', imageHint: 'enterprise router' },
            { id: 'cpe-arista', name: 'Arista', url: 'https://www.arista.com/en/products', price: 600, imageUrl: 'https://picsum.photos/seed/arista-cpe/600/400', imageHint: 'data switch' },
            { id: 'cpe-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/network-firewalls', price: 480, imageUrl: 'https://picsum.photos/seed/fortinet-cpe/600/400', imageHint: 'security firewall' },
            { id: 'cpe-adtran', name: 'Adtran', url: 'https://www.adtran.com/en/products-and-services/categories/access-and-aggregation/gateways-and-routers', price: 420, imageUrl: 'https://picsum.photos/seed/adtran-cpe/600/400', imageHint: 'network gateway' },
            { id: 'cpe-hp', name: 'HP (Aruba)', url: 'https://www.arubanetworks.com/products/switches/', price: 460, imageUrl: 'https://picsum.photos/seed/hp-cpe/600/400', imageHint: 'aruba switch' },
            { id: 'cpe-ibm', name: 'IBM', url: 'https://www.ibm.com/products/storage-networking-switches', price: 650, imageUrl: 'https://picsum.photos/seed/ibm-cpe/600/400', imageHint: 'storage network' },
            { id: 'cpe-cradlepoint', name: 'CradlePoint', url: 'https://cradlepoint.com/products/endpoints/', price: 550, imageUrl: 'https://picsum.photos/seed/cradlepoint-cpe/600/400', imageHint: 'wireless router' },
            { id: 'cpe-aruba', name: 'Aruba', url: 'https://www.arubanetworks.com/', price: 470, imageUrl: 'https://picsum.photos/seed/aruba-cpe/600/400', imageHint: 'networking solutions' },
        ]
    },
    {
        categoryName: "Mobile Device Management",
        providers: [
            { id: 'mdm-vmware-ws1', name: 'VMware Workspace ONE', url: 'https://www.vmware.com/products/workspace-one.html', price: 8, imageUrl: 'https://picsum.photos/seed/ws1-mdm/600/400', imageHint: 'digital workspace' },
            { id: 'mdm-ms-intune', name: 'Microsoft Intune', url: 'https://www.microsoft.com/en-us/security/business/microsoft-intune', price: 6, imageUrl: 'https://picsum.photos/seed/intune-mdm/600/400', imageHint: 'endpoint management' },
            { id: 'mdm-jamf', name: 'Jamf', url: 'https://www.jamf.com/', price: 7, imageUrl: 'https://picsum.photos/seed/jamf-mdm/600/400', imageHint: 'apple management' },
            { id: 'mdm-soti', name: 'SOTI', url: 'https://soti.net/products/soti-mobicontrol/', price: 5, imageUrl: 'https://picsum.photos/seed/soti-mdm/600/400', imageHint: 'mobile control' },
            { id: 'mdm-ibm-maas360', name: 'IBM Security MaaS360', url: 'https://www.ibm.com/products/maas360', price: 9, imageUrl: 'https://picsum.photos/seed/maas360-mdm/600/400', imageHint: 'unified endpoint' }
        ]
    },
    {
        categoryName: "Mobile Services",
        providers: [
            { id: 'mobs-verizon', name: 'Verizon Wireless', url: 'https://www.verizon.com/business/products/mobility/', price: 45, imageUrl: 'https://picsum.photos/seed/verizon-mobs/600/400', imageHint: 'wireless network' },
            { id: 'mobs-att', name: 'AT&T Business', url: 'https://www.business.att.com/products/wireless.html', price: 40, imageUrl: 'https://picsum.photos/seed/att-mobs/600/400', imageHint: 'mobile connection' },
            { id: 'mobs-tmobile', name: 'T-Mobile for Business', url: 'https://www.t-mobile.com/business', price: 35, imageUrl: 'https://picsum.photos/seed/tmobile-mobs/600/400', imageHint: '5g service' },
        ]
    },
    {
        categoryName: "Neo Cloud Providers",
        providers: [
            { id: 'neoc-vultr', name: 'Vultr', url: 'https://www.vultr.com/', price: 5, imageUrl: 'https://picsum.photos/seed/vultr-neoc/600/400', imageHint: 'cloud hosting' },
            { id: 'neoc-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', price: 6, imageUrl: 'https://picsum.photos/seed/digitalocean-neoc/600/400', imageHint: 'developer cloud' },
            { id: 'neoc-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', price: 5, imageUrl: 'https://picsum.photos/seed/linode-neoc/600/400', imageHint: 'linux servers' },
            { id: 'neoc-wasabi', name: 'Wasabi', url: 'https://wasabi.com/', price: 6, imageUrl: 'https://picsum.photos/seed/wasabi-neoc/600/400', imageHint: 'cloud storage' },
            { id: 'neoc-applied-digital', name: 'Applied Digital', url: 'https://applieddigital.com/', price: 7, imageUrl: 'https://picsum.photos/seed/app-digi/600/400', imageHint: 'digital infrastructure' },
            { id: 'neoc-nebius', name: 'Nebius', url: 'https://nebius.com/', price: 6, imageUrl: 'https://picsum.photos/seed/nebius/600/400', imageHint: 'ai cloud' },
            { id: 'neoc-lambda', name: 'Lambda', url: 'https://lambdalabs.com/', price: 8, imageUrl: 'https://picsum.photos/seed/lambda/600/400', imageHint: 'gpu cloud' },
            { id: 'neoc-coreweave', name: 'CoreWeave', url: 'https://www.coreweave.com/', price: 9, imageUrl: 'https://picsum.photos/seed/coreweave/600/400', imageHint: 'accelerated cloud' },
            { id: 'neoc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', price: 7, imageUrl: 'https://picsum.photos/seed/flexential/600/400', imageHint: 'hybrid it' },
        ]
    },
    {
        categoryName: "IT Outsourcing",
        providers: [
            { id: 'ito-ibm', name: 'IBM', url: 'https://www.ibm.com/services/it-outsourcing', price: 10000, imageUrl: 'https://picsum.photos/seed/ibm-ito/600/400', imageHint: 'global business' },
            { id: 'ito-tata', name: 'Tata Consultancy Services', url: 'https://www.tcs.com/', price: 8000, imageUrl: 'https://picsum.photos/seed/tata-ito/600/400', imageHint: 'it consulting' },
            { id: 'ito-wipro', name: 'Wipro', url: 'https://www.wipro.com/', price: 7500, imageUrl: 'https://picsum.photos/seed/wipro-ito/600/400', imageHint: 'technology services' },
            { id: 'ito-accenture', name: 'Accenture', url: 'https://www.accenture.com/us-en/services/technology/it-outsourcing', price: 12000, imageUrl: 'https://picsum.photos/seed/accenture-ito/600/400', imageHint: 'business consulting' },
            { id: 'ito-capgemini', name: 'Capgemini', url: 'https://www.capgemini.com/services/it-outsourcing/', price: 9000, imageUrl: 'https://picsum.photos/seed/capgemini-ito/600/400', imageHint: 'digital transformation' },
            { id: 'ito-infosys', name: 'Infosys', url: 'https://www.infosys.com/services/it-outsourcing.html', price: 8500, imageUrl: 'https://picsum.photos/seed/infosys-ito/600/400', imageHint: 'next-generation digital' },
            { id: 'ito-hcl', name: 'HCLTech', url: 'https://www.hcltech.com/it-outsourcing', price: 7000, imageUrl: 'https://picsum.photos/seed/hcl-ito/600/400', imageHint: 'engineering services' },
            { id: 'ito-cognizant', name: 'Cognizant', url: 'https://www.cognizant.com/us/en/services/it-outsourcing', price: 9500, imageUrl: 'https://picsum.photos/seed/cognizant-ito/600/400', imageHint: 'modern business' },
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
        if (provider.bandwidthOptions) {
            return provider.bandwidthOptions.map((option: any) => {
                const hash = simpleHash(option.id);
                const rating = 4.0 + (Math.abs(hash % 10) / 10);
                const reviews = 50 + Math.abs(hash % 450);
                const title = `${provider.name} - ${option.speed}`;

                return {
                    id: option.id,
                    seller: { id: `user-${provider.id}`, name: provider.name, avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'), isSeller: true },
                    title: title,
                    description: `High-performance, dedicated internet access at ${option.speed} from ${provider.name}.`,
                    category: category.categoryName as Service['category'],
                    price: option.price,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    imageUrl: provider.imageUrl,
                    imageHint: provider.imageHint,
                    keywords: categoryDetails[category.categoryName]?.keywords || [],
                };
            });
        }
        if (provider.userOptions || provider.dataOptions) {
            const userServices = (provider.userOptions || []).map((option: any) => {
                const hash = simpleHash(option.id);
                const rating = 4.2 + (Math.abs(hash % 8) / 10);
                const reviews = 80 + Math.abs(hash % 300);
                const title = `${provider.name} - ${option.count} ${option.unit}`;
                return {
                    id: option.id,
                    seller: { id: `user-${provider.id}`, name: provider.name, avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'), isSeller: true },
                    title: title,
                    description: `${category.categoryName} service for ${option.count} ${option.unit} by ${provider.name}.`,
                    category: category.categoryName as Service['category'],
                    price: option.price,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    imageUrl: provider.imageUrl,
                    imageHint: provider.imageHint,
                    keywords: categoryDetails[category.categoryName]?.keywords || [],
                };
            });
            const dataServices = (provider.dataOptions || []).map((option: any) => {
                 const hash = simpleHash(option.id);
                const rating = 4.1 + (Math.abs(hash % 9) / 10);
                const reviews = 60 + Math.abs(hash % 400);
                const title = `${provider.name} - ${option.size} Data`;
                 return {
                    id: option.id,
                    seller: { id: `user-${provider.id}`, name: provider.name, avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'), isSeller: true },
                    title: title,
                    description: `${category.categoryName} service with ${option.size} data retention by ${provider.name}.`,
                    category: category.categoryName as Service['category'],
                    price: option.price,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    imageUrl: provider.imageUrl,
                    imageHint: provider.imageHint,
                    keywords: categoryDetails[category.categoryName]?.keywords || [],
                };
            });
            return [...userServices, ...dataServices];
        }

        const hash = simpleHash(provider.id);
        const rating = 4.0 + (Math.abs(hash % 10) / 10);
        const reviews = 50 + Math.abs(hash % 450);
        
        return {
            id: provider.id,
            seller: { id: `user-${provider.id}`, name: provider.name, avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'), isSeller: true },
            title: provider.name,
            description: `Leading ${category.categoryName} solution from ${provider.name}, offering robust features and enterprise-grade performance. This service is designed to meet the dynamic needs of modern businesses, ensuring reliability and scalability.`,
            category: category.categoryName as Service['category'],
            price: provider.price || 0,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
            imageUrl: provider.imageUrl,
            imageHint: provider.imageHint,
            keywords: categoryDetails[category.categoryName]?.keywords || [],
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => a.title.localeCompare(b.title));
