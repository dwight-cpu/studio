
import type { Service } from './types';
import { categoryDetails } from './category-data';

const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const highestRatedProviders = [
    {
        categoryName: "Audio Visual",
        categoryIcon: "Headset",
        providers: [
            {
                id: 'av-avi-spl', name: 'AVI-SPL', url: 'https://www.avispl.com/', logoPath: 'companies/avi-spl/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-avispl-quote', name: 'AV Integration Services', description: 'Design, integration, and support for complex audio-visual systems. Ideal for enterprise boardrooms, collaboration spaces, and digital signage networks. Contact for a solution tailored to your specific environment and needs.' }] }
            },
            {
                id: 'av-diversified', name: 'Diversified', url: 'https://www.diversifiedus.com/', logoPath: 'companies/diversified/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-diversified-quote', name: 'AV Solutions', description: 'Comprehensive AV solutions including design, deployment, and managed services for corporate, education, and live event venues. Specialists in large-scale digital media deployments.' }] }
            },
            {
                id: 'av-crestron', name: 'Crestron', url: 'https://www.crestron.com/', logoPath: 'companies/crestron/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-crestron-quote', name: 'AV Control Systems', description: 'Unified control systems for lighting, shades, audio, and video. Pricing and installation through certified dealers for both commercial and residential applications.' }] }
            },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        categoryIcon: "Signal",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-comcast-100', name: 'Business Internet 100', price: 100, description: '100 Mbps download speed suitable for small businesses with moderate internet usage, including email, web browsing, and point-of-sale systems.' },
                { id: 'bband-comcast-300', name: 'Business Internet 300', price: 150, description: '300 Mbps download speed for businesses with multiple users, supporting video conferencing, cloud applications, and larger file transfers.' },
                { id: 'bband-comcast-600', name: 'Business Internet 600', price: 200, description: '600 Mbps download speed ideal for businesses with high-bandwidth needs like frequent cloud backups, HD video streaming, and guest Wi-Fi networks.' },
              ]}
            },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/', logoPath: 'companies/t-mobile-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-tmobile-unlimited', name: '5G Business Unlimited', price: 50, description: 'Unlimited 5G internet designed for business use, offering a reliable, high-speed connection without data caps. Ideal for primary or backup connectivity.' },
                { id: 'fwa-tmobile-ultra', name: '5G Business Ultra', price: 70, description: 'Ultra-fast 5G business internet with higher priority data, suitable for businesses that require maximum speed and performance for critical applications.' },
              ]}
            },
            { id: 'fwa-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-verizon-100', name: '100 Mbps Plan', price: 69, description: '100 Mbps 5G fixed wireless access with guaranteed speeds, perfect for small offices and retail locations.' },
                { id: 'fwa-verizon-200', name: '200 Mbps Plan', price: 99, description: '200 Mbps 5G fixed wireless access, providing ample bandwidth for cloud applications and collaboration tools in a mid-sized office.' },
                { id: 'fwa-verizon-400', name: '400 Mbps Plan', price: 199, description: '400 Mbps 5G fixed wireless access for businesses with demanding applications, large file transfers, and a high number of connected devices.' },
              ]}
            },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/', logoPath: 'companies/spectrum-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-spectrum-300', name: 'Business Internet 300', price: 65, description: '300 Mbps broadband internet for businesses requiring reliable high-speed connectivity for daily operations.' },
                { id: 'bband-spectrum-600', name: 'Business Internet 600', price: 125, description: '600 Mbps broadband internet to support cloud-heavy operations and multiple high-bandwidth users.' },
                { id: 'bband-spectrum-1g', name: 'Business Internet 1 Gig', price: 185, description: '1 Gbps broadband internet for enterprise-level performance, supporting data-intensive applications and large teams.' },
              ]}
            },
            { id: 'bband-cox', name: 'Cox Business', url: 'https://www.cox.com/business/', logoPath: 'companies/cox-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-cox-100', name: 'Business Internet 100', price: 90, description: '100 Mbps broadband internet with reliable service and support for small businesses.' },
                { id: 'bband-cox-250', name: 'Business Internet 250', price: 140, description: '250 Mbps broadband for growing businesses that need more power for cloud apps and video conferencing.' },
                { id: 'bband-cox-500', name: 'Business Internet 500', price: 190, description: '500 Mbps broadband providing robust performance for businesses with heavy internet usage.' },
              ]}
            },
            { id: 'fwa-att', name: 'AT&T Business', url: 'https://www.att.com/', logoPath: 'companies/att-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-att-50', name: 'Business Internet 50', price: 60, description: '50 Mbps fixed wireless access for reliable connectivity in areas where wired options are limited.' },
                { id: 'fwa-att-100', name: 'Business Internet 100', price: 80, description: '100 Mbps fixed wireless access offering higher speeds for business-critical applications over a wireless connection.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Cloud Solutions",
        categoryIcon: "Cloud",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', logoPath: 'companies/amazon-web-services/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-aws-quote', name: 'Pay-As-You-Go', description: 'Comprehensive suite of cloud services. Pricing is usage-based across services like EC2 (compute), S3 (storage), and RDS (database). Ideal for scalable and flexible infrastructure.' }] }
            },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', logoPath: 'companies/microsoft-azure/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-azure-quote', name: 'Pay-As-You-Go', description: 'Microsoft\'s cloud platform offering a wide range of services. Pricing is based on consumption of VMs, Storage, and SQL Database. Strong hybrid cloud capabilities.' }] }
            },
            { id: 'cloud-gcp', name: 'Google Cloud Platform', url: 'https://cloud.google.com/', logoPath: 'companies/google-cloud-platform/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-gcp-quote', name: 'Pay-As-You-Go', description: 'Google\'s cloud infrastructure, known for its strength in data analytics, machine learning, and networking. Pricing is usage-based for services like Compute Engine and BigQuery.' }] }
            },
            { id: 'cloud-oracle', name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud/', logoPath: 'companies/oracle-cloud/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-oracle-quote', name: 'Pay-As-You-Go', description: 'Oracle\'s enterprise-focused cloud (OCI) offering high-performance compute, storage, and database services. Often competitive for database and enterprise application workloads.' }] }
            },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', logoPath: 'companies/ibm-cloud/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-ibm-quote', name: 'Pay-As-You-Go', description: 'IBM\'s cloud platform with a strong focus on hybrid cloud, AI, and enterprise solutions. Offers VPC, Bare Metal servers, and Watson AI services.' }] }
            },
            { id: 'cloud-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', logoPath: 'companies/digitalocean/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'cloud-do-droplet-basic', name: 'Basic Droplet', price: 5, description: 'Simple, fast, and affordable virtual machines for developers and startups. Predictable pricing starting at $5/month.' },
                  { id: 'cloud-do-droplet-premium', name: 'Premium Droplet', price: 6, description: 'Virtual machines with faster CPUs and NVMe SSDs for performance-intensive applications. Starting at $6/month.' },
                  { id: 'cloud-do-k8s', name: 'Kubernetes', price: 12, description: 'Managed Kubernetes service to easily deploy and scale containerized applications. Starts at $12/month per node.' },
              ]}
            },
            { id: 'cloud-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', logoPath: 'companies/linode/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-linode-shared', name: 'Shared CPU', price: 5, description: 'Cost-effective shared CPU instances for a wide range of applications, from development to production. Starting at $5/month.' },
                { id: 'cloud-linode-dedicated', name: 'Dedicated CPU', price: 36, description: 'Dedicated CPU instances for consistent performance, ideal for CPU-intensive workloads like CI/CD, video encoding, and machine learning. Starting at $36/month.' },
              ]}
            },
             { id: 'cloud-vultr', name: 'Vultr', url: 'https://www.vultr.com/', logoPath: 'companies/vultr/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-vultr-compute', name: 'Cloud Compute', price: 6, description: 'High-performance compute instances with a global footprint, available in various configurations to fit your needs. Starting at $6/month.' },
                { id: 'cloud-vultr-bare-metal', name: 'Bare Metal', price: 120, description: 'Dedicated, non-virtualized servers for maximum performance and control, ideal for large-scale databases and applications. Starting at $120/month.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Cloud Security Services (SSE)",
        categoryIcon: "Shield",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/', logoPath: 'companies/zscaler/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-zscaler-pro', name: 'Professional', price: 50, description: 'Zscaler\'s core cloud security service for secure internet and SaaS access, providing threat protection and policy control for professional environments.' },
                { id: 'cs-zscaler-bus', name: 'Business', price: 75, description: 'Enhanced cloud security for businesses, including advanced threat protection, data loss prevention (DLP), and CASB functionality.' },
                { id: 'cs-zscaler-ent', name: 'Enterprise', price: 100, description: 'Comprehensive enterprise-grade security with full ZTNA, advanced analytics, and forensic capabilities for large organizations.' },
              ]}
            },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-pa-pro', name: 'Professional', price: 55, description: 'Prisma Access Professional provides unified security for branch and mobile users, with firewall-as-a-service and threat prevention.' },
                { id: 'cs-pa-bus', name: 'Business', price: 80, description: 'Prisma Access Business adds ZTNA 2.0 capabilities, advanced threat intelligence, and more granular policy control for growing businesses.' },
                { id: 'cs-pa-ent', name: 'Enterprise', price: 110, description: 'The complete Prisma Access suite for enterprises, offering maximum security, visibility, and control across the entire network.' },
              ]}
            },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/', logoPath: 'companies/netskope/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-netskope-quote', name: 'Custom Quote', description: 'Netskope\'s Security Service Edge (SSE) platform, offering integrated CASB, SWG, and ZTNA. Contact for a tailored quote based on users and data.' }] }
            },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', logoPath: 'companies/cisco-umbrella/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-cisco-dns', name: 'DNS Security Essentials', price: 2.70, description: 'Fundamental security at the DNS layer to block malicious domains, phishing, and malware before a connection is ever made.' },
                { id: 'cs-cisco-sig', name: 'SIG Essentials', price: 5.40, description: 'Secure Internet Gateway (SIG) Essentials combines DNS security with a secure web gateway, cloud-delivered firewall, and CASB for comprehensive protection.' },
              ]}
            },
            { id: 'cloudsec-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/', logoPath: 'companies/forcepoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-forcepoint-quote', name: 'Custom Quote', description: 'Data-first SASE platform that combines user and data protection for dynamic risk-based security. Contact for tailored pricing.' }] }
            },
            { id: 'cloudsec-iboss', name: 'iboss', url: 'https://www.iboss.com/', logoPath: 'companies/iboss/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-iboss-quote', name: 'Custom Quote', description: 'Containerized SSE platform for granular control over security policies and data routing. Contact for a quote based on your specific requirements.' }] }
            },
            { id: 'cloudsec-fortinet-sse', name: 'Fortinet SSE', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-fortinet-quote', name: 'Custom Quote', description: 'Fortinet\'s comprehensive SSE solution integrating ZTNA, SWG, and CASB with a single agent and management console. Contact for unified pricing.' }] }
            },
            { id: 'cloudsec-skyhigh-sse', name: 'Skyhigh Security', url: 'https://www.skyhighsecurity.com/', logoPath: 'companies/skyhigh-security/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-skyhigh-quote', name: 'Custom Quote', description: 'Data-aware SSE portfolio that protects data across the web, cloud, and private applications. Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "Contact Center",
        categoryIcon: "Headset",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/', logoPath: 'companies/nice/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-nice-essentials', name: 'Essentials', price: 90, description: 'A foundational cloud contact center solution with omnichannel routing, IVR, and standard reporting for small to mid-sized teams.' },
                { id: 'cc-nice-advanced', name: 'Advanced', price: 110, description: 'Includes all Essentials features plus workforce optimization (WFO), performance management, and quality management tools.' },
                { id: 'cc-nice-complete', name: 'Complete', price: 130, description: 'The full suite, adding advanced analytics, customer journey orchestration, and proactive outreach capabilities for enterprise needs.' },
              ]}
            },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/', logoPath: 'companies/genesys/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-genesys-1', name: 'Cloud CX 1', price: 75, description: 'Voice-centric contact center with IVR, call recording, and basic reporting. Ideal for teams focused on voice interactions.' },
                { id: 'cc-genesys-2', name: 'Cloud CX 2', price: 110, description: 'Omnichannel solution adding email, chat, and SMS channels, plus AI-powered agent assistance and quality management.' },
                { id: 'cc-genesys-3', name: 'Cloud CX 3', price: 140, description: 'Advanced omnichannel suite with workforce engagement management, predictive engagement, and extensive customization options.' },
              ]}
            },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', logoPath: 'companies/talkdesk/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-talkdesk-essentials', name: 'CX Cloud Essentials', price: 75, description: 'An all-in-one contact center solution for small businesses with essential voice, IVR, and reporting features.' },
                { id: 'cc-talkdesk-elevate', name: 'CX Cloud Elevate', price: 95, description: 'Adds omnichannel support, virtual agent, and screen recording to the Essentials package for growing businesses.' },
                { id: 'cc-talkdesk-elite', name: 'CX Cloud Elite', price: 125, description: 'The most advanced offering with workforce management, quality management, and advanced reporting for large teams.' },
              ]}
            },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', logoPath: 'companies/five9/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-five9-core', name: 'Core', price: 149, description: 'Core package including essential voice and IVR capabilities for a complete contact center solution.' },
                { id: 'cc-five9-premium', name: 'Premium', price: 169, description: 'Premium package with added omnichannel features like email, chat, and social media integration.' },
                { id: 'cc-five9-optimum', name: 'Optimum', price: 199, description: 'Optimum package with advanced features such as workforce management and interaction analytics.' },
              ]}
            },
            { id: 'cc-aws', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', logoPath: 'companies/amazon-connect/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-aws-quote', name: 'Pay-per-use', description: 'A highly flexible, usage-based cloud contact center. Pay only for the time agents are active and the telephony services used. Contact for detailed pricing.' }] }
            },
            { id: 'cc-8x8', name: '8x8 Contact Center', url: 'https://www.8x8.com/', logoPath: 'companies/8x8/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-8x8-x6', name: 'X6', price: 85, description: 'Voice-focused contact center integrated with 8x8\'s UCaaS platform, including skills-based routing and analytics.' },
                { id: 'cc-8x8-x7', name: 'X7', price: 110, description: 'Omnichannel contact center adding chat, email, and social media channels, plus co-browsing and quality management.' },
                { id: 'cc-8x8-x8', name: 'X8', price: 140, description: 'Advanced suite with workforce management, speech analytics, and deeper CRM integrations for enterprise use.' },
              ]}
            },
            { id: 'cc-ringcentral', name: 'RingCentral Contact Center', url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-ringcentral-quote', name: 'Custom Packages', description: 'Highly customizable contact center solutions that integrate deeply with RingCentral MVP. Contact for a quote based on required features and agent count.' }] }
            },
            { id: 'cc-dialpad', name: 'Dialpad Contact Center', url: 'https://www.dialpad.com/', logoPath: 'companies/dialpad/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-dialpad-pro', name: 'Pro', price: 80, description: 'AI-powered contact center with omnichannel support, real-time agent assists, and integrations. Requires a minimum of 3 agents.' },
                { id: 'cc-dialpad-ent', name: 'Enterprise', price: 150, description: 'Enterprise plan with unlimited contact centers, advanced analytics, and guaranteed uptime SLAs. Requires a minimum of 50 agents.' },
              ]}
            },
            { id: 'cc-zoom', name: 'Zoom', url: 'https://zoom.us/', logoPath: 'companies/zoom/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'cc-zoom-standard', name: 'Contact Center', price: 69, description: 'An omnichannel contact center solution that combines voice, video, chat, and SMS, fully integrated with the Zoom ecosystem.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Contact Center AI",
        categoryIcon: "Bot",
        providers: [
            {
                id: 'cc-ai-yellow-ai',
                name: 'Yellow.ai',
                url: 'https://yellow.ai/',
                logoPath: 'companies/yellow-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-yellow-quote', name: 'Enterprise Conversational AI', description: 'End-to-end customer and employee experience automation platform powered by generative AI. Contact for a custom enterprise quote.' }] }
            },
            {
                id: 'cc-ai-observe-ai',
                name: 'Observe.AI',
                url: 'https://www.observe.ai/',
                logoPath: 'companies/observe-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-observe-quote', name: 'AI-Powered Conversation Intelligence', description: 'Conversation intelligence platform for contact centers to improve agent performance, compliance, and customer experience. Contact for pricing.' }] }
            },
            {
                id: 'cc-ai-kore-ai',
                name: 'Kore.ai',
                url: 'https://kore.ai/',
                logoPath: 'companies/kore-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-kore-quote', name: 'Experience Optimization Platform', description: 'Enterprise-grade conversational AI platform for building and deploying intelligent virtual assistants for customers and employees. Contact for a quote.' }] }
            },
        ]
    },
    {
        categoryName: "CPE",
        categoryIcon: "Router",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cisco-quote', name: 'Hardware Quote', description: 'Industry-leading routers, switches, and firewalls for enterprise networks. Contact a Cisco partner for pricing on specific models and licensing.' }] }
            },
            { id: 'cpe-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-juniper-quote', name: 'Hardware Quote', description: 'High-performance networking hardware, including the MX and SRX series for routing and security. Contact a Juniper partner for pricing.' }] }
            },
            { id: 'cpe-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-fortinet-quote', name: 'FortiGate Hardware', description: 'Secure networking appliances that combine firewall, SD-WAN, and routing capabilities. Contact a Fortinet partner for appliance and subscription pricing.' }] }
            },
            { id: 'cpe-adtran', name: 'Adtran', url: 'https://www.adtran.com/', logoPath: 'companies/adtran/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-adtran-quote', name: 'Hardware Quote', description: 'A broad portfolio of networking equipment including routers, switches, and optical networking terminals (ONTs). Contact for pricing.' }] }
            },
            { id: 'cpe-aruba', name: 'Aruba (HPE)', url: 'https://www.arubanetworks.com/', logoPath: 'companies/aruba/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-aruba-quote', name: 'Hardware Quote', description: 'Leading provider of Wi-Fi access points, switches, and SD-Branch solutions for secure, intelligent edge networks. Contact an Aruba partner for pricing.' }] }
            },
            { id: 'cpe-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', logoPath: 'companies/versa-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-versa-quote', name: 'Versa CSG', description: 'Versa Cloud Secure Gateways (CSG) are enterprise-class appliances for Secure SD-WAN. Contact for pricing on hardware and software tiers.' }] }
            },
            { id: 'cpe-cradlepoint', name: 'Cradlepoint', url: 'https://cradlepoint.com/', logoPath: 'companies/cradlepoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cradlepoint-quote', name: 'Wireless WAN Edge', description: 'Cellular-first edge routers and adapters for 5G/LTE connectivity in branch, mobile, and IoT applications. Contact for hardware and NetCloud service plans.' }] }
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
                url: 'https://www.salesforce.com/', logoPath: 'companies/salesforce/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-sf-essentials', name: 'Sales Essentials', price: 25, description: 'Out-of-the-box CRM for up to 10 users. Perfect for small businesses needing sales automation and lead management.' },
                    { id: 'crm-sf-professional', name: 'Professional', price: 75, description: 'A complete CRM for teams of any size, with forecasting, customizable dashboards, and robust sales tools.' },
                    { id: 'crm-sf-enterprise', name: 'Enterprise', price: 150, description: 'Deeply customizable sales CRM with workflow automation, advanced reporting, and API access for large businesses.' },
                ]}
            },
            {
                id: 'crm-hubspot',
                name: 'HubSpot',
                url: 'https://www.hubspot.com/', logoPath: 'companies/hubspot/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-hubspot-starter', name: 'Starter', price: 45, description: 'All-in-one platform for marketing, sales, and service with essential tools for growing businesses. Price is for 2 users.' },
                    { id: 'crm-hubspot-pro', name: 'Professional', price: 800, description: 'Advanced automation, reporting, and customization for teams looking to scale their operations. Price is for 5 users.' },
                ]}
            },
            {
                id: 'crm-zoho',
                name: 'Zoho CRM',
                url: 'https://www.zoho.com/crm/', logoPath: 'companies/zoho-crm/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-zoho-standard', name: 'Standard', price: 14, description: 'Solid CRM with scoring rules, workflows, and multiple pipelines, ideal for SMBs.' },
                    { id: 'crm-zoho-pro', name: 'Professional', price: 23, description: 'Includes everything in Standard plus real-time customer notifications, process management, and inventory management.' },
                    { id: 'crm-zoho-enterprise', name: 'Enterprise', price: 40, description: 'AI-powered assistant, advanced customization, and multi-user portals for enterprise-level needs.' },
                ]}
            },
            {
                id: 'crm-msdynamics',
                name: 'Microsoft Dynamics 365',
                url: 'https://dynamics.microsoft.com/', logoPath: 'companies/microsoft-dynamics-365/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-ms-sales-pro', name: 'Sales Professional', price: 65, description: 'Core sales force automation with deep Outlook and Teams integration for businesses invested in the Microsoft ecosystem.' },
                    { id: 'crm-ms-sales-ent', name: 'Sales Enterprise', price: 95, description: 'Adds contextual insights, sales playbooks, and extensive customization for a full-fledged enterprise sales solution.' },
                ]}
            },
            {
                id: 'crm-freshworks',
                name: 'Freshworks',
                url: 'https://www.freshworks.com/crm/', logoPath: 'companies/freshworks/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-fresh-growth', name: 'Growth', price: 29, description: 'CRM for growing teams with visual sales pipeline, AI-powered contacts, and built-in phone and email.' },
                    { id: 'crm-fresh-pro', name: 'Pro', price: 69, description: 'Adds advanced reporting, multiple sales pipelines, and AI-based deal insights for scaling teams.' },
                    { id: 'crm-fresh-ent', name: 'Enterprise', price: 125, description: 'Enterprise-level CRM with custom modules, advanced governance, and a dedicated account manager.' },
                ]}
            },
            {
                id: 'crm-oracle-netsuite',
                name: 'Oracle NetSuite CRM',
                url: 'https://www.netsuite.com/', logoPath: 'companies/oracle-netsuite-crm/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'crm-netsuite-quote', name: 'NetSuite CRM', description: 'A comprehensive CRM solution that is fully integrated with NetSuite\'s ERP, providing a 360-degree view of the customer. Contact for custom pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Data Analytics",
        categoryIcon: "BarChart",
        providers: [
            { id: 'da-tableau', name: 'Tableau (Salesforce)', url: 'https://www.tableau.com/', logoPath: 'companies/tableau/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-tableau-creator', name: 'Creator', price: 70, description: 'Full-featured license for analysts and power users who create data sources and visualizations.' },
                { id: 'da-tableau-explorer', name: 'Explorer', price: 35, description: 'For users who need to explore existing data sources and create their own dashboards from them.' },
                { id: 'da-tableau-viewer', name: 'Viewer', price: 12, description: 'For users who primarily consume and interact with existing dashboards and reports.' },
              ]}
            },
            { id: 'da-powerbi', name: 'Microsoft Power BI', url: 'https://powerbi.microsoft.com/', logoPath: 'companies/microsoft-power-bi/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-pbi-pro', name: 'Pro', price: 10, description: 'Standard license for individual users to create and share reports and dashboards.' },
                { id: 'da-pbi-ppu', name: 'Premium Per User', price: 20, description: 'Includes all Pro features plus access to premium capabilities like larger data models and paginated reports.' },
              ]}
            },
            { id: 'da-qlik', name: 'Qlik', url: 'https://www.qlik.com/', logoPath: 'companies/qlik/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-qlik-bus', name: 'Business', price: 30, description: 'A complete SaaS solution for data analytics, allowing teams to create and share interactive data applications.' },
                { id: 'da-qlik-ent', name: 'Enterprise SaaS', price: 70, description: 'For large-scale enterprise deployments, offering advanced governance, scalability, and integration capabilities.' },
              ]}
            },
            { id: 'da-looker', name: 'Looker (Google)', url: 'https://cloud.google.com/looker', logoPath: 'companies/looker/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-looker-quote', name: 'Custom Platform', description: 'Data platform that provides powerful data modeling (LookML) and embedded analytics. Contact for custom pricing based on instance size and user types.' }] }
            },
            { id: 'da-domo', name: 'Domo', url: 'https://www.domo.com/', logoPath: 'companies/domo/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-domo-quote', name: 'Enterprise Platform', description: 'End-to-end cloud BI platform with strong data integration and visualization capabilities. Contact for consumption-based pricing.' }] }
            },
            { id: 'da-thoughtspot', name: 'ThoughtSpot', url: 'https://www.thoughtspot.com/', logoPath: 'companies/thoughtspot/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-thoughtspot-quote', name: 'AI-Powered Analytics', description: 'Search and AI-driven analytics platform that allows users to get insights using natural language. Contact for usage-based pricing.' }] }
            },
            { id: 'da-microstrategy', name: 'MicroStrategy', url: 'https://www.microstrategy.com/', logoPath: 'companies/microstrategy/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-microstrategy-quote', name: 'Enterprise Analytics', description: 'A comprehensive enterprise analytics platform with a focus on HyperIntelligence and federated analytics. Contact for detailed pricing.' }] }
            },
            { id: 'da-alteryx', name: 'Alteryx', url: 'https://www.alteryx.com/', logoPath: 'companies/alteryx/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-alteryx-designer', name: 'Designer', price: 5195, description: 'Powerful data prep, blending, and analytics tool for analysts. Priced per user, per year.' },
                { id: 'da-alteryx-server', name: 'Server', price: 0, description: 'Scales and automates analytical processes developed in Designer. Contact for server pricing.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Data Center Services",
        categoryIcon: "Server",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/', logoPath: 'companies/equinix/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-equinix-quote', name: 'Custom Quote', description: 'Global leader in colocation and interconnection. Contact for custom pricing on rack space, power, and access to a rich ecosystem of network and cloud providers.' }] }
            },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/', logoPath: 'companies/digital-realty/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-digital-realty-quote', name: 'Custom Quote', description: 'Extensive global portfolio of data centers offering colocation, interconnection, and hybrid cloud solutions. Contact for a customized quote.' }] }
            },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', logoPath: 'companies/cyxtera/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyxtera-quote', name: 'Colocation Quote', description: 'Provides retail colocation and interconnection services with a focus on enterprise needs. Contact for custom colocation solutions.' }] }
            },
            { id: 'dc-coresite', name: 'CoreSite', url: 'https://www.coresite.com/', logoPath: 'companies/coresite/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-coresite-quote', name: 'Custom Quote', description: 'Network-dense data centers in key US markets, ideal for cloud and enterprise customers needing high-performance connectivity. Contact for pricing.' }] }
            },
            { id: 'dc-qts', name: 'QTS', url: 'https://www.qtsdatacenters.com/', logoPath: 'companies/qts/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-qts-quote', name: 'Hybrid Colocation', description: 'Offers a range of data center solutions from wholesale to hybrid colocation, with a strong focus on sustainability and security. Contact for scalable solutions.' }] }
            },
            { id: 'dc-cyrusone', name: 'CyrusOne', url: 'https://cyrusone.com/', logoPath: 'companies/cyrusone/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyrusone-quote', name: 'Enterprise Quote', description: 'Specializes in enterprise-class data center colocation services, offering reliability and scalability for large deployments. Contact for enterprise services.' }] }
            },
            { id: 'dc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', logoPath: 'companies/flexential/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-flexential-quote', name: 'Custom Quote', description: 'Provides a portfolio of hybrid IT solutions including colocation, cloud, and connectivity. Contact for a quote tailored to your hybrid needs.' }] }
            },
            { id: 'dc-tierpoint', name: 'TierPoint', url: 'https://www.tierpoint.com/', logoPath: 'companies/tierpoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-tierpoint-quote', name: 'Custom Quote', description: 'Offers a comprehensive suite of IT infrastructure services, including colocation, cloud, and disaster recovery. Contact for hybrid IT and data center services.' }] }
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
                url: 'https://www.att.com/', logoPath: 'companies/att/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-att-100m', name: '100 Mbps', price: 600, description: '100 Mbps symmetrical dedicated internet access over fiber, ideal for businesses needing reliable, high-performance connectivity with an SLA.' },
                    { id: 'dia-att-200m', name: '200 Mbps', price: 800, description: '200 Mbps symmetrical dedicated internet for businesses with growing bandwidth demands for cloud applications and VoIP.' },
                    { id: 'dia-att-500m', name: '500 Mbps', price: 1200, description: '500 Mbps symmetrical dedicated internet supporting data-heavy operations, multiple locations, and business-critical systems.' },
                    { id: 'dia-att-1g', name: '1 Gbps', price: 2000, description: '1 Gbps symmetrical dedicated internet, providing enterprise-grade speed and reliability for large offices and data-intensive workloads.' },
                    { id: 'dia-att-2g', name: '2 Gbps', price: 3500, description: '2 Gbps symmetrical dedicated fiber connection for organizations with very high bandwidth requirements.' },
                    { id: 'dia-att-10g', name: '10 Gbps', price: 8000, description: '10 Gbps symmetrical fiber for the most demanding enterprise applications, data centers, and campus environments.' },
                ]}
            },
            { 
                id: 'dia-verizon', 
                name: 'Verizon', 
                url: 'https://www.verizon.com/', logoPath: 'companies/verizon/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-verizon-100m', name: '100 Mbps', price: 650, description: '100 Mbps symmetrical dedicated internet access providing reliable, high-speed connectivity for business operations.' },
                    { id: 'dia-verizon-200m', name: '200 Mbps', price: 850, description: '200 Mbps symmetrical connection to support growing cloud and application needs.' },
                    { id: 'dia-verizon-500m', name: '500 Mbps', price: 1300, description: '500 Mbps dedicated fiber internet for businesses with significant data and user demands.' },
                    { id: 'dia-verizon-1g', name: '1 Gbps', price: 2100, description: '1 Gbps dedicated internet for enterprise-level performance and mission-critical reliability.' },
                    { id: 'dia-verizon-2g', name: '2 Gbps', price: 3800, description: '2 Gbps dedicated bandwidth for large enterprises and data-heavy environments.' },
                    { id: 'dia-verizon-10g', name: '10 Gbps', price: 8500, description: '10 Gbps dedicated connection for the highest level of performance and scalability.' },
                ]}
            },
            { 
                id: 'dia-lumen', 
                name: 'Lumen', 
                url: 'https://www.lumen.com/', logoPath: 'companies/lumen/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-lumen-100m', name: '100 Mbps', price: 580, description: '100 Mbps dedicated internet access with a strong SLA, connecting businesses to Lumen\'s extensive global fiber network.' },
                    { id: 'dia-lumen-200m', name: '200 Mbps', price: 780, description: '200 Mbps symmetrical internet for businesses needing faster speeds for cloud access and collaboration.' },
                    { id: 'dia-lumen-500m', name: '500 Mbps', price: 1150, description: '500 Mbps high-performance internet for organizations with demanding applications and high user counts.' },
                    { id: 'dia-lumen-1g', name: '1 Gbps', price: 1900, description: '1 Gbps dedicated internet service providing robust and scalable connectivity for enterprise needs.' },
                    { id: 'dia-lumen-2g', name: '2 Gbps', price: 3400, description: '2 Gbps connection for very large data transfers and high-performance computing needs.' },
                    { id: 'dia-lumen-10g', name: '10 Gbps', price: 7800, description: '10 Gbps enterprise-grade connection for the most demanding network environments.' },
                ]}
            },
            { 
                id: 'dia-comcast', 
                name: 'Comcast Business', 
                url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-comcast-100m', name: '100 Mbps', price: 620, description: '100 Mbps dedicated fiber internet access with symmetrical speeds and a reliable SLA.' },
                    { id: 'dia-comcast-200m', name: '200 Mbps', price: 820, description: '200 Mbps dedicated fiber for businesses needing more capacity for their daily operations.' },
                    { id: 'dia-comcast-500m', name: '500 Mbps', price: 1250, description: '500 Mbps dedicated internet to power cloud applications, video conferencing, and large file transfers.' },
                    { id: 'dia-comcast-1g', name: '1 Gbps', price: 2050, description: '1 Gbps fiber connectivity for enterprise businesses requiring high-speed, reliable internet.' },
                    { id: 'dia-comcast-2g', name: '2 Gbps', price: 3600, description: '2 Gbps high-capacity internet for businesses with substantial bandwidth needs.' },
                    { id: 'dia-comcast-10g', name: '10 Gbps', price: 8200, description: '10 Gbps of dedicated bandwidth for large enterprises and campus networks.' },
                ]}
            },
            { 
                id: 'dia-spectrum', 
                name: 'Spectrum Enterprise', 
                url: 'https://enterprise.spectrum.com/', logoPath: 'companies/spectrum-enterprise/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-spectrum-100m', name: '100 Mbps', price: 630, description: '100 Mbps dedicated internet access with guaranteed symmetrical speeds for business-critical applications.' },
                    { id: 'dia-spectrum-200m', name: '200 Mbps', price: 830, description: '200 Mbps DIA for businesses that need higher bandwidth for their operations.' },
                    { id: 'dia-spectrum-500m', name: '500 Mbps', price: 1275, description: '500 Mbps DIA providing robust connectivity for mid-sized to large businesses.' },
                    { id: 'dia-spectrum-1g', name: '1 Gbps', price: 2075, description: '1 Gbps dedicated fiber internet for enterprise-grade performance and reliability.' },
                    { id: 'dia-spectrum-2g', name: '2 Gbps', price: 3650, description: '2 Gbps symmetrical bandwidth for organizations with intensive data requirements.' },
                    { id: 'dia-spectrum-10g', name: '10 Gbps', price: 8300, description: '10 Gbps fiber connectivity for the largest enterprises and most demanding applications.' },
                ]}
            },
             { 
                id: 'dia-cox', 
                name: 'Cox Business', 
                url: 'https://www.cox.com/business/', logoPath: 'companies/cox-business/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-cox-100m', name: '100 Mbps', price: 610, description: '100 Mbps dedicated internet providing consistent, symmetrical speeds for small to mid-sized businesses.' },
                    { id: 'dia-cox-200m', name: '200 Mbps', price: 810, description: '200 Mbps dedicated bandwidth to support more users and more demanding applications.' },
                    { id: 'dia-cox-500m', name: '500 Mbps', price: 1225, description: '500 Mbps fiber internet for businesses with high-volume data needs.' },
                    { id: 'dia-cox-1g', name: '1 Gbps', price: 2025, description: '1 Gbps dedicated internet for enterprise-level speed and performance.' },
                    { id: 'dia-cox-2g', name: '2 Gbps', price: 3550, description: '2 Gbps high-capacity dedicated internet for large-scale business operations.' },
                    { id: 'dia-cox-10g', name: '10 Gbps', price: 8100, description: '10 Gbps of dedicated fiber internet for the most extreme bandwidth needs.' },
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
                url: 'https://www.netsuite.com/', logoPath: 'companies/oracle-netsuite/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-netsuite-quote', name: 'NetSuite ERP', description: 'The leading cloud ERP solution for financials, inventory, and more. Pricing is based on a subscription model tailored to company size and modules. Contact for a quote.' }] }
            },
            {
                id: 'erp-sap-s4hana',
                name: 'SAP S/4HANA Cloud',
                url: 'https://www.sap.com/', logoPath: 'companies/sap/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-sap-quote', name: 'S/4HANA Cloud', description: 'SAP\'s intelligent ERP solution for large enterprises, available in public and private cloud editions. Contact for custom pricing based on deployment and usage.' }] }
            },
            {
                id: 'erp-ms-business-central',
                name: 'Microsoft Dynamics 365 Business Central',
                url: 'https://dynamics.microsoft.com/', logoPath: 'companies/microsoft-dynamics-365/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'erp-ms-essentials', name: 'Essentials', price: 70, description: 'Comprehensive business management for SMBs, covering financials, sales, service, and operations.' },
                    { id: 'erp-ms-premium', name: 'Premium', price: 100, description: 'Includes all Essentials features plus manufacturing and service order management for more complex operations.' },
                ]}
            },
            {
                id: 'erp-infor',
                name: 'Infor CloudSuite',
                url: 'https://www.infor.com/', logoPath: 'companies/infor/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-infor-quote', name: 'Infor CloudSuite', description: 'Industry-specific cloud ERP solutions for manufacturing, distribution, and service industries. Contact for pricing tailored to your industry.' }] }
            },
            {
                id: 'erp-acumatica',
                name: 'Acumatica',
                url: 'https://www.acumatica.com/', logoPath: 'companies/acumatica/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-acumatica-quote', name: 'Acumatica Cloud ERP', description: 'A flexible and mobile-friendly cloud ERP. Pricing is uniquely based on resource consumption, not per user, making it scalable. Contact for details.' }] }
            },
            {
                id: 'erp-epicor',
                name: 'Epicor',
                url: 'https://www.epicor.com/', logoPath: 'companies/epicor/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-epicor-quote', name: 'Kinetic ERP', description: 'ERP solution built for manufacturers, offering deep industry-specific functionality. Available in cloud or on-premises. Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        categoryIcon: "ShieldCheck",
        providers: [
            { 
                id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-pa-50u', name: '50 Users', price: 2000, description: 'Cortex XDR Prevent for 50 users, offering next-gen antivirus and endpoint protection.' },
                        { id: 'xdr-pa-100u', name: '100 Users', price: 4000, description: 'Cortex XDR Prevent for 100 users, providing foundational endpoint security and threat prevention.' },
                        { id: 'xdr-pa-500u', name: '500 Users', price: 18000, description: 'Cortex XDR Pro per endpoint for 500 users, adding detection, response, and AI-driven analytics.' },
                        { id: 'xdr-pa-1000u', name: '1000 Users', price: 35000, description: 'Cortex XDR Pro per endpoint for 1000 users, for comprehensive enterprise-wide visibility and response.' },
                        { id: 'xdr-pa-5000u', name: '5000 Users', price: 150000, description: 'Large-scale deployment of Cortex XDR Pro for 5000 users, with volume discounts.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-pa-1g', name: '1GB Data', price: 150, description: 'Cortex XDR Cloud per GB for 1GB of data, for cloud-native detection and response.' },
                        { id: 'xdr-pa-50g', name: '50GB Data', price: 6000, description: 'Cortex XDR Cloud for 50GB of data, for organizations with growing cloud footprints.' },
                        { id: 'xdr-pa-100g', name: '100GB Data', price: 11000, description: 'Cortex XDR Cloud for 100GB, providing deep visibility into cloud workloads and services.' },
                        { id: 'xdr-pa-1t', name: '1TB Data', price: 100000, description: 'Cortex XDR Cloud for 1TB, for large-scale cloud environments requiring extensive data analysis.' },
                        { id: 'xdr-pa-2t', name: '2TB Data', price: 190000, description: 'Massive-scale data ingestion for Cortex XDR Cloud at 2TB, for the largest and most complex cloud deployments.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/', logoPath: 'companies/crowdstrike/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-cs-50u', name: '50 Users', price: 2250, description: 'Falcon Enterprise for 50 users, delivering EDR and integrated threat intelligence.' },
                        { id: 'xdr-cs-100u', name: '100 Users', price: 4500, description: 'Falcon Enterprise for 100 users, providing comprehensive endpoint detection and response.' },
                        { id: 'xdr-cs-500u', name: '500 Users', price: 20250, description: 'Falcon Elite for 500 users, adding managed threat hunting for proactive security.' },
                        { id: 'xdr-cs-1000u', name: '1000 Users', price: 39000, description: 'Falcon Elite for 1000 users, with expert-driven threat hunting at scale.' },
                        { id: 'xdr-cs-5000u', name: '5000 Users', price: 175000, description: 'Large-scale Falcon Elite deployment for 5000 users, offering maximum protection.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-cs-1g', name: '1GB Data', price: 160, description: 'LogScale Community Edition for up to 1GB/day of log data ingestion.' },
                        { id: 'xdr-cs-50g', name: '50GB Data', price: 6500, description: 'LogScale Enterprise for 50GB/day, enabling centralized logging and threat hunting.' },
                        { id: 'xdr-cs-100g', name: '100GB Data', price: 12000, description: 'LogScale Enterprise for 100GB/day, for organizations with significant log volumes.' },
                        { id: 'xdr-cs-1t', name: '1TB Data', price: 110000, description: 'LogScale Enterprise for 1TB/day, for large-scale security data lake and analysis.' },
                        { id: 'xdr-cs-2t', name: '2TB Data', price: 210000, description: 'LogScale Enterprise for 2TB/day, for massive data ingestion and real-time threat detection.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/', logoPath: 'companies/sentinelone/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-sentinelone-quote', name: 'Singularity Platform', description: 'An autonomous XDR platform that unifies prevention, detection, and response across endpoints, cloud, and identity. Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-cybereason', name: 'Cybereason', url: 'https://www.cybereason.com/', logoPath: 'companies/cybereason/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-cybereason-quote', name: 'Defense Platform', description: 'Operation-centric XDR that correlates activities across the entire IT stack to deliver a full attack story. Contact for pricing.' }] }
            },
            { 
                id: 'xdr-microsoft', name: 'Microsoft 365 Defender', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-ms-e5', name: 'Microsoft 365 E5', price: 57, description: 'The full M365 suite, including Defender for Endpoint, Office 365, and Identity, providing an integrated XDR experience.' },
                    { id: 'xdr-ms-e5sec', name: 'E5 Security Add-on', price: 12, description: 'Adds Microsoft\'s advanced security capabilities, including XDR, to an existing M365 E3 license.' },
                ]}
            },
            { 
                id: 'xdr-trellix', name: 'Trellix', url: 'https://www.trellix.com/', logoPath: 'companies/trellix/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-trellix-quote', name: 'XDR Platform', description: 'A "living security" platform that adapts to threats by unifying endpoint, network, and cloud security data. Contact for pricing.' }] }
            },
            {
                id: 'xdr-fortinet', name: 'Fortinet FortiXDR', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-fortinet-quote', name: 'FortiXDR', description: 'An AI-powered XDR solution that automates investigation and response across the Fortinet Security Fabric. Contact for a custom quote.' }] }
            },
            { 
                id: 'xdr-sophos', name: 'Sophos Intercept X', url: 'https://www.sophos.com/', logoPath: 'companies/sophos/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-sophos-adv', name: 'Intercept X Advanced', price: 28, description: 'Next-gen endpoint protection with AI-driven threat analysis and anti-ransomware capabilities. Priced per user, per year.' },
                    { id: 'xdr-sophos-xdr', name: 'Intercept X with XDR', price: 45, description: 'Adds powerful XDR capabilities, allowing you to hunt for threats across endpoint, server, firewall, and email data. Priced per user, per year.' },
                ]}
            },
        ]
    },
    {
        categoryName: "Firewall",
        categoryIcon: "Flame",
        providers: [
            { id: 'fw-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-paloalto-quote', name: 'PA-Series', description: 'Next-Generation Firewalls (NGFWs) that provide superior visibility and control over network traffic. Contact a partner for hardware and subscription pricing.' }] }
            },
            { id: 'fw-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-fortinet-quote', name: 'FortiGate', description: 'High-performance NGFWs that form the core of the Fortinet Security Fabric, offering integrated security capabilities. Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-cisco-quote', name: 'Secure Firewall', description: 'Cisco\'s line of NGFWs (formerly Firepower) that provide comprehensive threat defense. Contact a Cisco partner for hardware and licensing costs.' }] }
            },
            { id: 'fw-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-juniper-quote', name: 'SRX Series', description: 'High-performance security gateways that deliver security services for campus, branch, and data center environments. Contact for hardware and service pricing.' }] }
            },
            { id: 'fw-checkpoint', name: 'Check Point', url: 'https://www.checkpoint.com/', logoPath: 'companies/check-point/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-checkpoint-quote', name: 'Quantum NGFW', description: 'A range of security gateways that provide advanced threat prevention and unified security management. Contact for hardware and subscription pricing.' }] }
            },
            { id: 'fw-watchguard', name: 'WatchGuard', url: 'https://www.watchguard.com/', logoPath: 'companies/watchguard/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-watchguard-quote', name: 'Firebox', description: 'Unified Threat Management (UTM) and NGFW appliances designed for SMBs and distributed enterprises. Contact a partner for hardware and service bundles.' }] }
            },
            { id: 'fw-sonicwall', name: 'SonicWall', url: 'https://www.sonicwall.com/', logoPath: 'companies/sonicwall/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-sonicwall-quote', name: 'TZ/NSa/NSp Series', description: 'A broad range of firewalls from entry-level to high-end, providing advanced threat protection for various business sizes. Contact for pricing.' }] }
            },
        ]
    },
    {
        categoryName: "IT Outsourcing",
        categoryIcon: "Globe",
        providers: [
            { id: 'ito-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', logoPath: 'companies/bennett-thrasher/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-bt-quote', name: 'Technology Services', description: 'Offers a range of technology advisory and outsourcing services, including cybersecurity, risk management, and IT compliance. Contact for custom service packages.' }] }
            },
            { id: 'ito-ibm', name: 'IBM', url: 'https://www.ibm.com/', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-ibm-quote', name: 'Custom Solution', description: 'Global leader in IT outsourcing, providing managed infrastructure, application management, and business process services. Contact for a custom enterprise solution.' }] }
            },
            { id: 'ito-accenture', name: 'Accenture', url: 'https://www.accenture.com/', logoPath: 'companies/accenture/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-accenture-quote', name: 'Custom Solution', description: 'Provides a broad range of services in strategy, consulting, digital, technology, and operations. Contact for a tailored managed services quote.' }] }
            },
            { id: 'ito-dxc', name: 'DXC Technology', url: 'https://dxc.com/', logoPath: 'companies/dxc-technology/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-dxc-quote', name: 'Application Services', description: 'Specializes in modernizing mainstream IT and deploying digital solutions at scale. Contact for a quote on application and infrastructure services.' }] }
            },
            { id: 'ito-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/', logoPath: 'companies/rackspace-technology/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-rackspace-quote', name: 'Managed Services', description: 'Multicloud solutions expert providing managed services for AWS, Azure, GCP, and private clouds. Contact for a custom support and management quote.' }] }
            },
            { id: 'ito-insight', name: 'Insight', url: 'https://www.insight.com/', logoPath: 'companies/insight/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-insight-quote', name: 'Managed Services', description: 'Provides a range of managed services including cloud, data center, and workplace solutions. Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "IT Support",
        categoryIcon: "Wrench",
        providers: [
            { id: 'its-geeksquad', name: 'Geek Squad Business', url: 'https://www.bestbuy.com/business', logoPath: 'companies/geek-squad/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'its-gs-basic', name: 'Basic Support', price: 50, description: 'Provides remote IT support for troubleshooting, device setup, and software installation for small businesses.' },
                  { id: 'its-gs-advanced', name: 'Advanced Support', price: 75, description: 'Includes on-site support options in addition to remote assistance, for more complex hardware and network issues.' },
                  { id: 'its-gs-premium', name: 'Premium 24/7 Support', price: 100, description: 'Offers 24/7 remote and on-site support with proactive monitoring and a dedicated account advisor for business-critical needs.' },
              ]}
            },
            { id: 'its-compucom', name: 'CompuCom', url: 'https://www.compucom.com/', logoPath: 'companies/compucom/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'its-compucom-desktop', name: 'Per Desktop', price: 70, description: 'Managed IT support service on a per-desktop basis, including helpdesk, patching, and security management.' },
                  { id: 'its-compucom-server', name: 'Per Server', price: 200, description: 'Comprehensive server management including monitoring, maintenance, and administration to ensure uptime and performance.' },
              ]}
            },
            { id: 'its-cdw', name: 'CDW', url: 'https://www.cdw.com/', logoPath: 'companies/cdw/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-cdw-quote', name: 'Managed Services', description: 'Tailored IT support packages including helpdesk, managed security, and infrastructure management for mid-to-large enterprises. Contact for a custom quote.' }] }
            },
            { id: 'its-insight', name: 'Insight', url: 'https://www.insight.com/', logoPath: 'companies/insight/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-insight-quote', name: 'Managed Workplace', description: 'End-user support services, device lifecycle management, and helpdesk solutions designed to improve productivity. Contact for pricing.' }] }
            },
            { id: 'its-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/', logoPath: 'companies/rackspace-technology/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-rackspace-quote', name: 'Managed Services', description: 'Expert support for cloud and data center environments, specializing in AWS, Azure, and GCP. Contact for a custom support package.' }] }
            },
            { id: 'its-connectwise', name: 'ConnectWise', url: 'https://www.connectwise.com/', logoPath: 'companies/connectwise/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-connectwise-quote', name: 'IT Nation', description: 'ConnectWise provides software and services to a vast network of Managed Service Providers (MSPs). Connect with an IT Nation partner for support services.' }] }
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
                        { id: 'mdr-cs-50u', name: '50 Users', price: 1250, description: 'Falcon Complete for 50 users, providing 24/7 expert-driven threat monitoring, hunting, and remediation.' },
                        { id: 'mdr-cs-100u', name: '100 Users', price: 2400, description: 'Falcon Complete for 100 users, scaling managed detection and response for growing businesses.' },
                        { id: 'mdr-cs-500u', name: '500 Users', price: 11500, description: 'Falcon Complete for 500 users, offering comprehensive MDR across a larger organization.' },
                        { id: 'mdr-cs-1000u', name: '1000 Users', price: 22000, description: 'Falcon Complete for 1000 users, for enterprise-wide, fully managed security operations.' },
                        { id: 'mdr-cs-5000u', name: '5000 Users', price: 100000, description: 'Large-scale deployment of Falcon Complete for 5000 users with dedicated experts.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-cs-1g', name: '1GB Data', price: 100, description: 'MDR service priced per GB for log data analysis, starting at 1GB per day.' },
                        { id: 'mdr-cs-50g', name: '50GB Data', price: 4500, description: 'MDR for 50GB/day of log data, enabling threat hunting across broader datasets.' },
                        { id: 'mdr-cs-100g', name: '100GB Data', price: 8000, description: 'MDR for 100GB/day, for organizations with significant security telemetry.' },
                        { id: 'mdr-cs-1t', name: '1TB Data', price: 75000, description: 'MDR for 1TB/day of log data, for large enterprises with extensive logging.' },
                        { id: 'mdr-cs-2t', name: '2TB Data', price: 140000, description: 'MDR for 2TB/day, for massive-scale data analysis and threat hunting.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/', logoPath: 'companies/red-canary/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-rc-50u', name: '50 Users', price: 1500, description: 'Managed Detection and Response for 50 endpoints, including 24/7 threat monitoring and investigation.' },
                        { id: 'mdr-rc-100u', name: '100 Users', price: 2900, description: 'MDR for 100 endpoints, providing expert-led threat hunting and guided response.' },
                        { id: 'mdr-rc-500u', name: '500 Users', price: 14000, description: 'MDR for 500 endpoints, scaling to protect mid-sized organizations from advanced threats.' },
                        { id: 'mdr-rc-1000u', name: '1000 Users', price: 27000, description: 'MDR for 1000 endpoints, for enterprise-level security with detailed reporting and analysis.' },
                        { id: 'mdr-rc-5000u', name: '5000 Users', price: 125000, description: 'Large-scale MDR for 5000 endpoints, with dedicated threat hunters and customized playbooks.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-rc-1g', name: '1GB Data', price: 120, description: 'Cloud-native MDR for security data lakes, starting at 1GB per day.' },
                        { id: 'mdr-rc-50g', name: '50GB Data', price: 5500, description: 'MDR for 50GB/day of cloud and security data.' },
                        { id: 'mdr-rc-100g', name: '100GB Data', price: 10000, description: 'MDR for 100GB/day, enabling threat detection across extensive cloud environments.' },
                        { id: 'mdr-rc-1t', name: '1TB Data', price: 95000, description: 'MDR for 1TB/day, for large-scale cloud-native threat hunting.' },
                        { id: 'mdr-rc-2t', name: '2TB Data', price: 180000, description: 'MDR for 2TB/day, for organizations with massive security data volumes.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-arcticwolf', name: 'Arctic Wolf', url: 'https://arcticwolf.com/', logoPath: 'companies/arctic-wolf/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-arcticwolf-quote', name: 'Custom Quote', description: 'Provides a security operations solution delivered by a concierge security team. Contact for pricing tailored to your environment and risk profile.' }] }
            },
            { 
                id: 'mdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/', logoPath: 'companies/sophos/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-sophos-bus', name: 'Business', price: 40, description: 'Sophos MTR Essentials provides 24/7 expert-led threat hunting, investigation, and response for businesses.' },
                    { id: 'mdr-sophos-ent', name: 'Enterprise', price: 65, description: 'Sophos MTR Advanced includes all Essentials features plus proactive threat hunting and enhanced telemetry for enterprises.' },
                ]}
            },
            { 
                id: 'mdr-rapid7', name: 'Rapid7', url: 'https://www.rapid7.com/', logoPath: 'companies/rapid7/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-rapid7-quote', name: 'Custom Quote', description: 'Offers MDR services with 24/7 monitoring, threat hunting, and incident response, powered by the Insight platform. Contact for endpoint-based pricing.' }] }
            },
            { 
                id: 'mdr-secureworks', name: 'Secureworks', url: 'https://www.secureworks.com/', logoPath: 'companies/secureworks/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-secureworks-quote', name: 'Custom Quote', description: 'Provides Taegis ManagedXDR, a managed XDR service that combines a powerful security platform with 24/7 expert monitoring. Contact for pricing.' }] }
            },
            { 
                id: 'mdr-huntress', name: 'Huntress', url: 'https://www.huntress.com/', logoPath: 'companies/huntress/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-huntress-essentials', name: 'Essentials', price: 4, description: 'Core MDR service focused on persistent footholds and ransomware canaries for SMBs.' },
                    { id: 'mdr-huntress-advanced', name: 'Advanced', price: 6, description: 'Adds managed antivirus and host isolation for more comprehensive endpoint protection.' },
                    { id: 'mdr-huntress-complete', name: 'Complete', price: 8, description: 'The full suite, including external reconnaissance and managed security awareness training.' },
                ]}
            },
            { 
                id: 'mdr-esentire', name: 'eSentire', url: 'https://www.esentire.com/', logoPath: 'companies/esentire/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-esentire-quote', name: 'Custom Quote', description: 'Provides MDR through its Atlas XDR platform, combining AI and human expertise to protect against advanced threats. Contact for pricing.' }] }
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
                url: 'https://www.continuant.com/', logoPath: 'companies/continuant/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-continuant-quote', name: 'Managed Voice Services', description: 'Specializes in managing and supporting multi-vendor unified communications and AV systems, including legacy PBX hardware. Contact for a custom support contract.' }] }
            },
            {
                id: 'mpbx-weareaura',
                name: 'Aura',
                url: 'https://weareaura.com/', logoPath: 'companies/aura/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-aura-quote', name: 'Unified Communications', description: 'Global managed service provider for unified communications, specializing in large, complex enterprise voice deployments. Contact for a tailored solution.' }] }
            },
            {
                id: 'mpbx-nextiva',
                name: 'Nextiva',
                url: 'https://www.nextiva.com/', logoPath: 'companies/nextiva/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-nextiva-essential', name: 'Managed Essential', price: 30, description: 'A fully managed cloud PBX with unlimited calling, auto-attendant, and voicemail-to-email for a complete business phone solution.' },
                    { id: 'mpbx-nextiva-pro', name: 'Managed Professional', price: 35, description: 'Adds conference calling, mobile app integration, and advanced call management features for professional teams.' },
                    { id: 'mpbx-nextiva-enterprise', name: 'Managed Enterprise', price: 45, description: 'Includes call recording, voice analytics, and CRM integrations for a feature-rich, enterprise-grade managed voice experience.' },
                ]}
            },
            {
                id: 'mpbx-ringcentral',
                name: 'RingCentral',
                url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-rc-core', name: 'Managed Core', price: 28, description: 'RingCentral\'s core MVP plan with managed setup and support, including unlimited calling, business SMS, and team messaging.' },
                    { id: 'mpbx-rc-advanced', name: 'Managed Advanced', price: 33, description: 'Adds auto-attendant, call monitoring, and integrations with popular business apps like Salesforce and Zendesk.' },
                    { id: 'mpbx-rc-ultra', name: 'Managed Ultra', price: 43, description: 'The top-tier managed plan with unlimited storage, device analytics, and business intelligence features.' },
                ]}
            },
            {
                id: 'mpbx-ooma',
                name: 'Ooma Office',
                url: 'https://www.ooma.com/business/', logoPath: 'companies/ooma/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-ooma-pro', name: 'Ooma Office Pro', price: 24.95, description: 'Includes a virtual receptionist, video conferencing, call recording, and a desktop app for enhanced professional communication.' },
                    { id: 'mpbx-ooma-pro-plus', name: 'Ooma Office Pro Plus', price: 29.95, description: 'Adds advanced features like call queuing, hot-desking, and integration with Salesforce for high-volume businesses.' },
                ]}
            },
            {
                id: 'mpbx-mitel',
                name: 'Mitel',
                url: 'https://www.mitel.com/', logoPath: 'companies/mitel/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-mitel-quote', name: 'MiCloud Connect', description: 'A comprehensive UCaaS solution that combines voice, video, and collaboration tools. Contact a Mitel partner for a custom managed services quote.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Development",
        categoryIcon: "Smartphone",
        providers: [
            { id: 'mob-fueled', name: 'Fueled', url: 'https://fueled.com/', logoPath: 'companies/fueled/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-fueled-quote', name: 'Project Quote', description: 'Award-winning agency specializing in designing and developing high-end mobile apps for startups and enterprises. Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-utility', name: 'Utility', url: 'https://www.utility.com/', logoPath: 'companies/utility/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-utility-quote', name: 'Project Quote', description: 'A full-service mobile app development agency that partners with clients to create innovative and effective mobile solutions. Contact for a project estimate.' }] }
            },
            { id: 'mob-toptal', name: 'Toptal', url: 'https://www.toptal.com/', logoPath: 'companies/toptal/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-toptal-quote', name: 'Hire Freelancer', description: 'An exclusive network of the top freelance software developers, designers, and finance experts. Contact for hourly or weekly rates to hire elite mobile developers.' }] }
            },
            { id: 'mob-andela', name: 'Andela', url: 'https://andela.com/', logoPath: 'companies/andela/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-andela-quote', name: 'Hire Talent', description: 'Connects companies with vetted, remote engineering talent from emerging markets. Ideal for building long-term, distributed mobile development teams. Contact for pricing.' }] }
            },
            { id: 'mob-bairesdev', name: 'BairesDev', url: 'https://www.bairesdev.com/', logoPath: 'companies/bairesdev/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-bairesdev-quote', name: 'Project Quote', description: 'A leading software development company providing end-to-end technology solutions, including mobile app development. Contact for a detailed project estimate.' }] }
            },
            { id: 'mob-intellectsoft', name: 'Intellectsoft', url: 'https://www.intellectsoft.net/', logoPath: 'companies/intellectsoft/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-intellectsoft-quote', name: 'Project Quote', description: 'A digital transformation consultancy that provides cutting-edge engineering solutions, including enterprise mobile app development. Contact for a project estimate.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device",
        categoryIcon: "TabletSmartphone",
        providers: [
            { id: 'md-apple', name: 'Apple', url: 'https://www.apple.com/', logoPath: 'companies/apple/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-apple-iphone-pro', name: 'iPhone 17 Pro', price: 1199, description: 'The latest professional iPhone model, featuring advanced camera systems and ProMotion display technology for unparalleled performance and visuals.' },
                { id: 'md-apple-iphone-pro-max', name: 'iPhone 17 Pro Max', price: 1299, description: 'The largest and most advanced iPhone, featuring a massive ProMotion display, the best battery life ever in an iPhone, and a cinematic camera system.' },
                { id: 'md-apple-iphone', name: 'iPhone 17', price: 899, description: 'The latest standard iPhone model, offering a perfect blend of power and efficiency with an advanced dual-camera system.' },
                { id: 'md-apple-ipad-pro', name: 'iPad Pro', price: 999, description: 'The ultimate iPad experience, with the powerful M4 chip, a stunning Liquid Retina XDR display, and pro-level cameras.' },
                { id: 'md-apple-ipad-air', name: 'iPad Air', price: 599, description: 'Thin, light, and powerful, the iPad Air features the M2 chip, a beautiful Liquid Retina display, and support for the Apple Pencil Pro.' },
              ]}
            },
            { id: 'md-samsung', name: 'Samsung', url: 'https://www.samsung.com/', logoPath: 'companies/samsung/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-samsung-s25-ultra', name: 'Galaxy S25 Ultra', price: 1399, description: 'The pinnacle of mobile technology with a pro-grade camera, built-in S Pen, and a dynamic display for ultimate productivity.' },
                { id: 'md-samsung-s25', name: 'Galaxy S25', price: 999, description: 'The latest Galaxy S model, featuring a powerful processor, intelligent camera, and an all-day battery life.' },
                { id: 'md-samsung-fold', name: 'Galaxy Z Fold7', price: 1899, description: 'Unfold a massive screen for a tablet-like experience in a phone, perfect for multitasking and immersive viewing.' },
                { id: 'md-samsung-tab-s10', name: 'Galaxy Tab S10', price: 1099, description: 'A premium tablet with a stunning AMOLED display, powerful performance, and seamless ecosystem connectivity.' },
              ]}
            },
            { id: 'md-google', name: 'Google Pixel', url: 'https://pixel.google.com/', logoPath: 'companies/google-pixel/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-google-pixel10-pro', name: 'Pixel 10 Pro', price: 999, description: 'The smartest Pixel yet, with Google AI built-in, a pro-level camera system, and the powerful new Tensor G5 chip.' },
                { id: 'md-google-pixel10', name: 'Pixel 10', price: 699, description: 'Experience the best of Google in a phone, with an amazing camera, helpful AI features, and a sleek, modern design.' },
                { id: 'md-google-fold', name: 'Pixel Fold 2', price: 1799, description: 'A foldable phone that combines the utility of a Pixel with a large, immersive display for multitasking and entertainment.' },
                { id: 'md-google-tablet', name: 'Pixel Tablet 2', price: 499, description: 'The only tablet with a charging speaker dock, it’s a smart home hub and an entertainment device all in one.' },
              ]}
            },
            { id: 'md-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/', logoPath: 'companies/lenovo/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-lenovo-thinkphone', name: 'ThinkPhone by Motorola', price: 699, description: 'Engineered for business with enterprise-grade security, seamless PC integration, and a rugged, durable design.' },
                { id: 'md-lenovo-tab-p12', name: 'Tab P12', price: 349, description: 'A large-screen tablet for productivity and entertainment, featuring a 3K display and optional keyboard and pen.' },
              ]}
            },
            { id: 'md-motorola', name: 'Motorola', url: 'https://www.motorola.com/', logoPath: 'companies/motorola/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-moto-thinkphone', name: 'ThinkPhone', price: 699, description: 'An enterprise-ready smartphone that integrates seamlessly with Lenovo ThinkPads, offering enhanced security and productivity features.' },
                { id: 'md-moto-edge', name: 'Motorola Edge+', price: 799, description: 'Flagship phone featuring a premium, high-refresh-rate display and a powerful camera system for a top-tier mobile experience.' },
              ]}
            },
            { id: 'md-honeywell', name: 'Honeywell', url: 'https://sps.honeywell.com/', logoPath: 'companies/honeywell/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'md-honeywell-quote', name: 'Mobility Edge', description: 'A unified platform of rugged, enterprise mobile computers designed for long lifecycle and security. Contact for pricing on specific models.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device Management",
        categoryIcon: "Settings",
        providers: [
            { id: 'mdm-aspis', name: 'Aspis Cyber Security', url: 'https://aspiscyber.com/', logoPath: 'companies/aspis-cyber-security/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-aspis-quote', name: 'Managed MDM', description: 'Provides comprehensive managed mobile device management services with a strong focus on security and compliance. Contact for a tailored quote.' }] }
            },
            { id: 'mdm-vmware-ws1', name: 'VMware Workspace ONE', url: 'https://www.vmware.com/', logoPath: 'companies/vmware/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-ws1-standard', name: 'Standard', price: 5, description: 'Core MDM capabilities for device enrollment, configuration, and security policy enforcement.' },
                  { id: 'mdm-ws1-advanced', name: 'Advanced', price: 8, description: 'Adds application management, secure content locker, and advanced compliance policies for enterprises.' },
              ]}
            },
            { id: 'mdm-ms-intune', name: 'Microsoft Intune', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'mdm-intune-p1', name: 'Plan 1', price: 6, description: 'Part of Enterprise Mobility + Security (EMS), providing mobile device and application management for cloud-first organizations.' },
                  { id: 'mdm-intune-p2', name: 'Plan 2', price: 10, description: 'Includes all Plan 1 features plus advanced capabilities like privileged access management and endpoint analytics.' },
              ]}
            },
            { id: 'mdm-jamf', name: 'Jamf', url: 'https://www.jamf.com/', logoPath: 'companies/jamf/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-jamf-pro', name: 'Jamf Pro', price: 4, description: 'The gold standard for Apple device management (macOS, iOS, iPadOS, tvOS) in the enterprise.' },
                  { id: 'mdm-jamf-now', name: 'Jamf Now', price: 2, description: 'A simplified MDM solution for small to medium-sized businesses using Apple devices.' },
              ]}
            },
            { id: 'mdm-soti', name: 'SOTI', url: 'https://soti.net/', logoPath: 'companies/soti/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-soti-mobicontrol', name: 'MobiControl', price: 4, description: 'A robust EMM/MDM solution that manages a wide range of devices and operating systems, with strong support for ruggedized and IoT devices.' },
              ]}
            },
            { id: 'mdm-mobileiron', name: 'Ivanti', url: 'https://www.ivanti.com/', logoPath: 'companies/ivanti/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-mobileiron-quote', name: 'Custom Quote', description: 'Ivanti Neurons for UEM (formerly MobileIron) provides a comprehensive Unified Endpoint Management solution. Contact for pricing.' }] }
            },
            { id: 'mdm-ibm-maas360', name: 'IBM MaaS360', url: 'https://www.ibm.com/products/maas360', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-maas360-essentials', name: 'Essentials', price: 4, description: 'Core MDM capabilities including device enrollment, policy enforcement, and app distribution.' },
                  { id: 'mdm-maas360-deluxe', name: 'Deluxe', price: 5, description: 'Adds secure email, chat, and browser for enhanced productivity and security.' },
                  { id: 'mdm-maas360-premier', name: 'Premier', price: 6, description: 'Includes mobile threat management and a secure content locker for the highest level of security.' },
              ]}
            },
            { id: 'mdm-blackberry-uem', name: 'BlackBerry UEM', url: 'https://www.blackberry.com/', logoPath: 'companies/blackberry/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-blackberry-quote', name: 'Custom Quote', description: 'A highly secure unified endpoint management solution with a strong heritage in mobile security. Contact for pricing.' }] }
            },
            { id: 'mdm-hexnode', name: 'Hexnode', url: 'https://www.hexnode.com/', logoPath: 'companies/hexnode/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-hexnode-express', name: 'Express', price: 1, description: 'Entry-level MDM for basic device management and security restrictions.' },
                  { id: 'mdm-hexnode-pro', name: 'Pro', price: 1.8, description: 'Adds application management, content management, and kiosk mode for more control.' },
                  { id: 'mdm-hexnode-ultimate', name: 'Ultimate', price: 3.6, description: 'Comprehensive UEM solution with advanced features like remote control and geofencing.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Mobile Services",
        categoryIcon: "Signal",
        providers: [
            { id: 'mobs-verizon', name: 'Verizon Wireless', url: 'https://www.verizon.com/', logoPath: 'companies/verizon-wireless/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-vz-unlimited', name: 'Unlimited Plus', price: 45, description: 'Premium unlimited plan with high-speed data, hotspot access, and international benefits.' },
                { id: 'mobs-vz-welcome', name: 'Unlimited Welcome', price: 30, description: 'Essential unlimited plan with 5G access for core mobile connectivity needs.' },
              ]}
            },
            { id: 'mobs-att', name: 'AT&T Business', url: 'https://www.att.com/', logoPath: 'companies/att-business/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-att-unlimited', name: 'Unlimited Premium', price: 50, description: 'Top-tier business plan with unlimited premium data, large hotspot allowance, and advanced security features.' },
                { id: 'mobs-att-standard', name: 'Unlimited Standard', price: 40, description: 'Standard unlimited plan with a solid data allowance, hotspot, and 5G access for everyday business use.' },
              ]}
            },
            { id: 'mobs-tmobile', name: 'T-Mobile for Business', url: 'https://www.t-mobile.com/', logoPath: 'companies/t-mobile-for-business/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-tmo-go5g', name: 'Go5G Business Plus', price: 40, description: 'Unlimited premium 5G data, generous hotspot, and in-flight Wi-Fi, designed for business travelers.' },
                { id: 'mobs-tmo-essentials', name: 'Business Unlimited Essentials', price: 25, description: 'Cost-effective unlimited plan with essential data, talk, and text for businesses.' },
              ]}
            },
            { id: 'mobs-comcast', name: 'Comcast Business Mobile', url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-comcast-unlimited', name: 'Unlimited Mobile', price: 24, description: 'Unlimited data plan available exclusively to Comcast Business Internet customers, running on Verizon\'s network.' },
              ]}
            },
            { id: 'mobs-consumercellular', name: 'Consumer Cellular', url: 'https://www.consumercellular.com/', logoPath: 'companies/consumer-cellular/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-cc-5gb', name: '5 GB Plan', price: 25, description: 'A 5 GB data plan perfect for users with moderate data needs, offering flexibility and low cost.' },
                { id: 'mobs-cc-unlimited', name: 'Unlimited Plan', price: 50, description: 'Unlimited data plan for heavy users, providing peace of mind with no overage charges.' },
              ]}
            },
            { id: 'mobs-mint', name: 'Mint Mobile', url: 'https://www.mintmobile.com/', logoPath: 'companies/mint-mobile/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-mint-5gb', name: '5GB Plan', price: 15, description: 'An affordable prepaid plan with 5GB of high-speed data per month, ideal for budget-conscious users.' },
                { id: 'mobs-mint-unlimited', name: 'Unlimited Plan', price: 30, description: 'Prepaid unlimited plan offering generous high-speed data and hotspot usage at a competitive price.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Neo Cloud Providers",
        categoryIcon: "Database",
        providers: [
            { id: 'neoc-vultr', name: 'Vultr', url: 'https://www.vultr.com/', logoPath: 'companies/vultr/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-vultr-cloud', name: 'Cloud Compute', price: 5, description: 'High-performance compute instances with a wide global footprint, known for excellent performance-to-price ratio. Starting at $5/mo.' },
                  { id: 'neoc-vultr-bare', name: 'Bare Metal', price: 120, description: 'Fully dedicated, non-virtualized servers for workloads that require maximum performance and security. Starting at $120/mo.' },
              ]}
            },
            { id: 'neoc-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', logoPath: 'companies/digitalocean/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-do-droplet', name: 'Droplets', price: 4, description: 'Simple, scalable virtual machines for developers and startups. Known for its ease of use and strong community support. Starting at $4/mo.' },
                  { id: 'neoc-do-k8s', name: 'Kubernetes', price: 12, description: 'Managed Kubernetes service that simplifies container orchestration, allowing you to focus on your applications. Starting at $12/mo per node.' },
              ]}
            },
            { id: 'neoc-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', logoPath: 'companies/linode/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-linode-shared', name: 'Shared CPU', price: 5, description: 'Cost-effective and reliable shared CPU instances suitable for a wide variety of applications. Starting at $5/mo.' },
                  { id: 'neoc-linode-dedicated', name: 'Dedicated CPU', price: 30, description: 'Instances with dedicated CPU cores for performance-critical applications that require consistent resources. Starting at $30/mo.' },
              ]}
            },
            { id: 'neoc-upcloud', name: 'UpCloud', url: 'https://upcloud.com/', logoPath: 'companies/upcloud/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-upcloud-1cpu', name: '1 CPU, 1GB RAM', price: 5, description: 'A high-performance cloud server with faster-than-SSD MaxIOPS storage, known for its reliability and speed.' },
                  { id: 'neoc-upcloud-2cpu', name: '2 CPU, 2GB RAM', price: 10, description: 'A more powerful server configuration for growing applications that need additional compute and memory resources.' },
              ]}
            },
        ]
    },
    {
        categoryName: "POTS Solutions",
        categoryIcon: "Phone",
        providers: [
            {
                id: 'pots-granite',
                name: 'Granite Telecommunications',
                url: 'https://www.granitenet.com/',
                logoPath: 'companies/granite-telecommunications/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-granite-quote', name: 'POTS Replacement', description: 'Specializes in managing and consolidating POTS lines for multi-location businesses and provides comprehensive replacement strategies. Contact for a custom quote.' }] }
            },
            {
                id: 'pots-mach-networks',
                name: 'MACH Networks',
                url: 'https://machnetworks.com/',
                logoPath: 'companies/mach-networks/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-mach-quote', name: 'Wireless POTS Replacement', description: 'Offers fully-managed LTE and 5G solutions for replacing traditional analog phone lines, including hardware and service. Contact for a custom quote.' }] }
            },
            {
                id: 'pots-ooma',
                name: 'Ooma AirDial',
                url: 'https://www.ooma.com/business/airdial/',
                logoPath: 'companies/ooma/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'pots-ooma-airdial', name: 'AirDial POTS Replacement', price: 39.99, description: 'A complete hardware and service solution to replace analog lines for life-safety systems like alarms and elevators. Per line/month. Hardware separate.' }
                ]}
            },
            {
                id: 'pots-mettel',
                name: 'MetTel',
                url: 'https://www.mettel.net/',
                logoPath: 'companies/mettel/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-mettel-quote', name: 'POTS Transformation', description: 'Provides a comprehensive approach to replacing POTS lines with a range of alternative technologies, fully managed. Contact for a custom plan.' }] }
            },
            {
                id: 'pots-verizon',
                name: 'Verizon Business',
                url: 'https://www.verizon.com/business/',
                logoPath: 'companies/verizon-business/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-verizon-quote', name: 'POTS Replacement', description: 'Offers wireless POTS replacement solutions that leverage its extensive LTE and 5G network for reliable connectivity. Contact for options.' }] }
            },
            {
                id: 'pots-att',
                name: 'AT&T Business',
                url: 'https://www.business.att.com/',
                logoPath: 'companies/att-business/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-att-quote', name: 'Phone Lines for Business', description: 'Provides both traditional analog lines and modern wireless replacement options to suit various business needs. Contact for details.' }] }
            },
            {
                id: 'pots-dataremote',
                name: 'DataRemote',
                url: 'https://www.dataremote.com/',
                logoPath: 'companies/dataremote/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-dataremote-quote', name: 'POTS-in-a-Box', description: 'Manufactures hardware solutions that enable the transition from analog lines to cellular networks for voice and data. Contact for hardware pricing.' }] }
            },
            {
                id: 'pots-cradlepoint',
                name: 'Cradlepoint',
                url: 'https://cradlepoint.com/',
                logoPath: 'companies/cradlepoint/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-cradlepoint-quote', name: 'Wireless WAN for POTS', description: 'Provides enterprise-grade cellular routers that can be used to create reliable wireless connections for POTS replacement. Contact for router and service plan pricing.' }] }
            },
            {
                id: 'pots-digi',
                name: 'Digi',
                url: 'https://www.digi.com/',
                logoPath: 'companies/digi/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-digi-quote', name: 'IoT Connectivity for POTS', description: 'Offers a range of cellular routers and gateways suitable for connecting POTS devices to modern networks. Contact for hardware pricing.' }] }
            },
            {
                id: 'pots-acc-business',
                name: 'ACC Business',
                url: 'https://www.accbusiness.com/',
                logoPath: 'companies/acc-business/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-acc-business-quote', name: 'Analog Line Replacement', description: 'An AT&T-backed provider that offers tailored solutions for replacing analog lines, often at a competitive price point. Contact for a quote.' }] }
            },
        ]
    },
    {
        categoryName: "SD-WAN",
        categoryIcon: "Globe",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cisco-50', name: 'Up to 50 Users', price: 150, description: 'Cisco (Viptela) SD-WAN for small to medium branches, providing secure, automated, and intelligent network management.' },
                { id: 'sdwan-cisco-100', name: 'Up to 100 Users', price: 140, description: 'Scalable SD-WAN solution for mid-sized deployments, offering advanced application performance and visibility.' },
                { id: 'sdwan-cisco-500', name: '500+ Users', price: 125, description: 'Enterprise-scale SD-WAN with comprehensive security, advanced analytics, and centralized policy control for large organizations.' },
              ]}
            },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-fortinet-50', name: 'Up to 50 Users', price: 130, description: 'Secure SD-WAN integrated into FortiGate NGFWs, offering a cost-effective solution with robust security for small deployments.' },
                { id: 'sdwan-fortinet-100', name: 'Up to 100 Users', price: 120, description: 'Mid-sized SD-WAN deployment providing application-aware routing and self-healing capabilities.' },
                { id: 'sdwan-fortinet-500', name: '500+ Users', price: 110, description: 'Enterprise SD-WAN solution with centralized management and deep analytics for large, distributed networks.' },
              ]}
            },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-paloalto-50', name: 'Up to 50 Users', price: 160, description: 'Prisma SD-WAN for small businesses, offering application-defined policies and a cloud-delivered model for simplicity and performance.' },
                { id: 'sdwan-paloalto-100', name: 'Up to 100 Users', price: 150, description: 'Scalable SD-WAN for mid-sized companies, ensuring application performance and enabling a secure access service edge (SASE).' },
                { id: 'sdwan-paloalto-500', name: '500+ Users', price: 140, description: 'Enterprise-grade SD-WAN with autonomous capabilities, AIOps, and deep integration into the Prisma SASE platform.' },
              ]}
            },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/', logoPath: 'companies/vmware/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-vmware-50', name: 'Up to 50 Users', price: 145, description: 'VMware SD-WAN for small deployments, featuring dynamic multi-path optimization and a network of cloud gateways for reliable cloud access.' },
                { id: 'sdwan-vmware-100', name: 'Up to 100 Users', price: 135, description: 'A robust SD-WAN solution for mid-sized businesses, simplifying branch networking and ensuring application performance.' },
                { id: 'sdwan-vmware-500', name: '500+ Users', price: 125, description: 'Enterprise-scale SD-WAN providing massive scale, intrinsic security, and automated operations for global networks.' },
              ]}
            },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', logoPath: 'companies/versa-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-versa-50', name: 'Up to 50 Users', price: 140, description: 'Versa Secure SD-WAN for smaller organizations, unifying networking and security in a single software platform.' },
                { id: 'sdwan-versa-100', name: 'Up to 100 Users', price: 130, description: 'A scalable and feature-rich SD-WAN solution with multi-tenancy and advanced analytics for growing businesses.' },
                { id: 'sdwan-versa-500', name: '500+ Users', price: 115, description: 'Comprehensive SASE platform for large enterprises, integrating SD-WAN, ZTNA, SWG, and NGFW capabilities.' },
              ]}
            },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', logoPath: 'companies/aryaka/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-aryaka-quote', name: 'Managed SD-WAN', description: 'A fully managed SD-WAN and SASE service delivered over a global private network, ideal for businesses seeking a turnkey solution. Contact for pricing.' }] }
            },
            { id: 'sdwan-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-juniper-50', name: 'Up to 50 Users', price: 155, description: 'AI-driven SD-WAN solution for small businesses, leveraging the Mist AI engine to automate operations and optimize user experiences.' },
                { id: 'sdwan-juniper-100', name: 'Up to 100 Users', price: 145, description: 'Scalable SD-WAN for mid-sized enterprises, providing insights, anomaly detection, and self-driving network capabilities.' },
                { id: 'sdwan-juniper-500', name: '500+ Users', price: 130, description: 'Enterprise-scale, AI-driven SD-WAN for large, distributed organizations looking to simplify operations and ensure network performance.' },
              ]}
            },
            { id: 'sdwan-silverpeak', name: 'HPE/Aruba (Silver Peak)', url: 'https://www.arubanetworks.com/', logoPath: 'companies/aruba/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-silverpeak-quote', name: 'EdgeConnect', description: 'A business-driven SD-WAN platform that improves application performance and reduces dependency on MPLS. Contact an Aruba partner for appliance and license pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Security Professional Services",
        categoryIcon: "Lock",
        providers: [
            { id: 'secpro-bishopfox', name: 'Bishop Fox', url: 'https://bishopfox.com/', logoPath: 'companies/bishop-fox/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-bf-pentest', name: 'Penetration Test', price: 15000, description: 'In-depth penetration testing of web applications, mobile apps, or networks to identify and exploit vulnerabilities. Starting at $15,000.' },
                  { id: 'secpro-bf-redteam', name: 'Red Team Exercise', price: 50000, description: 'Goal-oriented, adversarial attack simulation to test your organization\'s overall security posture and response capabilities. Starting at $50,000.' },
              ]}
            },
            { id: 'secpro-kudelski', name: 'Kudelski Security', url: 'https://www.kudelskisecurity.com/', logoPath: 'companies/kudelski-security/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-ks-assessment', name: 'Security Assessment', price: 10000, description: 'Comprehensive assessments of your security posture, including risk, compliance, and maturity evaluations. Starting at $10,000.' },
                  { id: 'secpro-ks-vciso', name: 'vCISO Retainer', price: 5000, description: 'Virtual CISO services providing strategic security leadership and guidance on a fractional basis. Starting at $5,000/month.' },
              ]}
            },
            { id: 'secpro-optiv', name: 'Optiv', url: 'https://www.optiv.com/', logoPath: 'companies/optiv/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-optiv-quote', name: 'Advisory Services', description: 'A wide range of security advisory services, from strategy and architecture to risk and compliance. Contact for pricing.' }] }
            },
            { id: 'secpro-guidepoint', name: 'GuidePoint Security', url: 'https://www.guidepointsecurity.com/', logoPath: 'companies/guidepoint-security/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-gp-ir', name: 'Incident Response Retainer', price: 20000, description: 'Retainer for on-demand incident response services, ensuring rapid response in the event of a breach. Starting at $20,000/year.' },
                  { id: 'secpro-gp-pentest', name: 'Cloud Penetration Test', price: 18000, description: 'Specialized penetration testing for cloud environments (AWS, Azure, GCP) to identify misconfigurations and vulnerabilities. Starting at $18,000.' },
              ]}
            },
            { id: 'secpro-crowdstrike-svcs', name: 'CrowdStrike Services', url: 'https://www.crowdstrike.com/services/', logoPath: 'companies/crowdstrike/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-cs-quote', name: 'Proactive & Incident Response', description: 'A full suite of proactive and emergency services, including incident response, tabletop exercises, and threat hunting. Contact for service pricing.' }] }
            },
            { id: 'secpro-mandiant', name: 'Mandiant (Google)', url: 'https://cloud.google.com/mandiant', logoPath: 'companies/mandiant/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-mandiant-quote', name: 'Consulting Services', description: 'World-renowned expertise in incident response, threat intelligence, and security assessments. Contact for service pricing.' }] }
            },
            { id: 'secpro-rapid7-svcs', name: 'Rapid7 Services', url: 'https://www.rapid7.com/services/', logoPath: 'companies/rapid7/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-r7-pentest', name: 'Penetration Testing', price: 12000, description: 'A variety of penetration testing services to identify security weaknesses in your applications, networks, and cloud environments. Starting at $12,000.' },
                  { id: 'secpro-r7-assessment', name: 'Security Assessment', price: 8000, description: 'Targeted assessments to evaluate your security program, threat modeling, and overall risk posture. Starting at $8,000.' },
              ]}
            },
            { id: 'secpro-ncc', name: 'NCC Group', url: 'https://www.nccgroup.com/', logoPath: 'companies/ncc-group/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-ncc-quote', name: 'Security Consulting', description: 'Global cybersecurity consultancy offering a wide range of services including technical assurance, compliance, and incident response. Contact for project pricing.' }] }
            },
            { id: 'secpro-beazley', name: 'Beazley', url: 'https://www.beazley.com/', logoPath: 'companies/beazley/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-beazley-quote', name: 'Cyber & Tech Insurance', description: 'Specialist insurance provider for cyber and tech risks, often including pre-breach and incident response services. Contact for policy and service pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Server Hardware",
        categoryIcon: "Server",
        providers: [
            { id: 'shw-dell', name: 'Dell Technologies', url: 'https://www.dell.com/', logoPath: 'companies/dell-technologies/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-dell-quote', name: 'PowerEdge Servers', description: 'A comprehensive portfolio of rack, tower, and modular servers for a wide range of workloads. Contact for a custom server quote.' }] }
            },
            { id: 'shw-hpe', name: 'HPE', url: 'https://www.hpe.com/', logoPath: 'companies/hpe/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-hpe-quote', name: 'ProLiant Servers', description: 'Industry-leading servers with a focus on security, automation, and performance. Contact for a custom server quote.' }] }
            },
            { id: 'shw-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/', logoPath: 'companies/lenovo/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-lenovo-quote', name: 'ThinkSystem Servers', description: 'A broad portfolio of reliable and high-performance servers for data centers of all sizes. Contact for a custom server quote.' }] }
            },
            { id: 'shw-supermicro', name: 'Supermicro', url: 'https://www.supermicro.com/', logoPath: 'companies/supermicro/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-supermicro-quote', name: 'Custom Servers', description: 'Specializes in high-performance, high-efficiency server technology and innovation. Contact for pricing on custom server solutions.' }] }
            },
            { id: 'shw-cisco-ucs', name: 'Cisco UCS', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-cisco-quote', name: 'UCS Servers', description: 'Unified Computing System (UCS) servers that integrate computing, networking, and storage. Contact for pricing on blade and rack servers.' }] }
            },
            { id: 'shw-ibm-power', name: 'IBM Power', url: 'https://www.ibm.com/power', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-ibm-power-quote', name: 'Power Systems', description: 'Enterprise servers designed for mission-critical applications and AI workloads, built on the POWER architecture. Contact for pricing.' }] }
            },
            { id: 'shw-oracle-x86', name: 'Oracle', url: 'https://www.oracle.com/', logoPath: 'companies/oracle/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-oracle-x86-quote', name: 'X86 Servers', description: 'Oracle\'s line of x86 servers, optimized for running Oracle software and database workloads. Contact for pricing.' }] }
            },
        ]
    },
    {
        categoryName: "Tax and Audit",
        categoryIcon: "Users",
        providers: [
            {
                id: 'tax-deloitte', name: 'Deloitte', url: 'https://www.deloitte.com/', logoPath: 'companies/deloitte/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-deloitte-quote', name: 'Tax & Audit Services', description: 'One of the "Big Four" accounting firms providing a wide range of tax, audit, and advisory services for multinational corporations. Contact for a custom quote.' }] }
            },
            {
                id: 'tax-pwc', name: 'PwC', url: 'https://www.pwc.com/', logoPath: 'companies/pwc/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-pwc-quote', name: 'Tax & Audit Services', description: 'A global leader in assurance, tax, and consulting services, helping organizations build trust and achieve sustained outcomes. Contact for a custom quote.' }] }
            },
            {
                id: 'tax-ey', name: 'Ernst & Young (EY)', url: 'https://www.ey.com/', logoPath: 'companies/ernst-young/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-ey-quote', name: 'Tax & Audit Services', description: 'Provides global services in assurance, tax, transaction, and advisory to help clients capitalize on new opportunities. Contact for a custom quote.' }] }
            },
            {
                id: 'tax-kpmg', name: 'KPMG', url: 'https://kpmg.com/', logoPath: 'companies/kpmg/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-kpmg-quote', name: 'Tax & Audit Services', description: 'A global network of professional firms providing audit, tax, and advisory services. Contact for a custom quote.' }] }
            },
            {
                id: 'tax-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', logoPath: 'companies/bennett-thrasher/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-bt-quote', name: 'Tax & Audit Advisory', description: 'A large, full-service accounting and advisory firm offering a comprehensive range of tax, audit, and consulting services. Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "Telecom Expense Management",
        categoryIcon: "Contact",
        providers: [
            {
                id: 'tem-tangoe', name: 'Tangoe', url: 'https://www.tangoe.com/', logoPath: 'companies/tangoe/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-tangoe-quote', name: 'TEM Platform', description: 'A leading provider of technology expense and asset management solutions, helping businesses manage and optimize their telecom, mobile, and cloud spend. Contact for a custom quote.' }] }
            },
            {
                id: 'tem-calero', name: 'Calero', url: 'https://www.calero.com/', logoPath: 'companies/calero/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-calero-quote', name: 'TEM Solutions', description: 'Offers a comprehensive suite of telecom and mobility expense management solutions, from invoice processing to usage analytics. Contact for a custom quote.' }] }
            },
            {
                id: 'tem-sakon', name: 'Sakon', url: 'https://www.sakon.com/', logoPath: 'companies/sakon/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-sakon-quote', name: 'TEM & MDM Platform', description: 'A platform that combines telecom expense management with managed mobility services to simplify and control costs. Contact for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        categoryIcon: "Phone",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-rc-core', name: 'Core', price: 20, description: 'Essential business phone system with unlimited calling, team messaging, and business SMS.' },
                { id: 'voip-rc-advanced', name: 'Advanced', price: 25, description: 'Adds features like auto-attendant, call monitoring, and integrations with popular business apps.' },
                { id: 'voip-rc-ultra', name: 'Ultra', price: 35, description: 'Top-tier plan with unlimited storage, device analytics, and advanced business intelligence features.' },
              ]}
            },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-ms-phone', name: 'Teams Phone Standard', price: 15, description: 'Adds PSTN calling capabilities to Microsoft Teams, allowing users to make and receive calls from outside the organization.' },
                { id: 'voip-ms-domestic', name: 'Teams Phone with Calling Plan', price: 20, description: 'A bundled offering that includes both the Teams Phone system and a domestic calling plan for simplified billing.' },
              ]}
            },
            { id: 'voip-zoom', name: 'Zoom', url: 'https://zoom.us/', logoPath: 'companies/zoom/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-zoom-pro', name: 'Zoom One Pro', price: 15.99, description: 'Combines meetings, chat, and phone capabilities into a single plan with metered calling.' },
                { id: 'voip-zoom-bus', name: 'Zoom One Business', price: 19.99, description: 'Adds unlimited regional calling and advanced features for businesses.' },
              ]}
            },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', logoPath: 'companies/nextiva/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-nextiva-essential', name: 'Essential', price: 23, description: 'A complete business phone system with unlimited calling, auto-attendant, and voicemail-to-email.' },
                { id: 'voip-nextiva-pro', name: 'Professional', price: 27, description: 'Adds conference calling, mobile app integration, and advanced call management features.' },
                { id: 'voip-nextiva-enterprise', name: 'Enterprise', price: 37, description: 'Includes call recording, voice analytics, and CRM integrations for a feature-rich experience.' },
              ]}
            },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', logoPath: 'companies/8x8/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-8x8-x2', name: 'X2', price: 24, description: 'An all-in-one voice, video, and chat solution for small businesses, with unlimited calling in up to 14 countries.' },
                { id: 'voip-8x8-x4', name: 'X4', price: 44, description: 'Adds supervisor analytics, call monitoring, and unlimited calling to 48 countries for larger teams.' },
              ]}
            },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', logoPath: 'companies/dialpad/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-dialpad-standard', name: 'Standard', price: 15, description: 'AI-powered business phone system with unlimited calling, SMS, and real-time transcriptions.' },
                { id: 'voip-dialpad-pro', name: 'Pro', price: 25, description: 'Adds CRM integrations, multiple office locations, and international calling options.' },
                { id: 'voip-dialpad-enterprise', name: 'Enterprise', price: 35, description: 'Includes SSO, advanced analytics, and guaranteed uptime SLAs for large organizations.' },
              ]}
            },
            { id: 'voip-goto', name: 'GoTo Connect', url: 'https://www.goto.com/', logoPath: 'companies/goto/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-goto-basic', name: 'Basic', price: 24, description: 'A simple yet powerful cloud phone system with essential features for small businesses.' },
                { id: 'voip-goto-standard', name: 'Standard', price: 29, description: 'The most popular plan, including video meetings, call recording, and advanced call routing.' },
                { id: 'voip-goto-premium', name: 'Premium', price: 39, description: 'Adds contact center features, supervisor dashboards, and advanced analytics for sales and support teams.' },
              ]}
            },
            { id: 'voip-vonage', name: 'Vonage', url: 'https://www.vonage.com/', logoPath: 'companies/vonage/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-vonage-mobile', name: 'Mobile', price: 20, description: 'A mobile-first plan with unlimited calling and SMS, plus a desktop app.' },
                { id: 'voip-vonage-premium', name: 'Premium', price: 30, description: 'Adds video conferencing, multi-level auto-attendant, and CRM integrations.' },
                { id: 'voip-vonage-advanced', name: 'Advanced', price: 40, description: 'Includes call groups, on-demand call recording, and other advanced features for larger teams.' },
              ]}
            },
            { id: 'voip-webex', name: 'Webex Calling', url: 'https://www.webex.com/', logoPath: 'companies/webex/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-webex-call', name: 'Call Plan', price: 17, description: 'A cloud-based phone system with enterprise-grade calling features from Cisco.' },
                { id: 'voip-webex-suite', name: 'Meet + Call Plan', price: 25, description: 'A bundled plan that includes both Webex Calling and Webex Meetings for a complete collaboration solution.' },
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

const getCategoryHint = (category: string) => {
    return category.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
}

export const allGeneratedServices: Service[] = highestRatedProviders.flatMap(category => {
    const processProvider = (provider: any) => {
        
        const logoPath = provider.logoPath;

        const baseService = {
            seller: { 
              id: `user-${provider.id}`, 
              name: provider.name, 
              avatarPath: logoPath, 
              isSeller: true,
              url: provider.url
            },
            category: category.categoryName as Service['category'],
            logoPath: logoPath,
            logoHint: `logo ${provider.name}`,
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

        const getFeatures = (seed: string): string[] => {
            const hash = simpleHash(seed);
            const featuresPool = [
                '24/7 Priority Support', 'Dedicated Account Manager', 'Advanced Analytics & Reporting',
                'Custom Integrations', 'Enhanced Security (SOC 2, ISO 27001)', 'On-demand Training Resources & Workshops',
                'Quarterly Strategic Business Reviews', 'Globally-Distributed, Scalable Infrastructure', 'API Access for Custom Development',
                'Comprehensive Service Level Agreement (SLA)', 'Automated Backup and Disaster Recovery', 'Proactive Threat Monitoring and Response',
                'Zero-Trust Security Architecture', 'Real-time Performance Dashboards', 'AI-Powered Anomaly Detection',
                'Compliance Automation Tools (GDPR, HIPAA)', 'White-glove Onboarding & Migration', 'Customizable User Roles & Permissions'
            ];
            const numFeatures = 4 + (Math.abs(hash) % 3); // 4 to 6 features
            const startIndex = Math.abs(hash) % (featuresPool.length - numFeatures + 1);
            return Array.from({ length: numFeatures }, (_, i) => featuresPool[startIndex + i]);
        }
        
        const getBenefits = (seed: string): string => {
            const hash = simpleHash(seed + 'benefits');
            const benefitsPool = [
                'Unleash your team\'s potential by streamlining complex workflows, which cuts down on manual effort and frees up valuable time for strategic initiatives that drive growth.',
                'Achieve unparalleled operational excellence with a solution that offers deep insights into performance metrics, empowering you to optimize processes and significantly boost productivity.',
                'Gain a decisive competitive advantage. Our platform provides the real-time data and actionable analytics needed to make smarter, faster decisions in a rapidly changing market.',
                'Future-proof your business with a scalable and secure platform. It’s designed to grow with you, ensuring consistent, reliable performance even during peak demand cycles.',
                'Elevate your customer experience by delivering exceptionally fast and reliable services. This commitment to quality builds trust and fosters long-term customer loyalty and retention.',
                'Optimize your IT budget and reduce total cost of ownership (TCO). Transition from heavy capital expenditures to a predictable, subscription-based model for better financial planning.',
                'Strengthen your security posture and navigate regulatory landscapes with ease. Our service includes built-in, enterprise-grade security and automated compliance reporting tools.',
                'Drive innovation from within by leveraging a flexible, API-first architecture. Empower your development teams to build custom solutions and integrations that meet your unique business needs.',
                'Accelerate your time-to-market by leveraging pre-built components and a low-code environment, allowing you to launch new products and features faster than ever before.',
                'Ensure business continuity with best-in-class disaster recovery and a 99.99% uptime SLA, guaranteeing your critical systems are always available when you need them most.',
                'Simplify your technology stack through seamless integration with hundreds of third-party applications, creating a unified and cohesive ecosystem for your business operations.',
                'Empower your organization with self-service analytics tools. This enables both technical and non-technical users to explore data and uncover valuable insights without relying on IT.',
                'Reduce manual overhead and minimize human error by automating repetitive tasks. Our platform handles the routine work, so your team can focus on high-value strategic objectives.',
                'Expand your global reach confidently. With a distributed network of data centers, you can deliver a consistent, low-latency experience to customers anywhere in the world.',
                'Leverage our team of dedicated experts, available 24/7. Get proactive support and strategic guidance to ensure you are maximizing the value of your investment.',
                'Centralize management and gain full visibility over your entire infrastructure. Our unified dashboard simplifies monitoring, configuration, and reporting across all environments.',
            ];
            const index = Math.abs(hash) % benefitsPool.length;
            return benefitsPool[index];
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
                        description: tier.description,
                        price: tier.price || 0,
                        rating: parseFloat(rating.toFixed(1)),
                        reviews: reviews,
                        features: getFeatures(serviceId),
                        benefits: getBenefits(serviceId),
                        imageUrl: `https://picsum.photos/seed/${slugify(serviceId)}/600/400`,
                        imageHint: getCategoryHint(category.categoryName),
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
                    description: tier.description,
                    price: tier.price || 0,
                    rating: parseFloat(rating.toFixed(1)),
                    reviews: reviews,
                    features: getFeatures(serviceId),
                    benefits: getBenefits(serviceId),
                    imageUrl: `https://picsum.photos/seed/${slugify(serviceId)}/600/400`,
                    imageHint: getCategoryHint(category.categoryName),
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
            description: provider.pricing.tiers[0].description,
            price: 0,
            rating: parseFloat(rating.toFixed(1)),
            reviews: reviews,
            features: getFeatures(provider.id),
            benefits: getBenefits(provider.id),
            imageUrl: `https://picsum.photos/seed/${slugify(provider.id)}/600/400`,
            imageHint: getCategoryHint(category.categoryName),
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => a.title.localeCompare(b.title));
