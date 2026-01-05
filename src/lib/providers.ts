import type { Service } from './types';

export const highestRatedProviders = [
    {
        categoryName: "SD-WAN",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', price: 150, imageUrl: 'https://picsum.photos/seed/cisco-sdwan/600/400', imageHint: 'network router' },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', price: 130, imageUrl: 'https://picsum.photos/seed/fortinet-sdwan/600/400', imageHint: 'firewall security' },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', price: 160, imageUrl: 'https://picsum.photos/seed/paloalto-sdwan/600/400', imageHint: 'network security' },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', price: 145, imageUrl: 'https://picsum.photos/seed/vmware-sdwan/600/400', imageHint: 'cloud networking' },
        ]
    },
    {
        categoryName: "Data Center Services",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', price: 5000, imageUrl: 'https://picsum.photos/seed/equinix-dc/600/400', imageHint: 'server racks' },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', price: 4800, imageUrl: 'https://picsum.photos/seed/digital-realty-dc/600/400', imageHint: 'data center' },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', price: 1000, imageUrl: 'https://picsum.photos/seed/aws-cloud/600/400', imageHint: 'cloud infrastructure' },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', price: 1100, imageUrl: 'https://picsum.photos/seed/azure-cloud/600/400', imageHint: 'cloud platform' },
            { id: 'cloud-gcp', name: 'Google Cloud', url: 'https://cloud.google.com/', price: 1050, imageUrl: 'https://picsum.photos/seed/gcp-cloud/600/400', imageHint: 'cloud services' },
        ]
    },
    {
        categoryName: "Dedicated Internet Access",
        providers: [
            { id: 'dia-att', name: 'AT&T', url: 'https://www.business.att.com/products/att-dedicated-internet.html', price: 600, imageUrl: 'https://picsum.photos/seed/att-dia/600/400', imageHint: 'internet connection' },
            { id: 'dia-verizon', name: 'Verizon', url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', price: 650, imageUrl: 'https://picsum.photos/seed/verizon-dia/600/400', imageHint: 'fiber optic' },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', price: 100, imageUrl: 'https://picsum.photos/seed/comcast-bband/600/400', imageHint: 'broadband modem' },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', price: 50, imageUrl: 'https://picsum.photos/seed/tmobile-fwa/600/400', imageHint: '5g tower' },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', price: 25, imageUrl: 'https://picsum.photos/seed/ringcentral-voip/600/400', imageHint: 'office phone' },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', price: 15, imageUrl: 'https://picsum.photos/seed/msteams-voip/600/400', imageHint: 'video conference' },
        ]
    },
     {
        categoryName: "Contact Center",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', price: 100, imageUrl: 'https://picsum.photos/seed/nice-cc/600/400', imageHint: 'customer service' },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', price: 95, imageUrl: 'https://picsum.photos/seed/genesys-cc/600/400', imageHint: 'call center' },
        ]
    },
     {
        categoryName: "Cloud Security Services (SSE)",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', price: 50, imageUrl: 'https://picsum.photos/seed/zscaler-sse/600/400', imageHint: 'cloud protection' },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', price: 55, imageUrl: 'https://picsum.photos/seed/paloalto-sse/600/400', imageHint: 'cloud firewall' },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        providers: [
            { id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', price: 25, imageUrl: 'https://picsum.photos/seed/crowdstrike-mdr/600/400', imageHint: 'threat detection' },
            { id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', price: 30, imageUrl: 'https://picsum.photos/seed/redcanary-mdr/600/400', imageHint: 'security monitoring' },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        providers: [
            { id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', price: 40, imageUrl: 'https://picsum.photos/seed/paloalto-xdr/600/400', imageHint: 'cyber defense' },
            { id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', price: 45, imageUrl: 'https://picsum.photos/seed/crowdstrike-xdr/600/400', imageHint: 'security platform' },
        ]
    },
];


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

export const allGeneratedServices: Service[] = highestRatedProviders.flatMap(category => 
    category.providers.map(provider => {
        const hash = simpleHash(provider.id);
        const rating = 4.0 + (Math.abs(hash % 10) / 10); // Rating between 4.0 and 4.9
        const reviews = 50 + Math.abs(hash % 450); // Reviews between 50 and 499

        return {
            id: provider.id,
            seller: {
                id: `user-${provider.id}`,
                name: provider.name,
                avatarUrl: provider.imageUrl.replace('/600/400', '/100/100'),
                isSeller: true,
            },
            title: `${provider.name} ${category.categoryName}`,
            description: `Leading ${category.categoryName} solution from ${provider.name}, offering robust features and enterprise-grade performance. This service is designed to meet the dynamic needs of modern businesses, ensuring reliability and scalability.`,
            category: category.categoryName as Service['category'],
            price: provider.price,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
            imageUrl: provider.imageUrl,
            imageHint: provider.imageHint,
        };
    })
);

if (typeof window !== 'undefined') {
    (window as any).allGeneratedServices = allGeneratedServices;
}
