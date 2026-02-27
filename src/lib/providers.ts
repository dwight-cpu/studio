import type { Service } from './types';
import { categoryDetails } from './category-data';

const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/**
 * Generates a professional logo URL based on the company domain.
 * Falls back to a high-quality placeholder if the domain is unknown.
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
        'RingCentral': 'ringcentral.com',
    };

    const domain = domainMap[name] || domainMap[Object.keys(domainMap).find(k => name.includes(k)) || ''] || `${slugify(name)}.com`;
    return `https://logo.clearbit.com/${domain}?size=200`;
}

/**
 * Legacy helper kept for compatibility, now returns real logo URLs.
 */
export const createLogoSvg = (name: string) => getCompanyLogoUrl(name);

export const highestRatedProviders = [
    {
        categoryName: "Accounting Firms",
        categoryIcon: "Users",
        providers: [
            {
                id: 'tax-deloitte', name: 'Deloitte', url: 'https://www.deloitte.com/', logoPath: 'companies/deloitte/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-deloitte-quote', name: 'Tax & Audit Services', description: 'Deloitte is one of the "Big Four" accounting firms and a global leader in providing audit, assurance, tax, and advisory services. Their services are designed for large, multinational corporations and help organizations navigate complex regulatory environments, manage risk, and build trust with stakeholders. Their tax services cover everything from compliance to international tax strategy.\n\nContact us for a custom quote for their enterprise-level services.' }] }
            },
            {
                id: 'tax-pwc', name: 'PwC', url: 'https://www.pwc.com/', logoPath: 'companies/pwc/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-pwc-quote', name: 'Tax & Audit Services', description: 'PwC is a global network of firms providing industry-focused assurance, tax, and consulting services. Their goal is to help organizations build trust and achieve sustained outcomes. They work with a wide range of clients, from startups to the world\'s largest companies, providing insights and quality services to help them meet their strategic objectives.\n\nContact us for a custom quote for PwC\'s professional services.' }] }
            },
            {
                id: 'tax-ey', name: 'Ernst & Young (EY)', url: 'https://www.ey.com/', logoPath: 'companies/ernst-young-ey/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-ey-quote', name: 'Tax & Audit Services', description: 'Ernst & Young (EY) is a global leader in assurance, tax, transaction, and advisory services. Their purpose is to build a better working world by helping their clients capitalize on new opportunities and manage risk. They provide a range of services to help organizations comply with tax regulations, manage their tax obligations, and improve their financial reporting.\n\nContact us for a quote for EY\'s global professional services.' }] }
            },
            {
                id: 'tax-kpmg', name: 'KPMG', url: 'https://kpmg.com/', logoPath: 'companies/kpmg/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-kpmg-quote', name: 'Tax & Audit Services', description: 'KPMG is a global network of professional firms providing audit, tax, and advisory services. They work with clients in a wide range of industries, helping them to mitigate risks and grasp opportunities. Their services are designed to provide clarity and insight in a complex world, helping businesses to stay compliant and competitive.\n\nContact us to learn more about KPMG\'s services and to get a custom quote.' }] }
            },
            {
                id: 'tax-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', logoPath: 'companies/bennett-thrasher/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tax-bt-quote', name: 'Tax & Audit Advisory', description: 'Bennett Thrasher is one of the largest full-service accounting and advisory firms in the United States. They offer a comprehensive range of tax, audit, and consulting services to businesses and high-net-worth individuals. They are known for their deep expertise and client-centric approach, providing a level of service that rivals the Big Four but with a more personal touch.\n\nContact us for a quote on their wide range of tax and advisory services.' }] }
            },
        ]
    },
    {
        categoryName: "Audio Visual",
        categoryIcon: "Headset",
        providers: [
            {
                id: 'av-avi-spl', name: 'AVI-SPL', url: 'https://www.avispl.com/', logoPath: 'companies/avi-spl/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-avispl-quote', name: 'AV Integration Services', demoUrl: 'https://www.youtube.com/embed/UAvd_g4tA3I', description: 'As a global leader in digital workplace solutions, AVI-SPL provides comprehensive AV integration services tailored for the modern enterprise. We specialize in designing, deploying, and managing complex audio-visual systems that enhance communication and collaboration. Our solutions are perfect for critical environments such as executive boardrooms, global command centers, and immersive collaboration spaces.\n\nBy partnering with AVI-SPL, you gain access to a team of certified engineers and project managers who will guide you from initial concept to final implementation and beyond. We also offer managed services to ensure your AV technology remains reliable, secure, and up-to-date, allowing your team to focus on their core objectives. Contact us for a custom consultation to address your unique needs.' }] }
            },
            {
                id: 'av-diversified', name: 'Diversified', url: 'https://www.diversifiedus.com/', logoPath: 'companies/diversified/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-diversified-quote', name: 'AV Solutions', description: 'Diversified offers end-to-end technology solutions that drive connection and collaboration. Our expertise spans from corporate AV and digital signage to broadcast media and live event production, providing a single point of contact for all your technology needs. We work closely with clients in corporate, education, and government sectors to create immersive and impactful experiences.\n\nOur services cover every stage of the technology lifecycle, including consulting, design, deployment, and managed services. We are specialists in executing large-scale digital media deployments and ensuring they operate flawlessly. Let us help you create an environment that fosters communication and innovation.' }] }
            },
            {
                id: 'av-crestron', name: 'Crestron', url: 'https://www.crestron.com/', logoPath: 'companies/crestron/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-crestron-quote', name: 'AV Control Systems', description: 'Crestron provides premier control and automation systems that create seamless, intelligent environments for both commercial and residential spaces. Our platform unifies all your disparate technologies—including AV, lighting, shades, and security—into a single, easy-to-use interface. This allows for effortless control and monitoring of your entire space.\n\nCrestron solutions are highly customizable and are sold and installed through a global network of certified dealers and partners. This ensures that every system is professionally designed, installed, and supported to meet the unique demands of your project, whether it\'s a smart boardroom or a luxury home.' }] }
            },
             {
                id: 'av-extron', name: 'Extron', url: 'https://www.extron.com/', logoPath: 'companies/extron/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-extron-quote', name: 'AV Solutions', description: 'Extron is a leading manufacturer of professional AV system integration products, including AV control systems, computer-video interfaces, switchers, matrix switchers, distribution amplifiers, audio amplifiers, speakers, and high-resolution cable. Their products are designed to work together to create complete, integrated solutions for a wide variety of applications.\n\nContact us for pricing and to design an Extron-based AV system.' }] }
            },
            {
                id: 'av-biamp', name: 'Biamp', url: 'https://www.biamp.com/', logoPath: 'companies/biamp/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'av-biamp-quote', name: 'Networked Audio & Video', description: 'Biamp is a leader in networked media systems for professional audio and video installations. Their products are designed for the most demanding applications, including conference rooms, stadiums, and performance venues. Biamp\'s solutions are known for their pristine audio quality and reliability.\n\nContact us for a custom quote on a Biamp audio and video solution.' }] }
            }
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        categoryIcon: "Signal",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-comcast-100', name: 'Business Internet 100', price: 100, trialUrl: 'https://business.comcast.com/learn/internet', description: 'Our Business Internet 100 plan is the perfect connectivity solution for small businesses and startups. It provides reliable 100 Mbps download speeds, which is ample bandwidth for essential daily operations like email, web browsing, cloud-based point-of-sale systems, and standard-definition video calls.\n\nThis plan comes with dynamic IP addresses and the option to add static IPs for hosting servers or specific applications. It\'s a cost-effective way to get dependable, high-speed internet without overpaying for bandwidth you don\'t need, ensuring your business stays connected and productive.' },
                { id: 'bband-comcast-300', name: 'Business Internet 300', price: 150, description: 'Step up to our Business Internet 300 plan, designed for growing businesses with multiple users and increasing cloud application usage. With 300 Mbps download speeds, your team can seamlessly participate in HD video conferences, transfer large files, and run multiple cloud applications simultaneously without slowdowns.\n\nThis plan provides the robust bandwidth needed to support a more demanding digital workload, including guest Wi-Fi access for your customers. It strikes a great balance between performance and price for businesses on the rise.' },
                { id: 'bband-comcast-600', name: 'Business Internet 600', price: 200, description: 'The Business Internet 600 plan is tailored for businesses with high-bandwidth requirements and data-intensive operations. With 600 Mbps download speeds, this plan easily handles frequent large file uploads, cloud backups, 4K video streaming, and a high density of connected devices. It provides the power needed for media-heavy industries, tech companies, and larger offices with extensive guest Wi-Fi networks.' },
              ]}
            },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/', logoPath: 'companies/t-mobile/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-tmobile-unlimited', name: '5G Business Unlimited', price: 50, description: 'Cut the cord and embrace the future with T-Mobile\'s 5G Business Unlimited internet. This plan offers a truly unlimited, high-speed 5G connection with no data caps, providing a powerful and flexible connectivity solution for your business. It is ideal as either a primary internet service for locations with limited wired options or as a reliable, high-speed failover connection to ensure business continuity.\n\nSetup is simple, and the wireless nature means you can get connected quickly without waiting for installation appointments. Experience the freedom and power of 5G for all your business needs.' },
                { id: 'fwa-tmobile-ultra', name: '5G Business Ultra', price: 70, description: 'For businesses that demand the absolute best performance from their wireless connection, the 5G Business Ultra plan delivers. This plan gives your business higher priority data on the network, ensuring you receive the fastest possible 5G speeds, even during times of network congestion.\n\nIt is perfect for businesses running mission-critical applications, real-time data processing, or high-definition video streams that cannot afford any compromise in performance. Get the ultimate 5G experience with our Ultra plan.' },
              ]}
            },
            { id: 'fwa-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-verizon-100', name: '100 Mbps Plan', price: 69, description: 'Verizon\'s 100 Mbps 5G Fixed Wireless Access plan provides a dependable, high-speed internet connection with guaranteed speeds. It is an excellent choice for small offices, retail stores, and pop-up locations that need reliable connectivity for point-of-sale systems, basic cloud applications, and daily business communications.\n\nBacked by the power of Verizon\'s 5G network, this plan offers a professional-grade wireless solution where wired options may be unavailable or insufficient.' },
                { id: 'fwa-verizon-200', name: '200 Mbps Plan', price: 99, description: 'With our 200 Mbps 5G Fixed Wireless Access plan, your business gets the bandwidth it needs to thrive in a cloud-first world. This plan comfortably supports multiple users engaged in video conferencing, accessing cloud-based collaboration tools, and performing other bandwidth-intensive tasks. It provides a significant performance boost for mid-sized offices, ensuring smooth and efficient operations without the constraints of a wired connection.' },
                { id: 'fwa-verizon-400', name: '400 Mbps Plan', price: 199, description: 'The 400 Mbps 5G Fixed Wireless Access plan is designed for businesses with demanding applications and a high number of connected devices. This high-capacity connection is perfect for large file transfers, running data-heavy software, and supporting a busy office environment with numerous employees and guests online simultaneously. Experience fiber-like speeds and performance over Verizon\'s cutting-edge 5G wireless network.' },
              ]}
            },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/', logoPath: 'companies/spectrum/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-spectrum-300', name: 'Business Internet 300', price: 65, description: 'Spectrum\'s Business Internet 300 plan delivers reliable, high-speed broadband connectivity to keep your business running smoothly. With 300 Mbps download speeds, it provides ample capacity for all your essential daily operations, from sending large files and accessing cloud applications to supporting multiple employees and guest Wi-Fi users.\n\nThis plan is an excellent, cost-effective choice for small to mid-sized businesses that require a dependable internet connection to maintain productivity and support growth.' },
                { id: 'bband-spectrum-600', name: 'Business Internet 600', price: 125, description: 'Elevate your business operations with our Business Internet 600 plan. Offering double the speed at 600 Mbps, this plan is built to support cloud-heavy operations, frequent HD video conferencing, and a high volume of simultaneous users and devices. It provides the robust performance necessary for businesses that are scaling quickly and adopting more data-intensive technologies, ensuring a seamless and buffer-free online experience.' },
                { id: 'bband-spectrum-1g', name: 'Business Internet 1 Gig', price: 185, description: 'Achieve enterprise-level performance with our 1 Gig Business Internet plan. This top-tier broadband service delivers incredible 1 Gbps download speeds, making it ideal for data-intensive applications, large team collaboration, real-time data processing, and businesses that cannot afford any compromise on speed. Power your most demanding digital initiatives and future-proof your connectivity with our fastest broadband internet service.' },
              ]}
            },
            { id: 'bband-cox', name: 'Cox Business', url: 'https://www.cox.com/business/', logoPath: 'companies/cox-business/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'bband-cox-100', name: 'Business Internet 100', price: 90, description: 'Cox Business Internet 100 offers a solid foundation for small businesses, providing 100 Mbps broadband speeds backed by reliable service and dedicated business support. This plan is perfectly suited for handling everyday tasks like email, web browsing, point-of-sale transactions, and light cloud usage.\n\nWith Cox, you get a stable and secure connection designed to keep your business online and operational, day in and day out.' },
                { id: 'bband-cox-250', name: 'Business Internet 250', price: 140, description: 'As your business grows, so do its digital demands. Our Business Internet 250 plan provides 250 Mbps of download speed, giving you more power for essential tools like cloud apps, video conferencing, and large file sharing. This plan ensures that your team can collaborate effectively and stay productive without being hampered by a slow connection, making it ideal for growing businesses.' },
                { id: 'bband-cox-500', name: 'Business Internet 500', price: 190, description: 'For businesses with heavy internet usage and multiple high-bandwidth applications, our Business Internet 500 plan delivers robust performance with 500 Mbps download speeds. This plan is designed to support a high volume of connected devices, frequent cloud backups, HD video streaming, and other data-intensive tasks. It provides the power and reliability needed for a modern, digitally-driven workplace.' },
              ]}
            },
            { id: 'fwa-att', name: 'AT&T Business', url: 'https://www.att.com/', logoPath: 'companies/att/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'fwa-att-50', name: 'Business Internet 50', price: 60, description: 'AT&T\'s Business Internet 50 plan provides reliable fixed wireless access with 50 Mbps speeds. This service is an excellent solution for businesses located in areas where traditional wired broadband options are limited or unreliable.\n\nIt offers a stable, professional-grade connection for essential business operations, including point-of-sale systems, email, and standard web usage, ensuring your business stays connected.' },
                { id: 'fwa-att-100', name: 'Business Internet 100', price: 80, description: 'Step up to higher speeds with our Business Internet 100 fixed wireless plan. Delivering 100 Mbps over AT&T\'s robust wireless network, this service is designed to support more demanding business-critical applications, including VoIP, cloud-based software, and video conferencing. It\'s a powerful wireless solution for businesses that need faster performance without a wired connection.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Business Process Outsourcers",
        categoryIcon: "Users",
        providers: [
            { id: 'bpo-sykes', name: 'Sykes (Sitel Group)', url: 'https://www.sitel.com/', logoPath: 'companies/sykes-sitel-group/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'bpo-sykes-quote', name: 'Customer Experience Management', description: 'As part of Sitel Group, Sykes is a global leader in end-to-end customer experience (CX) products and solutions. They provide a full range of business process outsourcing services, including customer service, technical support, and back-office processing. Leveraging a global workforce and advanced technology, they help the world\'s biggest brands build stronger customer relationships.\n\nContact us for a custom quote on their CX and BPO services.' }] }
            },
            { id: 'bpo-netfor', name: 'Netfor', url: 'https://www.netfor.com/', logoPath: 'companies/netfor/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'bpo-netfor-quote', name: 'Managed IT & Business Services', description: 'Netfor specializes in providing managed IT and business process services with a focus on solving complex challenges. Their services include outsourced help desk support, field services management, and project-based technology deployments. They act as a strategic partner to help businesses improve efficiency and manage their technology operations more effectively.\n\nContact us to discuss a custom service agreement with Netfor.' }] }
            },
            { id: 'bpo-teleperformance', name: 'Teleperformance', url: 'https://www.teleperformance.com/', logoPath: 'companies/teleperformance/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'bpo-teleperformance-quote', name: 'Omnichannel Customer Experience', description: 'Teleperformance is a global leader in omnichannel customer experience management. They provide a comprehensive suite of outsourced services, including customer care, technical support, sales, and back-office functions. With a presence in over 80 countries, they offer a blend of high-tech and high-touch solutions to serve customers across all channels.\n\nContact us for a custom quote on their global BPO services.' }] }
            },
            { id: 'bpo-concentrix', name: 'Concentrix', url: 'https://www.concentrix.com/', logoPath: 'companies/concentrix/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'bpo-concentrix-quote', name: 'Customer Engagement Services', description: 'Concentrix is a leading global provider of customer experience (CX) solutions and technology. They help brands design, build, and run their entire customer journey, from sales and support to back-office operations. They leverage data analytics, automation, and a global workforce to deliver exceptional customer outcomes.\n\nContact us to learn how Concentrix can help you transform your customer experience.' }] }
            }
        ]
    },
    {
        categoryName: "Chip Manufacturer",
        categoryIcon: "Cpu",
        providers: [
            {
                id: 'chip-intel', name: 'Intel', url: 'https://www.intel.com/', logoPath: 'companies/intel/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'chip-intel-quote', name: 'Processors & FPGAs', description: 'Intel is a world leader in the design and manufacturing of essential technologies that power the cloud and an increasingly smart, connected world. They are a leading provider of CPUs for the data center and PC markets, as well as Field Programmable Gate Arrays (FPGAs) for specialized acceleration.\n\nContact us for volume pricing on Intel processors and other silicon products.' }] }
            },
            {
                id: 'chip-amd', name: 'AMD', url: 'https://www.amd.com/', logoPath: 'companies/amd/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'chip-amd-quote', name: 'CPUs & GPUs', description: 'AMD is a leader in high-performance computing, graphics, and visualization technologies. Their EPYC processors have become a major force in the data center, offering exceptional performance and core density. Their Ryzen processors power a wide range of PCs, from consumer laptops to high-end gaming desktops.\n\nContact us for information and pricing on AMD CPUs and GPUs.' }] }
            },
            {
                id: 'chip-nvidia', name: 'NVIDIA', url: 'https://www.nvidia.com/', logoPath: 'companies/nvidia/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'chip-nvidia-quote', name: 'GPUs & DPUs', description: 'NVIDIA is the pioneer of GPU-accelerated computing and the undisputed leader in hardware and software for artificial intelligence. Their data center GPUs are the engine behind the AI revolution, and their GeForce GPUs power the world of gaming and content creation. They also offer Data Processing Units (DPUs) to accelerate networking and security tasks in the data center.\n\nContact us for pricing on NVIDIA\'s industry-leading GPU solutions.' }] }
            },
            {
                id: 'chip-qualcomm', name: 'Qualcomm', url: 'https://www.qualcomm.com/', logoPath: 'companies/qualcomm/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'chip-qualcomm-quote', name: 'Snapdragon & 5G Modems', description: 'Qualcomm is the world leader in mobile processors and 5G technology. Their Snapdragon platforms power the vast majority of premium Android smartphones, and their modems provide the connectivity for countless devices worldwide. They are also expanding into automotive and IoT markets with their advanced silicon solutions.\n\nContact us for B2B pricing and information on integrating Qualcomm technology.' }] }
            },
        ]
    },
    {
        categoryName: "Cloud Solutions",
        categoryIcon: "Cloud",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', logoPath: 'companies/amazon-web-services/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-aws-quote', name: 'Pay-As-You-Go', trialUrl: 'https://aws.amazon.com/free/', description: 'Amazon Web Services (AWS) is the world\'s most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services from data centers globally. Millions of customers—including the fastest-growing startups, largest enterprises, and leading government agencies—are using AWS to lower costs, become more agile, and innovate faster.\n\nWith AWS, you pay only for the individual services you need, for as long as you use them, without long-term contracts or complex licensing. Services like EC2 for compute, S3 for storage, and RDS for databases allow you to build sophisticated applications with increased flexibility, scalability, and reliability.' }] }
            },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', logoPath: 'companies/microsoft-azure/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-azure-quote', name: 'Pay-As-You-Go', trialUrl: 'https://azure.microsoft.com/en-us/free/', description: 'Microsoft Azure is an ever-expanding set of cloud services to help your organization meet your business challenges. It’s the freedom to build, manage, and deploy applications on a massive, global network using your favorite tools and frameworks.\n\nAzure\'s key strength lies in its hybrid cloud capabilities, seamlessly integrating your on-premises infrastructure with the public cloud. With a pay-as-you-go pricing model, you have the flexibility to scale your resources as needed, making it a cost-effective solution for businesses of all sizes.' }] }
            },
            { id: 'cloud-gcp', name: 'Google Cloud Platform', url: 'https://cloud.google.com/', logoPath: 'companies/google-cloud/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-gcp-quote', name: 'Pay-As-You-Go', description: 'Google Cloud Platform (GCP) is a suite of cloud computing services that runs on the same infrastructure that Google uses internally for its end-user products, such as Google Search, Gmail, and YouTube. Alongside a set of management tools, it provides a series of modular cloud services including computing, data storage, data analytics, and machine learning.\n\nGCP is particularly renowned for its cutting-edge capabilities in data analytics with BigQuery, container orchestration with Google Kubernetes Engine (GKE), and artificial intelligence. Its flexible, pay-as-you-go pricing ensures you only pay for the resources you consume.' }] }
            },
            { id: 'cloud-oracle', name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud/', logoPath: 'companies/oracle/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-oracle-quote', name: 'Pay-As-You-Go', description: 'Oracle Cloud Infrastructure (OCI) is an enterprise-focused cloud platform that delivers high-performance computing power and a comprehensive portfolio of infrastructure and platform services. OCI is architected to be a "second-generation" cloud, offering significant performance advantages for enterprise applications and database workloads.\n\nFor businesses heavily invested in Oracle databases and applications, OCI provides a highly optimized and cost-effective environment. Its pricing model is designed to be aggressive and predictable, providing a compelling alternative for enterprise-grade cloud needs.' }] }
            },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cloud-ibm-quote', name: 'Pay-As-You-Go', description: 'IBM Cloud offers a full-stack cloud platform with a wide range of services, including IaaS, PaaS, and SaaS solutions. It is designed with a strong focus on hybrid cloud strategies, allowing businesses to seamlessly integrate public and private cloud environments. IBM Cloud provides robust support for enterprise workloads, with strong capabilities in AI through its Watson services, as well as blockchain, IoT, and data analytics.\n\nWith options for bare metal servers, virtual servers, and containerized workloads, IBM Cloud provides the flexibility to build and run applications your way, all on a secure and reliable global network.' }] }
            },
            { id: 'cloud-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', logoPath: 'companies/digitalocean/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'cloud-do-droplet-basic', name: 'Basic Droplet', price: 5, description: 'DigitalOcean\'s Basic Droplets are simple, fast, and affordable virtual machines designed for developers and startups. With clear, predictable pricing, you can spin up a server in seconds and get to work on your application. This tier is perfect for hosting websites, staging environments, and a wide variety of personal or small business projects.' },
                  { id: 'cloud-do-droplet-premium', name: 'Premium Droplet', price: 6, description: 'For applications that demand more power, Premium Droplets offer a significant performance boost. These virtual machines are equipped with faster, more modern CPUs and NVMe SSDs, resulting in better performance for databases, caches, and other performance-intensive applications. Get the extra speed your application needs for just a small price increase.' },
                  { id: 'cloud-do-k8s', name: 'Kubernetes', price: 12, description: 'DigitalOcean Kubernetes (DOKS) is a managed service that makes it easy to deploy, manage, and scale containerized applications using Kubernetes. DOKS handles the complexity of the control plane, allowing you to focus on your applications. With simple, predictable pricing per node, it\'s an accessible way for developers and businesses to adopt modern, cloud-native architectures.' },
              ]}
            },
            { id: 'cloud-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', logoPath: 'companies/linode/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-linode-shared', name: 'Shared CPU', price: 5, description: 'Linode\'s Shared CPU instances are a cost-effective and dependable choice for a wide array of applications, from development environments to production websites. Known for its straightforward pricing and excellent customer support, Linode provides a developer-friendly cloud experience. This plan is ideal for those who need reliable performance without the cost of dedicated resources.' },
                { id: 'cloud-linode-dedicated', name: 'Dedicated CPU', price: 36, description: 'When your workload demands consistent, high performance, Linode\'s Dedicated CPU instances are the perfect solution. These instances provide dedicated CPU cores, eliminating resource contention and ensuring your applications run at peak performance. They are ideal for CPU-intensive tasks such as CI/CD pipelines, video encoding, machine learning, and high-traffic websites.' },
              ]}
            },
             { id: 'cloud-vultr', name: 'Vultr', url: 'https://www.vultr.com/', logoPath: 'companies/vultr/logo.png',
              pricing: { model: 'feature', tiers: [
                { id: 'cloud-vultr-compute', name: 'Cloud Compute', price: 6, description: 'Vultr\'s Cloud Compute instances offer high-performance virtual machines with a vast global footprint, ensuring low latency for your users no matter where they are. With a wide range of configurations and operating systems, Vultr provides the flexibility to build and scale your applications efficiently. This plan is known for its excellent performance-to-price ratio.' },
                { id: 'cloud-vultr-bare-metal', name: 'Bare Metal', price: 120, description: 'For workloads that require the ultimate in performance and control, Vultr Bare Metal provides fully dedicated, non-virtualized servers. This solution is ideal for large-scale databases, demanding enterprise applications, and any workload that needs to bypass the hypervisor for direct hardware access. Get the power of a dedicated server with the flexibility of cloud provisioning.' },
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
                { id: 'cs-zscaler-pro', name: 'Professional', price: 50, demoUrl: 'https://www.youtube.com/embed/wF-m-j_h-uQ', description: 'The Professional plan from Zscaler provides core cloud security services designed to secure your internet and SaaS access. It includes foundational features like advanced threat protection, URL filtering, and policy control, making it an excellent starting point for businesses moving to a cloud-first security model.\n\nThis service operates on the principle of a Secure Access Service Edge (SASE), ensuring that all users, regardless of location, have secure and fast access to applications.' },
                { id: 'cs-zscaler-bus', name: 'Business', price: 75, description: 'The Business plan builds upon the Professional offering by incorporating more advanced security features. This includes integrated Cloud Access Security Broker (CASB) functionality to discover and control SaaS applications, as well as Data Loss Prevention (DLP) to protect sensitive data from leaving your organization.\n\nThis tier is ideal for growing businesses that need deeper visibility and control over their cloud application usage and data.' },
                { id: 'cs-zscaler-ent', name: 'Enterprise', price: 100, description: 'The Enterprise plan is Zscaler\'s most comprehensive offering, providing a full Zero Trust Network Access (ZTNA) solution. It replaces legacy VPNs with a secure, direct-to-cloud architecture. In addition to all features from the Business plan, it includes advanced analytics, full SSL inspection, and detailed forensic capabilities to provide maximum security for large, distributed organizations.' },
              ]}
            },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-pa-pro', name: 'Professional', price: 55, description: 'Prisma Access Professional delivers a unified security solution for your branch offices and mobile workforce. It combines a powerful Firewall-as-a-Service (FWaaS) with industry-leading threat prevention capabilities to protect all user traffic. This ensures consistent security policies are applied, no matter how or where your users connect to the internet and cloud applications.' },
                { id: 'cs-pa-bus', name: 'Business', price: 80, description: 'The Business plan enhances the Professional offering with ZTNA 2.0, Palo Alto Networks\' next-generation approach to secure access. It provides more granular, least-privilege access control to your private applications. This tier also incorporates advanced threat intelligence feeds and more sophisticated policy controls, making it suitable for growing businesses with evolving security needs.' },
                { id: 'cs-pa-ent', name: 'Enterprise', price: 110, description: 'As the complete Prisma Access suite, the Enterprise plan offers the highest level of security, visibility, and control for large organizations. It encompasses all features of the lower tiers and adds advanced capabilities such as proactive threat hunting, deep security analytics, and comprehensive data loss prevention (DLP) across your entire network. This plan is designed for enterprises that require a robust, all-encompassing SASE architecture.' },
              ]}
            },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/', logoPath: 'companies/netskope/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-netskope-quote', name: 'Custom Quote', description: 'Netskope\'s Security Service Edge (SSE) is a data-centric, cloud-native platform that provides unparalleled visibility and real-time data and threat protection when accessing cloud services, websites, and private apps. It integrates Cloud Access Security Broker (CASB), Secure Web Gateway (SWG), and Zero Trust Network Access (ZTNA) into a single, cohesive solution.\n\nBecause every organization\'s needs are unique, pricing is provided through a custom quote based on the number of users, data usage, and specific features required. Contact us to design a package that fits your security strategy.' }] }
            },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cs-cisco-dns', name: 'DNS Security Essentials', price: 2.70, description: 'Cisco Umbrella\'s DNS Security Essentials package provides the first line of defense against threats on the internet. By enforcing security at the DNS layer, it blocks requests to malicious domains, phishing sites, and malware command-and-control servers before a connection is ever established. It\'s a simple, effective way to protect all devices on your network with minimal latency.' },
                { id: 'cs-cisco-sig', name: 'SIG Essentials', price: 5.40, description: 'The Secure Internet Gateway (SIG) Essentials package is a comprehensive cloud-delivered security service. It includes all the features of DNS Security Essentials and adds a secure web gateway (SWG) for full URL and file inspection, a cloud-delivered firewall (FWaaS), and Cloud Access Security Broker (CASB) functionality. This unified solution provides deeper visibility and control to protect your users from a broader range of threats.' },
              ]}
            },
            { id: 'cloudsec-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/', logoPath: 'companies/forcepoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-forcepoint-quote', name: 'Custom Quote', description: 'Forcepoint offers a data-first SASE platform that uniquely converges networking and security to protect users and data wherever they are. The solution focuses on understanding user behavior and the flow of data to apply dynamic, risk-based security policies. This adaptive approach ensures that security is applied intelligently, without hindering productivity.\n\nForcepoint\'s integrated platform includes ZTNA, CASB, and SWG capabilities. Contact us for a tailored quote based on your specific data protection and access control requirements.' }] }
            },
            { id: 'cloudsec-iboss', name: 'iboss', url: 'https://www.iboss.com/', logoPath: 'companies/iboss/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-iboss-quote', name: 'Custom Quote', description: 'The iboss SSE platform is built on a unique containerized architecture, providing customers with dedicated IP addresses and ensuring that data is processed in the country of their choice for data sovereignty. This allows for granular control over security policies, data routing, and logging, delivering the security of on-premise appliances with the scalability and flexibility of the cloud.\n\nThis approach is ideal for organizations with strict compliance or data residency requirements. Contact us to receive a custom quote based on your specific needs.' }] }
            },
            { id: 'cloudsec-fortinet-sse', name: 'Fortinet SSE', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-fortinet-quote', name: 'Custom Quote', description: 'Fortinet\'s comprehensive SSE solution provides secure access for remote users through a single, unified agent that leverages the full power of the Fortinet Security Fabric. It tightly integrates Zero Trust Network Access (ZTNA), Secure Web Gateway (SWG), and Cloud Access Security Broker (CASB) functionalities, all managed from a single console.\n\nThis unified approach simplifies management, reduces complexity, and ensures consistent security policies across your entire organization. Contact us for a quote that includes all the necessary components for your unified SASE strategy.' }] }
            },
            { id: 'cloudsec-skyhigh-sse', name: 'Skyhigh Security', url: 'https://www.skyhighsecurity.com/', logoPath: 'companies/skyhigh-security/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cs-skyhigh-quote', name: 'Custom Quote', description: 'The Skyhigh Security SSE portfolio is designed to be data-aware, protecting your sensitive information across the web, cloud, and private applications from a single, cloud-native platform. It provides a unified set of security policies for data loss prevention (DLP), threat protection, and access control that consistently follow your data as it moves between different environments.\n\nThis ensures robust protection no matter where your users are or what resources they access. Contact us for a custom quote based on your data protection needs.' }] }
            },
        ]
    },
    {
        categoryName: "Contact Center",
        categoryIcon: "Headset",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/', logoPath: 'companies/nice/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-nice-essentials', name: 'Essentials', price: 90, description: 'The NICE Essentials plan provides a robust, cloud-native contact center solution ideal for small to mid-sized teams. It delivers powerful omnichannel routing capabilities, ensuring that customer interactions from voice, email, and chat are directed to the right agent every time. Key features include a sophisticated IVR for self-service and standard reporting to track key performance metrics.', demoUrl: 'https://www.youtube.com/embed/668nU4sgk-c' },
                { id: 'cc-nice-advanced', name: 'Advanced', price: 110, description: 'Building on the Essentials plan, the Advanced tier integrates a full Workforce Optimization (WFO) suite. This includes tools for performance management, quality management, and agent coaching. It is designed for businesses focused on improving agent productivity and the overall quality of customer interactions, providing managers with the insights needed to effectively lead their teams.' },
                { id: 'cc-nice-complete', name: 'Complete', price: 130, description: 'The Complete plan is the ultimate enterprise-grade suite, offering advanced analytics and AI-driven insights. This tier includes customer journey orchestration to map and improve the entire customer experience, as well as proactive outreach capabilities for sales and service. It\'s designed for large organizations that want to leverage data to create highly personalized and efficient customer interactions.' },
              ]}
            },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/', logoPath: 'companies/genesys/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-genesys-1', name: 'Cloud CX 1', price: 75, description: 'Genesys Cloud CX 1 is a voice-centric contact center solution perfect for teams that primarily handle phone-based interactions. It provides all the essential tools, including robust inbound and outbound calling capabilities, an intuitive IVR builder for customer self-service, call recording for quality assurance, and foundational reporting to monitor performance.' },
                { id: 'cc-genesys-2', name: 'Cloud CX 2', price: 110, description: 'The Cloud CX 2 plan expands your capabilities to a full omnichannel experience, integrating email, web chat, and SMS channels alongside voice. This tier introduces AI-powered features like agent assistance, which provides real-time suggestions to agents during conversations. It also includes quality management tools to help you review interactions and coach your team effectively.' },
                { id: 'cc-genesys-3', name: 'Cloud CX 3', price: 140, description: 'Cloud CX 3 is the advanced, all-in-one suite designed for optimizing your entire contact center operation. It includes everything in CX 2 plus a comprehensive workforce engagement management (WEM) solution for forecasting and scheduling. This tier also features predictive engagement to proactively interact with web visitors and offers extensive customization and integration options to tailor the platform to your specific business needs.' },
              ]}
            },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', logoPath: 'companies/talkdesk/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-talkdesk-essentials', name: 'CX Cloud Essentials', price: 75, description: 'Talkdesk\'s CX Cloud Essentials is a powerful, all-in-one contact center solution designed to get small businesses up and running quickly. It provides all the fundamental features needed for exceptional customer service, including enterprise-grade voice capabilities, a flexible IVR system, and real-time reporting dashboards. It\'s a perfect starting point for businesses looking to move to the cloud.' },
                { id: 'cc-talkdesk-elevate', name: 'CX Cloud Elevate', price: 95, description: 'The Elevate plan is designed for growing businesses that need to expand beyond voice. It adds full omnichannel support, including email, chat, and social media channels. This tier also introduces a Virtual Agent for automating common customer inquiries and includes screen recording for a complete view of the agent-customer interaction, which is invaluable for training and quality assurance.' },
                { id: 'cc-talkdesk-elite', name: 'CX Cloud Elite', price: 125, description: 'Designed for large, complex contact center operations, the Elite plan offers a comprehensive suite of advanced tools. It includes a full workforce management (WFM) solution for scheduling and forecasting, as well as quality management (QM) for systematic interaction reviews. This plan provides the deep analytics and operational control needed to manage large teams and optimize performance at scale.' },
              ]}
            },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', logoPath: 'companies/five9/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-five9-core', name: 'Core', price: 149, description: 'The Five9 Core package provides a comprehensive, voice-centric cloud contact center solution. It includes all the essential tools for managing inbound and outbound calls, such as a powerful IVR for customer self-service, skills-based routing to connect customers with the right agent, and standard reporting features to track key metrics.' },
                { id: 'cc-five9-premium', name: 'Premium', price: 169, description: 'The Premium package enhances the Core offering by adding full omnichannel capabilities. This allows your agents to seamlessly engage with customers across a variety of digital channels, including email, web chat, and social media, all from a single, unified interface. This ensures a consistent customer experience regardless of the communication channel.' },
                { id: 'cc-five9-optimum', name: 'Optimum', price: 199, description: 'Designed for data-driven contact centers, the Optimum package includes advanced features for deep operational insights. This tier adds powerful tools like interaction analytics with sentiment analysis to understand customer intent, as well as a full workforce management (WFM) suite to optimize agent scheduling and forecasting. It provides the tools needed to drive efficiency and performance at scale.' },
              ]}
            },
            { id: 'cc-aws', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', logoPath: 'companies/amazon-connect/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-aws-quote', name: 'Pay-per-use', description: 'Amazon Connect is a highly flexible, pay-as-you-go cloud contact center that allows you to scale your operations up or down with demand. There are no long-term contracts or minimum monthly fees; you pay only for the time agents are actively engaged with customers, plus any associated telephony and messaging charges.\n\nThis model makes it incredibly cost-effective for businesses of all sizes, from startups to large enterprises. Because pricing depends on usage, contact us for a detailed estimate based on your projected call volume, agent hours, and feature requirements.' }] }
            },
            { id: 'cc-8x8', name: '8x8', url: 'https://www.8x8.com/', logoPath: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22108%22%20height%3D%2232%22%20viewBox%3D%220%200%20108%2032%22%3E%3Ctext%20x%3D%220%22%20y%3D%2226%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2232%22%20font-weight%3D%22bold%22%20fill%3D%22%23E12D53%22%3E8x8%3C%2Ftext%3E%3C%2Fsvg%3E',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-8x8-x6', name: 'X6', price: 85, description: 'The 8x8 X6 plan offers a voice-focused contact center that is deeply integrated with 8x8\'s robust Unified Communications (UCaaS) platform. This plan is ideal for teams that need advanced calling features, skills-based routing to ensure customers reach the right expert, and detailed analytics on call performance. It provides a single platform for both internal and external communications.' },
                { id: 'cc-8x8-x7', name: 'X7', price: 110, description: 'Building on the X6 plan, the X7 tier introduces a full omnichannel experience. It allows you to engage with customers across their preferred channels, including web chat, email, and social media. This plan also adds valuable tools like co-browsing for interactive support and a quality management suite for reviewing interactions and coaching agents, creating a more holistic view of the customer journey.' },
                { id: 'cc-8x8-x8', name: 'X8', price: 140, description: 'The X8 plan is 8x8\'s most advanced offering, designed for data-driven contact centers. It includes everything in X7 and adds a comprehensive workforce management (WFM) solution for optimizing schedules and forecasts. Additionally, it provides powerful speech and text analytics to uncover insights from your customer conversations, helping you improve processes and customer satisfaction at an enterprise scale.' },
              ]}
            },
            { id: 'cc-ringcentral', name: 'RingCentral Contact Center', url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cc-ringcentral-quote', name: 'Custom Packages', description: 'RingCentral offers highly customizable contact center solutions that are tightly integrated with its award-winning MVP (Message, Video, Phone) platform. This unified approach streamlines workflows and provides a seamless experience for both agents and administrators. Whether you need a voice-only solution or a full omnichannel suite with advanced AI and workforce management, RingCentral can build a package to fit.\n\nDue to the host of degree of customization, pricing is provided on a quote basis. Contact us to discuss your specific needs regarding agent count, required features, and integration points.' }] }
            },
            { id: 'cc-dialpad', name: 'Dialpad Contact Center', url: 'https://www.dialpad.com/', logoPath: 'companies/dialpad/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'cc-dialpad-pro', name: 'Pro', price: 80, description: 'Dialpad\'s Pro plan delivers a modern, AI-powered contact center experience with full omnichannel support. A key differentiator is Dialpad Ai, which provides real-time transcriptions and suggests answers to agents during live calls, boosting efficiency and consistency. This plan requires a minimum of 3 agents and is ideal for teams looking to leverage AI for better performance.' },
                { id: 'cc-dialpad-ent', name: 'Enterprise', price: 150, description: 'The Enterprise plan is designed for larger organizations and includes all Pro features plus the ability to manage an unlimited number of contact centers. It also provides advanced analytics for deep insights into performance and customer behavior. A guaranteed uptime SLA ensures maximum reliability for your mission-critical operations. This plan requires a minimum of 50 agents.' },
              ]}
            },
            { id: 'cc-zoom', name: 'Zoom', url: 'https://zoom.us/', logoPath: 'companies/zoom/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'cc-zoom-standard', name: 'Contact Center', price: 69, description: 'Leverage the familiarity and reliability of the Zoom platform with our omnichannel Contact Center solution. It seamlessly integrates voice, video, web chat, and SMS into the Zoom ecosystem your team already knows and loves. This unified experience simplifies agent workflows and allows you to escalate any interaction to a video call with a single click, providing a more personal and effective way to resolve customer issues.' },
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
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-yellow-quote', name: 'Enterprise Conversational AI', description: 'Yellow.ai offers a comprehensive, end-to-end automation platform designed to enhance both customer and employee experiences. Powered by advanced generative AI, it enables the creation of sophisticated voice bots and chatbots that can handle complex inquiries across more than 35 channels. The platform is built for enterprise scale, providing robust analytics, security, and integration capabilities.\n\nThis solution helps businesses automate support, sales, and HR processes, leading to significant cost savings and improved satisfaction. Contact us for a custom enterprise quote based on your automation goals.' }] }
            },
            {
                id: 'cc-ai-observe-ai',
                name: 'Observe.AI',
                url: 'https://www.observe.ai/',
                logoPath: 'companies/observe-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-observe-quote', name: 'AI-Powered Conversation Intelligence', description: 'Observe.AI is a conversation intelligence platform that uses AI to analyze 100% of customer interactions in your contact center. It provides deep insights into agent performance, customer sentiment, and compliance adherence. This data empowers managers to deliver targeted coaching and improve agent effectiveness, leading to better business outcomes.\n\nThe platform includes features like automated quality management, agent performance dashboards, and real-time agent assistance. Contact us for pricing details based on the number of agents and interactions.' }] }
            },
            {
                id: 'cc-ai-kore-ai',
                name: 'Kore.ai',
                url: 'https://kore.ai/',
                logoPath: 'companies/kore-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-kore-quote', name: 'Experience Optimization Platform', description: 'Kore.ai provides an enterprise-grade conversational AI platform that enables businesses to design, build, and deploy intelligent virtual assistants (IVAs). These IVAs can automate a wide range of interactions for both customers and employees, from answering support questions to processing transactions. The platform is known for its advanced Natural Language Processing (NLP), multi-turn dialog management, and seamless integration capabilities.\n\nBuild bots once and deploy them across voice, web, mobile, and social channels. Contact us for a custom quote based on your specific use cases and volume.' }] }
            },
             {
                id: 'cc-ai-cresta', name: 'Cresta', url: 'https://cresta.com/', logoPath: 'companies/cresta/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-cresta-quote', name: 'Real-Time Intelligence', description: 'Cresta is an AI platform that provides real-time intelligence to contact center agents during live conversations. It listens to calls and provides agents with on-the-spot coaching, suggested responses, and compliance checklists. This helps to improve agent performance, ensure consistency, and boost key metrics like conversion rates and customer satisfaction.\n\nContact us for a demo and custom pricing.' }] }
            },
            {
                id: 'cc-ai-balto', name: 'Balto', url: 'https://www.balto.ai/', logoPath: 'companies/balto/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cc-ai-balto-quote', name: 'Real-Time Guidance', description: 'Balto is a real-time guidance platform that scales excellent conversations across your entire contact center. It analyzes both sides of a conversation and provides agents with live recommendations on what to say, ensuring they are effective and compliant on every call. It\'s like having your best coach sitting next to every agent, all the time.\n\nContact us to see how Balto can improve your contact center\'s performance.' }] }
            },
        ]
    },
    {
        categoryName: "CPE",
        categoryIcon: "Router",
        providers: [
            { id: 'cpe-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cisco-quote', name: 'Hardware Quote', description: 'Cisco offers an extensive portfolio of industry-leading Customer Premises Equipment (CPE), including ISR routers, Catalyst switches, and Meraki security appliances. Renowned for their reliability, performance, and advanced features, Cisco hardware forms the backbone of countless enterprise networks worldwide.\n\nPricing for Cisco hardware and the associated software licensing (such as DNA Center) varies based on the specific models, feature sets, and support contracts required. Contact a certified Cisco partner for a detailed quote tailored to your network design.' }] }
            },
            { id: 'cpe-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-juniper-quote', name: 'Hardware Quote', description: 'Juniper Networks provides high-performance networking hardware designed for the most demanding enterprise and service provider environments. Their portfolio includes the MX series for routing, the EX series for switching, and the SRX series for next-generation security. Juniper is known for its robust and scalable Junos OS, which provides a consistent operating environment across all its products.\n\nContact a Juniper partner to discuss your requirements and receive a custom quote for hardware and support services.' }] }
            },
            { id: 'cpe-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-fortinet-quote', name: 'FortiGate Hardware', description: 'Fortinet\'s FortiGate appliances are high-performance Next-Generation Firewalls (NGFWs) that offer an integrated approach to security and networking. These devices combine firewall, SD-WAN, routing, and switching capabilities into a single platform, simplifying network architecture and reducing total cost of ownership. The Fortinet Security Fabric provides end-to-end security with a unified management console.\n\nContact a Fortinet partner for pricing on specific FortiGate models and their associated security service subscriptions (FortiGuard).' }] }
            },
            { id: 'cpe-adtran', name: 'Adtran', url: 'https://www.adtran.com/', logoPath: 'companies/adtran/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-adtran-quote', name: 'Hardware Quote', description: 'Adtran offers a broad portfolio of open, disaggregated networking and communications equipment. Their product line includes business routers, Ethernet switches, optical networking terminals (ONTs), and IP business gateways. Adtran solutions are designed to provide flexibility and choice, enabling service providers and businesses to build scalable and cost-effective networks.\n\nContact us for pricing and information on Adtran\'s wide range of CPE solutions to find the right fit for your network infrastructure.' }] }
            },
            { id: 'cpe-aruba', name: 'Aruba (HPE)', url: 'https://www.arubanetworks.com/', logoPath: 'companies/aruba/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-aruba-quote', name: 'Hardware Quote', description: 'Aruba, a Hewlett Packard Enterprise company, is a leading provider of next-generation networking solutions. Their portfolio includes high-performance Wi-Fi access points, campus and data center switches, and innovative SD-Branch solutions. Aruba is known for its AI-powered management (Aruba Central) and a strong focus on building secure, intelligent edge networks that support mobile and IoT initiatives.\n\nContact an Aruba partner for pricing on access points, switches, and software licensing.' }] }
            },
            { id: 'cpe-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', logoPath: 'companies/versa-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-versa-quote', name: 'Versa CSG', description: 'Versa Cloud Secure Gateways (CSG) are enterprise-class CPE appliances specifically designed for the Versa Secure SD-WAN and SASE platform. These devices are available in a range of models to fit various branch office sizes and performance requirements. They combine full-featured SD-WAN, routing, and advanced security into a single piece of hardware, simplifying deployment and management.\n\nHardware is procured as part of a complete Versa solution. Contact us for a quote based on your required hardware models and software subscription tiers.' }] }
            },
            { id: 'cpe-cradlepoint', name: 'Cradlepoint', url: 'https://cradlepoint.com/', logoPath: 'companies/cradlepoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'cpe-cradlepoint-quote', name: 'Wireless WAN Edge', description: 'Cradlepoint is the industry leader in cloud-delivered 4G LTE and 5G wireless network edge solutions. Their portfolio includes a wide range of routers and adapters designed for branch, mobile, and IoT applications. Cradlepoint devices are "cellular-first," making them ideal for primary connectivity in hard-to-wire locations, mobile fleets, or as a high-performance failover solution.\n\nHardware is bundled with a subscription to their NetCloud service for management and support. Contact us for a quote on the right hardware and service plan for your use case.' }] }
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
                    { id: 'crm-sf-essentials', name: 'Sales Essentials', price: 25, trialUrl: 'https://www.salesforce.com/form/signup/freetrial-sales-ee/', description: 'Salesforce Essentials is an out-of-the-box CRM designed specifically for small businesses. It provides a simple, intuitive interface for managing leads, accounts, contacts, and opportunities. With its easy setup and guided onboarding, you can get your sales team up and running quickly, helping you to find more customers and close deals faster. This plan is for up to 10 users.' },
                    { id: 'crm-sf-professional', name: 'Professional', price: 75, description: 'The Professional edition is a complete CRM solution for teams of any size. It includes all the features of Essentials and adds powerful tools like rules-based lead scoring, collaborative forecasting, and customizable dashboards and reports. This allows you to tailor the CRM to your specific sales process and gain deeper insights into your business performance.' },
                    { id: 'crm-sf-enterprise', name: 'Enterprise', price: 150, description: 'Salesforce Enterprise is a deeply customizable CRM for large and complex businesses. It provides advanced features like workflow and approval automation to streamline your business processes, as well as robust API access for integration with other enterprise systems. This edition gives you the power and flexibility to manage every aspect of your sales cycle at scale.' },
                ]}
            },
            {
                id: 'crm-hubspot',
                name: 'HubSpot',
                url: 'https://www.hubspot.com/', logoPath: 'companies/hubspot/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-hubspot-starter', name: 'Starter', price: 45, description: 'The HubSpot Starter CRM Suite provides an all-in-one platform with essential tools for marketing, sales, and customer service. It includes features like email marketing, landing pages, lead management, and live chat. This plan is designed for growing businesses that want to align their teams on a single, easy-to-use platform. The price shown is for 2 users per month.' },
                    { id: 'crm-hubspot-pro', name: 'Professional', price: 800, description: 'The Professional CRM Suite is built for teams that need to scale their operations with more powerful tools and automation. It includes advanced marketing automation, sophisticated sales workflows, custom reporting, and A/B testing. This plan empowers you to optimize your entire customer lifecycle, from acquisition to retention. The price shown is for 5 users per month.' },
                ]}
            },
            {
                id: 'crm-zoho',
                name: 'Zoho CRM',
                url: 'https://www.zoho.com/crm/', logoPath: 'companies/zoho/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-zoho-standard', name: 'Standard', price: 14, description: 'Zoho CRM\'s Standard edition offers a solid feature set for small and mid-sized businesses. It includes sales force automation tools like scoring rules to prioritize leads, workflows to automate routine tasks, and the ability to manage multiple sales pipelines. It\'s an affordable and powerful way to organize your sales process.' },
                    { id: 'crm-zoho-pro', name: 'Professional', price: 23, description: 'The Professional edition includes everything in Standard and adds more advanced capabilities. Get real-time customer notifications with SalesSignals, manage complex business processes with Blueprint, and handle sales quotes and invoices with built-in inventory management. This plan is ideal for businesses looking to streamline their sales operations further.' },
                    { id: 'crm-zoho-enterprise', name: 'Enterprise', price: 40, description: 'Zoho\'s Enterprise edition leverages the power of AI with Zia, an AI-powered assistant that provides predictions, suggestions, and alerts. This plan also offers advanced customization with custom modules, multi-user portals for clients and partners, and more sophisticated analytics, making it a true enterprise-level CRM solution.' },
                ]}
            },
            {
                id: 'crm-msdynamics',
                name: 'Microsoft Dynamics 365',
                url: 'https://dynamics.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-ms-sales-pro', name: 'Sales Professional', price: 65, description: 'Dynamics 365 Sales Professional provides core sales force automation capabilities that are deeply integrated with the Microsoft ecosystem. If your team lives in Outlook and Teams, this CRM provides a seamless experience, allowing you to track leads and opportunities without switching applications. It\'s a powerful solution for businesses invested in Microsoft 365.' },
                    { id: 'crm-ms-sales-ent', name: 'Sales Enterprise', price: 95, description: 'The Sales Enterprise license includes all the features of Professional and adds a layer of intelligence and automation. It provides contextual insights to help sellers build relationships, sales playbooks to standardize best practices, and extensive customization options. This plan is designed for enterprise sales organizations that need a full-fledged, adaptable sales solution.' },
                ]}
            },
            {
                id: 'crm-freshworks',
                name: 'Freshworks',
                url: 'https://www.freshworks.com/crm/', logoPath: 'companies/freshworks/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-fresh-growth', name: 'Growth', price: 29, description: 'Freshsales Growth is designed for rapidly growing teams. It offers a visual sales pipeline, AI-powered contact scoring to identify your best leads, and built-in phone and email to engage with prospects directly from the CRM. This plan provides a comprehensive and intuitive platform for managing your sales process.' },
                    { id: 'crm-fresh-pro', name: 'Pro', price: 69, description: 'The Pro plan builds on the Growth features by adding advanced reporting and analytics, the ability to manage multiple sales pipelines, and AI-based deal insights that provide recommendations and predict revenue. It\'s ideal for scaling teams that need deeper visibility and more powerful automation to drive performance.' },
                    { id: 'crm-fresh-ent', name: 'Enterprise', price: 125, description: 'Freshsales Enterprise is the top-tier plan for large organizations with complex needs. It includes everything in Pro plus custom modules to tailor the CRM to your unique business, advanced governance and security controls, and a dedicated account manager to ensure your success. This plan offers the ultimate in flexibility and support for enterprise-level sales operations.' },
                ]}
            },
            {
                id: 'crm-oracle-netsuite',
                name: 'Oracle NetSuite CRM',
                url: 'https://www.netsuite.com/', logoPath: 'companies/oracle-netsuite/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'crm-netsuite-quote', name: 'NetSuite CRM', description: 'NetSuite CRM is not just a standalone product, but a fully integrated component of the NetSuite ERP system. This provides a true 360-degree view of your customer, from lead generation and sales forecasting to order fulfillment and support. It seamlessly manages the entire customer lifecycle, providing real-time data and insights across all departments.\n\nBecause it is part of a larger ERP suite, pricing is provided on a custom quote basis, tailored to your company\'s specific modules, user count, and business needs.' }] }
            },
             {
                id: 'crm-pipedrive',
                name: 'Pipedrive',
                url: 'https://www.pipedrive.com/', logoPath: 'companies/pipedrive/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-pipedrive-essential', name: 'Essential', price: 15, description: 'Pipedrive\'s Essential plan is designed for small teams and focuses on its highly visual and intuitive sales pipeline. It helps you organize your leads, track deals, and manage activities with a simple drag-and-drop interface. It\'s a great tool for getting started with a structured sales process.'},
                    { id: 'crm-pipedrive-advanced', name: 'Advanced', price: 29, description: 'The Advanced plan adds powerful automation features, allowing you to automate repetitive tasks and nurture leads with email sync and templates. It provides more tools to streamline your sales process and engage with customers more effectively.' },
                ]}
            },
             {
                id: 'crm-monday',
                name: 'monday.com',
                url: 'https://www.monday.com/', logoPath: 'companies/monday-com/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'crm-monday-pro', name: 'Sales CRM Pro', price: 20, description: 'monday.com\'s Sales CRM Pro plan provides a highly customizable platform for managing your entire sales cycle. It offers unlimited pipelines, advanced account and contact management, and powerful automation to streamline your workflows. It\'s a flexible solution that can be adapted to fit any sales process.' },
                    { id: 'crm-monday-enterprise', name: 'Sales CRM Enterprise', price: 30, description: 'The Enterprise plan is for larger teams and includes advanced features like enterprise-grade security and governance, multi-level permissions, and premium support. It also provides advanced reporting and analytics to give you a complete view of your sales performance.' },
                ]}
            },
        ]
    },
    {
        categoryName: "Data Analytics",
        categoryIcon: "BarChart",
        providers: [
            { id: 'da-tableau', name: 'Tableau (Salesforce)', url: 'https://www.tableau.com/', logoPath: 'companies/tableau/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-tableau-creator', name: 'Creator', price: 70, trialUrl: 'https://www.tableau.com/products/trial', description: 'The Tableau Creator license is designed for analysts and power users who need to connect to data sources, perform complex data prep, and design interactive visualizations and dashboards. A Creator license includes Tableau Desktop, Tableau Prep Builder, and one Creator license on Tableau Server or Cloud, providing an end-to-end analytics workflow.' },
                { id: 'da-tableau-explorer', name: 'Explorer', price: 35, description: 'The Explorer license is for business users who want to explore governed, self-service analytics. Explorers can access and analyze published data sources, create and customize their own dashboards, and share their insights with others. They can perform a full range of data exploration without needing to create data sources from scratch.' },
                { id: 'da-tableau-viewer', name: 'Viewer', price: 12, description: 'The Viewer license is for users who need to view and interact with existing dashboards and visualizations. Viewers can access published content, apply filters, download summary data, and subscribe to dashboards to receive updates. This is the most cost-effective way to scale analytics to a broad audience within your organization.' },
              ]}
            },
            { id: 'da-powerbi', name: 'Microsoft Power BI', url: 'https://powerbi.microsoft.com/', logoPath: 'companies/microsoft-power-bi/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-pbi-pro', name: 'Pro', price: 10, description: 'Power BI Pro is a per-user license that allows individuals to build reports and dashboards with Power BI Desktop and then publish and share that content with other Pro users in the Power BI service. It is a cost-effective solution for self-service analytics and collaboration within teams and departments.' },
                { id: 'da-pbi-ppu', name: 'Premium Per User', price: 20, description: 'Power BI Premium Per User (PPU) includes all the capabilities of Power BI Pro and provides access to a host of premium features. This includes larger data models, paginated reports, AI-powered insights, and more frequent data refreshes. PPU is designed for users who need enterprise-grade features without purchasing a full Premium capacity.' },
              ]}
            },
            { id: 'da-qlik', name: 'Qlik', url: 'https://www.qlik.com/', logoPath: 'companies/qlik/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-qlik-bus', name: 'Business', price: 30, description: 'Qlik Sense Business is a complete SaaS solution that enables teams and groups to create and share interactive data analytics applications. It features Qlik\'s powerful Associative Engine, which allows users to freely explore data in any direction. The platform is designed for collaboration, with shared workspaces and a centralized hub for all analytics content.' },
                { id: 'da-qlik-ent', name: 'Enterprise SaaS', price: 70, description: 'Qlik Sense Enterprise SaaS is built for large-scale enterprise deployments. It offers advanced governance features, higher capacity limits, and a wider range of data connectivity and integration options. This tier is designed to support a full spectrum of analytics use cases, from self-service exploration to guided analytics and embedded applications, across the entire organization.' },
              ]}
            },
            { id: 'da-looker', name: 'Looker (Google)', url: 'https://cloud.google.com/looker', logoPath: 'companies/looker/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-looker-quote', name: 'Custom Platform', description: 'Looker is a modern business intelligence and data application platform that is part of Google Cloud. Its key differentiator is the LookML modeling layer, which provides a reusable, governed way to define business metrics and logic. This allows everyone in the organization to work from a single source of truth.\n\nLooker supports embedded analytics, custom data applications, and self-service exploration. Pricing is customized based on factors like instance size, database connections, and the number and type of users. Contact us for a detailed quote.' }] }
            },
            { id: 'da-domo', name: 'Domo', url: 'https://www.domo.com/', logoPath: 'companies/domo/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-domo-quote', name: 'Enterprise Platform', description: 'Domo is a cloud-native business intelligence platform that connects to hundreds of data sources and provides a comprehensive suite of tools for data transformation, visualization, and collaboration. It is designed to be an end-to-end solution, putting live, actionable data into the hands of business users at all levels.\n\nDomo\'s pricing model is consumption-based, focusing on data usage and queries rather than per-user seats, which can be cost-effective for large-scale deployments. Contact us to get a custom quote based on your data volume and analytics needs.' }] }
            },
            { id: 'da-thoughtspot', name: 'ThoughtSpot', url: 'https://www.thoughtspot.com/', logoPath: 'companies/thoughtspot/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-thoughtspot-quote', name: 'AI-Powered Analytics', description: 'ThoughtSpot is an AI-powered analytics platform that revolutionizes how business users get insights from data. Its primary interface is a simple search bar, allowing anyone to ask questions of their data in natural language and get back instant, auto-generated charts and visualizations. This empowers non-technical users to perform their own data analysis without relying on experts.\n\nThoughtSpot can be deployed in the cloud or on-premises. Pricing is usage-based, and we can provide a custom quote based on your specific deployment and data requirements.' }] }
            },
            { id: 'da-microstrategy', name: 'MicroStrategy', url: 'https://www.microstrategy.com/', logoPath: 'companies/microstrategy/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'da-microstrategy-quote', name: 'Enterprise Analytics', description: 'MicroStrategy is a comprehensive enterprise analytics platform known for its robust governance, scalability, and powerful semantic graph. A key feature is HyperIntelligence, which proactively delivers zero-click insights to users directly within their existing applications, such as email or Salesforce. The platform supports a wide range of analytics use cases, from pixel-perfect dossiers to self-service exploration and mobile analytics.\n\nContact us for detailed pricing on MicroStrategy\'s platform and licensing options.' }] }
            },
            { id: 'da-alteryx', name: 'Alteryx', url: 'https://www.alteryx.com/', logoPath: 'companies/alteryx/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'da-alteryx-designer', name: 'Designer', price: 5195, description: 'Alteryx Designer is a powerful, code-free data science and analytics platform for analysts. It provides a drag-and-drop workflow environment to perform data preparation, blending, and advanced analytics, including spatial and predictive modeling. It empowers analysts to quickly deliver deep insights in hours, not weeks. The price is per user, per year.' },
                { id: 'da-alteryx-server', name: 'Server', price: 0, description: 'Alteryx Server allows you to scale, share, and automate the analytical processes developed in Alteryx Designer. It provides a secure and governed environment for collaboration and enables the deployment of analytical applications and macros. This allows business users to run their own models without needing to be analytics experts. Contact us for server pricing, which is based on the number of CPU cores.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Data Center Services",
        categoryIcon: "Server",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/', logoPath: 'companies/equinix/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-equinix-quote', name: 'Custom Quote', trialUrl: 'https://www.equinix.com/contact-us', description: 'Equinix is the world\'s largest data center and colocation provider, offering unparalleled global reach and a rich ecosystem of network, cloud, and IT service providers. Their International Business Exchange™ (IBX®) data centers are critical hubs for interconnection, allowing businesses to directly and securely connect to their partners, customers, and cloud providers.\n\nWe provide custom quotes for rack space, power, cooling, and interconnection services based on your specific requirements. Contact us to leverage the power of the Equinix platform.' }] }
            },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/', logoPath: 'companies/digital-realty/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-digital-realty-quote', name: 'Custom Quote', description: 'Digital Realty operates a vast global portfolio of data centers, providing a full spectrum of colocation, interconnection, and hybrid cloud solutions. Their PlatformDIGITAL® enables customers to scale their digital business with a data-centric approach to infrastructure. They offer everything from single cabinets to multi-megawatt wholesale deployments.\n\nContact us for a customized quote based on your specific space, power, and connectivity needs across their global footprint.' }] }
            },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', logoPath: 'companies/cyxtera/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyxtera-quote', name: 'Colocation Quote', description: 'Cyxtera offers a global footprint of data centers with a strong focus on retail colocation and enterprise needs. They provide a secure and reliable environment for businesses to house their critical IT infrastructure. Cyxtera\'s Digital Exchange platform also enables on-demand connectivity to a rich ecosystem of service providers.\n\nWe offer custom colocation solutions including cabinets, cages, and suites. Contact us for a quote based on your specific requirements.' }] }
            },
            { id: 'dc-coresite', name: 'CoreSite', url: 'https://www.coresite.com/', logoPath: 'companies/coresite/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-coresite-quote', name: 'Custom Quote', description: 'CoreSite operates a network of high-performance, cloud-enabled data centers in key US markets. They are known for their network-dense facilities, making them an ideal choice for businesses that require low-latency connectivity to a wide range of cloud and network providers. CoreSite\'s Open Cloud Exchange® provides direct, scalable access to major public clouds.\n\nContact us for pricing on colocation and interconnection services tailored to your performance and connectivity needs.' }] }
            },
            { id: 'dc-qts', name: 'QTS', url: 'https://www.qtsdatacenters.com/', logoPath: 'companies/qts/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-qts-quote', name: 'Hybrid Colocation', description: 'QTS Realty Trust offers a comprehensive portfolio of data center solutions, ranging from wholesale and hyperscale deployments to hybrid colocation and cloud services. They are committed to sustainability, powering their data centers with renewable energy. Their service delivery platform provides real-time visibility and control over your deployed infrastructure.\n\nContact us to discuss a scalable and sustainable data center solution that meets your business needs.' }] }
            },
            { id: 'dc-cyrusone', name: 'CyrusOne', url: 'https://cyrusone.com/', logoPath: 'companies/cyrusone/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-cyrusone-quote', name: 'Enterprise Quote', description: 'CyrusOne specializes in providing highly reliable, enterprise-class data center colocation services. They are known for their operational excellence, robust security, and ability to deliver large, mission-critical deployments with speed and flexibility. Their facilities are designed to meet the needs of the most demanding enterprise and cloud customers.\n\nContact us for a quote on enterprise-grade colocation services designed for scalability and resilience.' }] }
            },
            { id: 'dc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', logoPath: 'companies/flexential/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-flexential-quote', name: 'Custom Quote', description: 'Flexential provides a comprehensive portfolio of hybrid IT solutions, combining a national footprint of data centers with cloud, connectivity, and managed services. They are focused on delivering tailored solutions that help businesses optimize their infrastructure, whether it\'s on-premises, in a colocation facility, or in the cloud.\n\nContact us for a custom quote on a hybrid IT solution that aligns with your business strategy and technical requirements.' }] }
            },
            { id: 'dc-tierpoint', name: 'TierPoint', url: 'https://www.tierpoint.com/', logoPath: 'companies/tierpoint/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'dc-tierpoint-quote', name: 'Custom Quote', description: 'TierPoint offers a comprehensive suite of IT infrastructure services designed to help businesses manage risk and improve agility. Their services include colocation, private cloud, disaster recovery, and managed security services, all delivered from a nationwide network of data centers. They focus on providing secure and compliant solutions, particularly for regulated industries.\n\nContact us to build a custom solution for your hybrid IT and data center needs.' }] }
            },
        ]
    },
    {
        categoryName: "Data Certifications & Attestations",
        categoryIcon: "BadgeCheck",
        providers: [
            {
                id: 'cert-align', name: 'A-LIGN', url: 'https://www.a-lign.com/', logoPath: 'companies/a-lign/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cert-align-quote', name: 'SOC 2 & ISO 27001 Readiness', description: 'A-LIGN is a technology-enabled cybersecurity and compliance firm that helps organizations navigate the complexities of certifications. We specialize in providing readiness assessments and audits for SOC 2 Type I and II, as well as ISO 27001. Our platform-driven approach streamlines the evidence collection process and ensures you are audit-ready.\n\nContact us for a custom quote for your compliance journey.' }] }
            },
            {
                id: 'cert-coalfire', name: 'Coalfire', url: 'https://www.coalfire.com/', logoPath: 'companies/coalfire/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cert-coalfire-quote', name: 'PCI DSS & Risk Assessment', description: 'Coalfire is a leading cybersecurity advisory and assessment firm. We provide comprehensive PCI DSS compliance services, as well as broader cybersecurity risk assessments and vulnerability management. Our experts work with you to identify risks, implement controls, and achieve the certifications needed to protect your business and your customers.\n\nContact us for a consultation and custom quote for PCI and risk assessment services.' }] }
            },
            {
                id: 'cert-schellman', name: 'Schellman', url: 'https://www.schellman.com/', logoPath: 'companies/schellman/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cert-schellman-quote', name: 'IT Attestation Services', description: 'Schellman is a top-tier global provider of attestation and compliance services. We offer a wide range of services including SOC, ISO, HIPAA, and FedRAMP assessments. Our team of experienced auditors provides the rigorous independent verification needed to build trust with your stakeholders and demonstrate your commitment to security.\n\nContact us for a detailed proposal for your organization\'s attestation and certification needs.' }] }
            }
        ]
    },
    {
        categoryName: "Desk Phones",
        categoryIcon: "Phone",
        providers: [
            {
                id: 'dp-yealink', name: 'Yealink', url: 'https://www.yealink.com/', logoPath: 'companies/yealink/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-yealink-t3', name: 'T3 Series', price: 80, description: 'The Yealink T3 series provides entry-level IP phones with a focus on ease of use and affordability. They are ideal for common area use or for users with light call volume needs, offering excellent audio quality and essential calling features.' },
                    { id: 'dp-yealink-t4u', name: 'T4U Series', price: 150, description: 'The T4U Series is a feature-rich IP phone for busy professionals. It offers a premium audio experience, dual USB ports for flexibility, and a high-resolution display. It is designed for enhanced collaboration and productivity.' },
                    { id: 'dp-yealink-t5w', name: 'T5W Series', price: 250, description: 'The T5W series represents Yealink\'s flagship smart business phones, featuring built-in Bluetooth, Wi-Fi, and an adjustable color touch screen. It is designed for executives and power users who need advanced features and seamless connectivity.' },
                ]}
            },
            {
                id: 'dp-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-cisco-7800', name: '7800 Series', price: 120, description: 'The Cisco 7800 Series is designed for small to large businesses seeking high-quality, reliable voice communications. These phones are easy to use and budget-friendly, offering excellent audio performance and basic to moderate calling features.' },
                    { id: 'dp-cisco-8800', name: '8800 Series', price: 280, description: 'The 8800 Series is a portfolio of premium IP phones that deliver superior audio performance, advanced features, and an intuitive user experience. Many models include high-resolution color displays and support for video calling, making them ideal for knowledge workers and executives.' },
                ]}
            },
            {
                id: 'dp-poly', name: 'Poly', url: 'https://www.poly.com/', logoPath: 'companies/poly/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-poly-vvx-250', name: 'VVX 250', price: 180, description: 'The Poly VVX 250 is a modern, high-quality IP phone for small and medium-sized businesses. It features a color display, Poly HD Voice for crystal-clear conversations, and is easy to deploy and manage.' },
                    { id: 'dp-poly-vvx-450', name: 'VVX 450', price: 260, description: 'The VVX 450 is a performance business media phone with a larger color display and more feature keys than the 250. It is designed for knowledge workers and call attendants who need high-quality voice and reliable performance.' },
                ]}
            },
            {
                id: 'dp-grandstream', name: 'Grandstream', url: 'https://www.grandstream.com/', logoPath: 'companies/grandstream/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-grandstream-grp', name: 'GRP Series', price: 90, description: 'The Grandstream GRP series offers carrier-grade IP phones with a sleek design and next-generation features. They are designed for mass deployment and easy management, offering a high-end experience at a competitive price point.' },
                    { id: 'dp-grandstream-gxp', name: 'GXP Series', price: 160, description: 'The GXP series provides more advanced IP phones for users who need access to additional features like integrated Bluetooth, video support, and more line keys. They are designed for power users and enterprise environments.' },
                ]}
            },
            {
                id: 'dp-snom', name: 'Snom', url: 'https://www.snom.com/', logoPath: 'companies/snom/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-snom-d717', name: 'D717', price: 130, description: 'The Snom D717 is a professional IP phone with a high-resolution color display and advanced features at an affordable price. It is known for its audio quality and robust build, making it a reliable choice for any business.' },
                    { id: 'dp-snom-d785', name: 'D785', price: 220, description: 'The D785 belongs to Snom\'s flagship line of IP phones. It features a large color display, a second screen for dynamic contact management, and integrated Bluetooth, providing a premium user experience for demanding users.' },
                ]}
            },
            {
                id: 'dp-avaya', name: 'Avaya', url: 'https://www.avaya.com/', logoPath: 'companies/avaya/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'dp-avaya-j139', name: 'J139', price: 110, description: 'The Avaya J139 is a cost-effective IP phone for basic business communications. It is ideal for users who make a low volume of calls but need a reliable, high-quality device.' },
                    { id: 'dp-avaya-j179', name: 'J179', price: 240, description: 'The J179 is a powerful IP phone for users who need a full range of features. It has a color display, more feature keys, and supports Wi-Fi and Bluetooth connectivity, making it a versatile device for the modern workplace.' },
                ]}
            }
        ]
    },
    {
        categoryName: "DevOps & DevSecOps",
        categoryIcon: "Settings",
        providers: [
            {
                id: 'devops-gitlab',
                name: 'GitLab',
                url: 'https://about.gitlab.com/',
                logoPath: 'companies/gitlab/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'devops-gitlab-premium', name: 'Premium', price: 29, description: 'GitLab Premium is a complete DevOps platform delivered as a single application. It provides project planning, source code management, CI/CD, and monitoring tools in one place, enabling teams to collaborate and deliver software faster.' },
                    { id: 'devops-gitlab-ultimate', name: 'Ultimate', price: 99, description: 'GitLab Ultimate includes all the features of Premium and adds advanced security capabilities, including Static and Dynamic Application Security Testing (SAST/DAST), dependency scanning, and compliance management, fully integrating security into the DevOps lifecycle.' },
                ]}
            },
            {
                id: 'devops-hashicorp',
                name: 'HashiCorp',
                url: 'https://www.hashicorp.com/',
                logoPath: 'companies/hashicorp/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'devops-hashicorp-quote', name: 'Terraform & Vault', description: 'HashiCorp provides industry-standard tools for cloud infrastructure automation. Terraform is the leading Infrastructure as Code (IaC) tool for provisioning and managing cloud resources, while Vault provides robust secrets management to secure your applications.\n\nContact us for enterprise pricing for the HashiCorp Cloud Platform.' }] }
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
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-netsuite-quote', name: 'NetSuite ERP', description: 'Oracle NetSuite is the world\'s #1 cloud ERP solution, providing a unified platform to manage all key business processes. From financials and accounting to inventory and order management, NetSuite gives you a real-time, 360-degree view of your business. It is designed to scale with growing companies, from pre-revenue startups to established enterprises.\n\nPricing is a subscription model tailored to your specific needs, based on the required modules, number of users, and company size. Contact us for a custom quote and to learn how NetSuite can streamline your operations.' }] }
            },
            {
                id: 'erp-sap-s4hana',
                name: 'SAP S/4HANA Cloud',
                url: 'https://www.sap.com/', logoPath: 'companies/sap/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-sap-quote', name: 'S/4HANA Cloud', description: 'SAP S/4HANA Cloud is a future-ready, intelligent ERP solution designed for large enterprises. It leverages in-memory computing to process vast amounts of data and uses artificial intelligence and machine learning to provide real-time insights and automate processes. Available in both public and private cloud editions, it offers unparalleled power and flexibility.\n\nAs a highly configurable enterprise solution, pricing is customized based on your specific deployment model, user access, and required business capabilities. Contact us for a detailed consultation and quote.' }] }
            },
            {
                id: 'erp-ms-business-central',
                name: 'Microsoft Dynamics 365 Business Central',
                url: 'https://dynamics.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'erp-ms-essentials', name: 'Essentials', price: 70, description: 'Dynamics 365 Business Central Essentials is a comprehensive business management solution for small and mid-sized businesses (SMBs). It unifies financials, sales, service, and operations into a single application. This plan is ideal for businesses that need robust financial management, supply chain, and project management capabilities.' },
                    { id: 'erp-ms-premium', name: 'Premium', price: 100, description: 'The Premium plan includes all the features of Essentials and adds comprehensive manufacturing and service order management modules. This makes it the perfect solution for SMBs with more complex operational needs, such as make-to-order or make-to-stock manufacturing, or those who manage a field service operation.' },
                ]}
            },
            {
                id: 'erp-infor',
                name: 'Infor CloudSuite',
                url: 'https://www.infor.com/', logoPath: 'companies/infor/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-infor-quote', name: 'Infor CloudSuite', description: 'Infor CloudSuite provides industry-specific cloud ERP solutions that are pre-configured with best practices for manufacturing, distribution, and service industries. Unlike generic ERP systems, Infor\'s solutions are designed to meet the specific challenges and regulatory requirements of your industry, reducing the need for costly customization. This approach helps accelerate deployment and time-to-value.\n\nContact us to discuss your industry-specific needs and receive a tailored quote for the appropriate CloudSuite solution.' }] }
            },
            {
                id: 'erp-acumatica',
                name: 'Acumatica',
                url: 'https://www.acumatica.com/', logoPath: 'companies/acumatica/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-acumatica-quote', name: 'Acumatica Cloud ERP', description: 'Acumatica is a flexible and mobile-friendly cloud ERP platform with a unique pricing model. Instead of charging per user, Acumatica\'s pricing is based on the computing resources you consume. This allows you to involve everyone in your organization, from employees to customers and partners, without incurring additional user license fees. It is an incredibly scalable solution for growing businesses.\n\nContact us for a detailed discussion about your transaction volume and business needs to get a customized resource-based quote.' }] }
            },
            {
                id: 'erp-epicor',
                name: 'Epicor',
                url: 'https://www.epicor.com/', logoPath: 'companies/epicor/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'erp-epicor-quote', name: 'Kinetic ERP', description: 'Epicor Kinetic is an ERP solution built with manufacturers, for manufacturers. It offers deep, industry-specific functionality that covers every aspect of the manufacturing process, from estimation and quoting to production and shipping. Available in both cloud and on-premises deployments, it provides the flexibility to choose the model that best fits your business.\n\nWhether you are a make-to-order, make-to-stock, or mixed-mode manufacturer, Epicor can be tailored to your needs. Contact us for a custom quote.' }] }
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
                        { id: 'xdr-pa-50u', name: '50 Users', price: 2000, description: 'Cortex XDR Prevent provides foundational security for up to 50 users, offering industry-leading next-generation antivirus capabilities and robust endpoint protection to stop malware, exploits, and ransomware before they can cause damage.' },
                        { id: 'xdr-pa-100u', name: '100 Users', price: 4000, description: 'Scaling to 100 users, Cortex XDR Prevent ensures comprehensive threat prevention for growing businesses. It combines machine learning and behavioral analytics to provide a strong defensive posture for all your endpoints.' },
                        { id: 'xdr-pa-500u', name: '500 Users', price: 18000, description: 'Cortex XDR Pro extends beyond prevention to include powerful detection and response capabilities. For 500 users, this plan integrates data from endpoint, network, and cloud sources, using AI-driven analytics to uncover stealthy attacks and simplify investigations.' },
                        { id: 'xdr-pa-1000u', name: '1000 Users', price: 35000, description: 'This plan offers comprehensive enterprise-wide visibility and response with Cortex XDR Pro for 1000 users. It provides a complete picture of an attack, from root cause to impact, enabling security teams to respond faster and more effectively.' },
                        { id: 'xdr-pa-5000u', name: '5000 Users', price: 150000, description: 'Designed for large-scale enterprise deployments, this 5000-user Cortex XDR Pro plan provides market-leading detection and response capabilities. It includes significant volume discounts and ensures your entire organization is protected by a unified security operations platform.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-pa-1g', name: '1GB Data', price: 150, description: 'Cortex XDR Cloud per GB provides detection and response capabilities for your cloud-native environments. This entry-level plan for 1GB of data per day is ideal for getting started with cloud security posture management and threat detection.' },
                        { id: 'xdr-pa-50g', name: '50GB Data', price: 6000, description: 'For organizations with growing cloud footprints, this plan covers 50GB of data per day. It offers deep visibility into cloud workloads, services, and account activity to detect misconfigurations, threats, and anomalous behavior.' },
                        { id: 'xdr-pa-100g', name: '100GB Data', price: 11000, description: 'This plan for 100GB of data per day provides extensive data analysis and threat hunting capabilities across your cloud infrastructure. It helps security teams proactively identify and mitigate risks in complex multi-cloud environments.' },
                        { id: 'xdr-pa-1t', name: '1TB Data', price: 100000, description: 'Designed for large-scale cloud environments, this plan ingests 1TB of data per day. It enables comprehensive security data lake capabilities, allowing for extensive historical analysis and advanced threat hunting across massive datasets.' },
                        { id: 'xdr-pa-2t', name: '2TB Data', price: 190000, description: 'This massive-scale data ingestion plan for 2TB per day is for the largest and most complex cloud deployments. It provides the ultimate in visibility and analytical power, enabling security teams to tackle the most sophisticated cloud-based threats.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/', logoPath: 'companies/crowdstrike/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'xdr-cs-50u', name: '50 Users', price: 2250, description: 'CrowdStrike Falcon Enterprise provides a comprehensive EDR solution for 50 users. It combines next-generation antivirus with integrated threat intelligence and immediate, deep visibility into endpoint activity, enabling faster detection and response.', demoUrl: 'https://www.youtube.com/embed/P8ySo0yYg_Y?autoplay=1' },
                        { id: 'xdr-cs-100u', name: '100 Users', price: 4500, description: 'Scaling to 100 users, Falcon Enterprise delivers a powerful endpoint detection and response solution for growing businesses. It ensures you have the tools to see and stop breaches across your entire endpoint estate.' },
                        { id: 'xdr-cs-500u', name: '500 Users', price: 20250, description: 'CrowdStrike Falcon Elite enhances the EDR capabilities with managed threat hunting. For 500 users, this plan provides proactive, 24/7 monitoring by CrowdStrike\'s team of security experts, who actively hunt for and help you remediate advanced threats.' },
                        { id: 'xdr-cs-1000u', name: '1000 Users', price: 39000, description: 'Falcon Elite for 1000 users brings expert-driven threat hunting to a larger scale. This ensures that even the most sophisticated, stealthy threats are identified and neutralized before they can cause a breach in your enterprise environment.' },
                        { id: 'xdr-cs-5000u', name: '5000 Users', price: 175000, description: 'This large-scale deployment of Falcon Elite for 5000 users offers maximum protection for your enterprise. You get the full power of the Falcon platform combined with a dedicated team of experts focused on securing your organization around the clock.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'xdr-cs-1g', name: '1GB Data', price: 160, description: 'CrowdStrike Falcon LogScale offers a modern log management solution. The Community Edition allows you to ingest up to 1GB of log data per day for free, providing a powerful tool for centralized logging and real-time threat hunting.' },
                        { id: 'xdr-cs-50g', name: '50GB Data', price: 6500, description: 'LogScale Enterprise for 50GB per day enables organizations to stream and retain all their security and observability data. Its index-free architecture allows for incredibly fast searching, empowering your team to investigate incidents and hunt for threats at speed.' },
                        { id: 'xdr-cs-100g', name: '100GB Data', price: 12000, description: 'For organizations with significant log volumes, this 100GB/day plan provides a scalable and cost-effective security data lake. It allows you to consolidate logs from across your entire IT stack for unified visibility and analysis.' },
                        { id: 'xdr-cs-1t', name: '1TB Data', price: 110000, description: 'This 1TB/day plan is for large-scale security data analysis. It provides the power to ingest massive amounts of data in real-time, enabling comprehensive threat detection and response across the largest and most complex environments.' },
                        { id: 'xdr-cs-2t', name: '2TB Data', price: 210000, description: 'For massive data ingestion and real-time threat detection, this 2TB/day plan offers unparalleled scale. It is designed for organizations that need to analyze vast security and operational datasets instantly to stay ahead of threats.' },
                    ]}
                ]}
            },
            { 
                id: 'xdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/', logoPath: 'companies/sentinelone/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-sentinelone-quote', name: 'Singularity Platform', description: 'The SentinelOne Singularity Platform is a modern, autonomous XDR solution that provides prevention, detection, and response capabilities in a single platform. It unifies security data from endpoints, cloud workloads, and identity sources to provide a comprehensive, real-time view of your entire security landscape.\n\nIts key strength is its AI-powered, automated response, which can autonomously remediate threats without human intervention. Contact us for a custom quote based on the number of endpoints and desired feature set.' }] }
            },
            { 
                id: 'xdr-cybereason', name: 'Cybereason', url: 'https://www.cybereason.com/', logoPath: 'companies/cybereason/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-cybereason-quote', name: 'Defense Platform', description: 'The Cybereason Defense Platform takes an "operation-centric" approach to XDR. Instead of generating a flood of individual alerts, it automatically correlates activities from across your entire IT stack to reveal a full attack story, or "MalOp" (Malicious Operation). This provides security analysts with the complete context of an attack, from root cause to every affected device and user.\n\nThis approach significantly reduces alert fatigue and enables security teams to understand and remediate threats faster. Contact us for pricing based on your environment.' }] }
            },
            { 
                id: 'xdr-microsoft', name: 'Microsoft 365 Defender', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-ms-e5', name: 'Microsoft 365 E5', price: 57, description: 'The Microsoft 365 E5 license is the most comprehensive subscription, offering an all-in-one solution for productivity and security. It includes the full Office 365 suite, advanced security tools like Microsoft Defender for Endpoint (EDR), Defender for Office 365, and Defender for Identity, providing a deeply integrated XDR experience across your entire Microsoft ecosystem.' },
                    { id: 'xdr-ms-e5sec', name: 'E5 Security Add-on', price: 12, description: 'For organizations that already have a Microsoft 365 E3 license, the E5 Security add-on provides a cost-effective way to get Microsoft\'s most advanced security capabilities. This includes the full XDR and identity protection suite, allowing you to upgrade your security posture without purchasing the full E5 productivity suite.' },
                ]}
            },
            { 
                id: 'xdr-trellix', name: 'Trellix', url: 'https://www.trellix.com/', logoPath: 'companies/trellix/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-trellix-quote', name: 'XDR Platform', description: 'The Trellix XDR platform is built on the principle of "living security"—an adaptable, intelligent system that learns and evolves to stay ahead of threats. It integrates data from a vast ecosystem of over 600 native and third-party security tools, unifying endpoint, network, cloud, and data security. This provides a comprehensive view of your security posture and enables faster, more accurate threat detection and response.\n\nContact us for pricing information on this extensible and open XDR platform.' }] }
            },
            {
                id: 'xdr-fortinet', name: 'Fortinet FortiXDR', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'xdr-fortinet-quote', name: 'FortiXDR', description: 'FortiXDR is an AI-powered XDR solution designed to automate security operations and accelerate threat response. It extends beyond the endpoint to correlate data from across the Fortinet Security Fabric, including firewalls, email, and cloud security. The platform uses AI to automatically investigate alerts, triage incidents, and define a response, significantly reducing the burden on security analysts.\n\nThis solution is ideal for organizations looking to improve their security operations efficiency. Contact us for a custom quote.' }] }
            },
            { 
                id: 'xdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/', logoPath: 'companies/sophos/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'xdr-sophos-adv', name: 'Intercept X Advanced', price: 28, description: 'Sophos Intercept X Advanced is a next-generation endpoint protection solution that goes beyond traditional antivirus. It utilizes a deep learning neural network to detect both known and unknown malware without relying on signatures. It also includes powerful anti-ransomware and anti-exploit technology to stop threats before they can execute. Price is per user, per year.' },
                    { id: 'xdr-sophos-xdr', name: 'Intercept X with XDR', price: 45, description: 'This plan includes all the protection of Intercept X Advanced and adds powerful Extended Detection and Response (XDR) capabilities. It allows security analysts to hunt for threats by cross-referencing data from endpoints, servers, firewalls, and email. This provides the deep visibility needed to investigate security incidents and proactively identify threats. Price is per user, per year.' },
                ]}
            },
        ]
    },
    {
        categoryName: "Firewall",
        categoryIcon: "Flame",
        providers: [
            { id: 'fw-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-paloalto-quote', name: 'PA-Series', description: 'Palo Alto Networks\' PA-Series are industry-leading Next-Generation Firewalls (NGFWs) that provide exceptional visibility and granular control over all traffic on your network. They classify all traffic, including encrypted traffic, based on application, user, and content. This allows you to create comprehensive security policies to safely enable applications and prevent modern cyber threats.\n\nContact a certified partner for a custom quote on the appropriate hardware model and threat prevention subscription services for your needs.' }] }
            },
            { id: 'fw-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-fortinet-quote', name: 'FortiGate', description: 'FortiGate firewalls are high-performance NGFWs that serve as the foundation of the Fortinet Security Fabric. They combine advanced security capabilities like intrusion prevention, web filtering, and antivirus with powerful networking features like SD-WAN and routing. This integrated approach simplifies network architecture and provides a lower total cost of ownership.\n\nWith a wide range of models available, from small desktop appliances to chassis-based systems for large data centers, there is a FortiGate for every need. Contact us for hardware and FortiGuard subscription pricing.' }] }
            },
            { id: 'fw-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-cisco-quote', name: 'Secure Firewall', description: 'Cisco Secure Firewall (formerly Firepower) provides comprehensive threat defense to protect your network from the edge to the data center. It integrates a proven firewall with advanced intrusion prevention and malware protection capabilities. With deep visibility and control, you can quickly detect and stop threats, and automate your network and security operations to save time and reduce complexity.\n\nCisco offers a range of hardware and virtual appliances to fit any deployment scenario. Contact a Cisco partner for a quote on hardware and licensing.' }] }
            },
            { id: 'fw-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-juniper-quote', name: 'SRX Series', description: 'Juniper\'s SRX Series Services Gateways are high-performance security platforms for campus, branch, and data center environments. They combine a next-generation firewall, advanced threat prevention, and robust networking capabilities in a single device. The SRX series provides granular visibility and control over users, applications, and traffic, all managed through the Juniper Security Director Cloud.\n\nSRX firewalls are available as physical appliances, virtual firewalls, and containerized firewalls. Contact us for a quote based on your specific performance and form-factor requirements.' }] }
            },
            { id: 'fw-checkpoint', name: 'Check Point', url: 'https://www.checkpoint.com/', logoPath: 'companies/check-point/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-checkpoint-quote', name: 'Quantum NGFW', description: 'Check Point Quantum Security Gateways are a line of Next-Generation Firewalls that provide top-rated threat prevention, scalability, and unified management. They protect against the most sophisticated cyber attacks with advanced security features like sandboxing, antivirus, and intrusion prevention. With a comprehensive range of models, Quantum gateways can secure everything from small branch offices to large enterprises and data centers.\n\nManagement is unified through a single console, providing consistent visibility and policy control. Contact us for a custom quote on hardware and subscription bundles.' }] }
            },
            { id: 'fw-watchguard', name: 'WatchGuard', url: 'https://www.watchguard.com/', logoPath: 'companies/watchguard/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-watchguard-quote', name: 'Firebox', description: 'WatchGuard Firebox appliances are designed to provide enterprise-grade security that is easy to deploy and manage, making them an ideal choice for small to mid-sized businesses (SMBs) and distributed enterprises. They offer a complete Unified Threat Management (UTM) solution, bundling services like intrusion prevention, gateway antivirus, and application control into a single appliance.\n\nWatchGuard\'s focus on simplicity and visibility allows IT teams to protect their business without needing a dedicated security staff. Contact a partner for pricing on Firebox hardware and service bundles.' }] }
            },
            { id: 'fw-sonicwall', name: 'SonicWall', url: 'https://www.sonicwall.com/', logoPath: 'companies/sonicwall/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'fw-sonicwall-quote', name: 'TZ/NSa/NSp Series', description: 'SonicWall offers a broad range of firewalls designed to meet the needs of businesses of all sizes. The TZ series provides an entry-level UTM solution for small businesses, while the NSa series scales to mid-sized enterprises. The NSp series is built for the most demanding large enterprises and data centers. All SonicWall firewalls feature their patented Reassembly-Free Deep Packet Inspection (RFDPI) for advanced threat protection without performance degradation.\n\nContact us for a quote on the right firewall appliance and security services for your business.' }] }
            },
        ]
    },
    {
        categoryName: "Internet Access",
        categoryIcon: "Signal",
        providers: [
            { 
                id: 'dia-att', 
                name: 'AT&T', 
                url: 'https://www.att.com/', logoPath: 'companies/att/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-att-100m', name: '100 Mbps', price: 600, description: 'AT&T\'s 100 Mbps Dedicated Internet Access provides a symmetrical, fiber-optic connection for businesses that require reliable, high-performance connectivity. This service is ideal for supporting cloud applications, VoIP, and other business-critical systems. It comes with a stringent Service Level Agreement (SLA) guaranteeing uptime and performance.' },
                    { id: 'dia-att-200m', name: '200 Mbps', price: 800, description: 'Step up to 200 Mbps of symmetrical, dedicated bandwidth to support growing business demands. This plan is perfect for businesses with increasing cloud usage, more employees, and a greater need for consistent speed for applications like video conferencing and large file transfers.' },
                    { id: 'dia-att-500m', name: '500 Mbps', price: 1200, description: 'Our 500 Mbps dedicated fiber connection is designed for data-heavy operations. It provides ample bandwidth for multiple office locations, business-critical server hosting, and supporting a large number of simultaneous users and applications without any compromise on performance.' },
                    { id: 'dia-att-1g', name: '1 Gbps', price: 2000, description: 'Achieve enterprise-grade speed and reliability with our 1 Gbps dedicated internet service. This plan provides a massive, symmetrical connection capable of handling the most demanding workloads, including large-scale data replication, high-definition video streaming, and supporting hundreds of employees.' },
                    { id: 'dia-att-2g', name: '2 Gbps', price: 3500, description: 'The 2 Gbps dedicated fiber connection is for organizations with very high bandwidth requirements. It is suitable for large enterprises, media companies, and technology firms that need massive data throughput for their core operations and data center connectivity.' },
                    { id: 'dia-att-10g', name: '10 Gbps', price: 8000, description: 'Our 10 Gbps symmetrical fiber service delivers ultimate performance for the most demanding network environments. This plan is designed for large campus networks, data center interconnectivity, and organizations at the forefront of technology and big data.' },
                ]}
            },
            { 
                id: 'dia-verizon', 
                name: 'Verizon', 
                url: 'https://www.verizon.com/', logoPath: 'companies/verizon/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-verizon-100m', name: '100 Mbps', price: 650, description: 'Verizon\'s 100 Mbps Dedicated Internet Access offers reliable, high-speed connectivity with symmetrical upload and download speeds. This service provides a stable foundation for your business operations, ensuring your cloud applications and communication tools perform consistently. It is backed by a robust SLA for peace of mind.' },
                    { id: 'dia-verizon-200m', name: '200 Mbps', price: 850, description: 'With 200 Mbps of dedicated, symmetrical bandwidth, this plan is designed to support your growing business. It provides the capacity needed for increased cloud adoption, more intensive collaboration tools, and a larger number of users without sacrificing performance.' },
                    { id: 'dia-verizon-500m', name: '500 Mbps', price: 1300, description: 'This 500 Mbps dedicated fiber internet plan is for businesses with significant data and user demands. It delivers the high-performance bandwidth required for data-intensive applications, heavy cloud usage, and supporting a productive workforce across your organization.' },
                    { id: 'dia-verizon-1g', name: '1 Gbps', price: 2100, description: 'Verizon\'s 1 Gbps dedicated internet provides enterprise-level performance and mission-critical reliability. This gigabit connection ensures your business has the speed and capacity to handle the most demanding applications, from large data transfers to real-time analytics.' },
                    { id: 'dia-verizon-2g', name: '2 Gbps', price: 3800, description: 'Our 2 Gbps dedicated bandwidth plan is tailored for large enterprises and data-heavy environments. It offers massive throughput to support extensive cloud infrastructure, high-performance computing, and other intensive workloads.' },
                    { id: 'dia-verizon-10g', name: '10 Gbps', price: 8500, description: 'The 10 Gbps dedicated connection provides the highest level of performance and scalability for your business. It is designed for organizations with extreme bandwidth needs, such as large data center operations, media production houses, and major research institutions.' },
                ]}
            },
            { 
                id: 'dia-lumen', 
                name: 'Lumen', 
                url: 'https://www.lumen.com/', logoPath: 'companies/lumen/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-lumen-100m', name: '100 Mbps', price: 580, description: 'Lumen\'s 100 Mbps Dedicated Internet Access connects your business to our extensive global fiber network, providing reliable, symmetrical speeds. This service comes with a strong Service Level Agreement (SLA), making it a trustworthy foundation for your business\'s connectivity needs.' },
                    { id: 'dia-lumen-200m', name: '200 Mbps', price: 780, description: 'This 200 Mbps symmetrical internet plan is ideal for businesses needing faster speeds to support their cloud access, VoIP systems, and collaboration platforms. It provides the consistent performance required for a modern digital workplace.' },
                    { id: 'dia-lumen-500m', name: '500 Mbps', price: 1150, description: 'Our 500 Mbps high-performance internet service is designed for organizations with demanding applications and a high number of users. It delivers the robust bandwidth needed to ensure all your business-critical systems run smoothly and efficiently.' },
                    { id: 'dia-lumen-1g', name: '1 Gbps', price: 1900, description: 'Lumen\'s 1 Gbps dedicated internet service provides robust, scalable connectivity to meet enterprise needs. This high-speed connection ensures your business can handle large data volumes and demanding applications with ease, backed by the reliability of our global network.' },
                    { id: 'dia-lumen-2g', name: '2 Gbps', price: 3400, description: 'The 2 Gbps connection is for businesses with needs for very large data transfers and high-performance computing. It provides the massive throughput required for data-intensive research, media streaming, and other demanding enterprise workloads.' },
                    { id: 'dia-lumen-10g', name: '10 Gbps', price: 7800, description: 'Our 10 Gbps enterprise-grade connection is built for the most demanding network environments. It offers unparalleled speed and capacity for large data centers, cloud service providers, and organizations operating at the cutting edge of their industries.' },
                ]}
            },
            { 
                id: 'dia-comcast', 
                name: 'Comcast Business', 
                url: 'https://business.comcast.com/', logoPath: 'companies/comcast/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-comcast-100m', name: '100 Mbps', price: 620, description: 'Comcast Business offers a 100 Mbps dedicated fiber internet connection with symmetrical upload and download speeds. This service is backed by a reliable SLA, providing a consistent and high-performance connectivity solution for your business-critical applications.' },
                    { id: 'dia-comcast-200m', name: '200 Mbps', price: 820, description: 'With 200 Mbps of dedicated fiber, this plan provides more capacity for businesses with growing operational needs. It easily supports more users, heavier cloud usage, and more demanding applications like high-quality video conferencing.' },
                    { id: 'dia-comcast-500m', name: '500 Mbps', price: 1250, description: 'Our 500 Mbps dedicated internet plan is designed to power businesses with significant data requirements. It provides the robust bandwidth needed for seamless cloud application performance, large and frequent file transfers, and a superior online experience for all your employees.' },
                    { id: 'dia-comcast-1g', name: '1 Gbps', price: 2050, description: 'This 1 Gbps fiber connectivity is an enterprise-grade solution for businesses that require high-speed, ultra-reliable internet. It provides the backbone for your entire digital operation, ensuring all your applications and services run at peak performance.' },
                    { id: 'dia-comcast-2g', name: '2 Gbps', price: 3600, description: 'The 2 Gbps high-capacity internet plan is for businesses with substantial bandwidth needs. It provides ample throughput for large-scale data operations, supporting hundreds of users and data-intensive workflows without compromise.' },
                    { id: 'dia-comcast-10g', name: '10 Gbps', price: 8200, description: 'Our 10 Gbps of dedicated bandwidth is the ultimate solution for large enterprises and campus networks. It delivers incredible speed and capacity for the most demanding applications, from big data analytics to high-frequency trading and beyond.' },
                ]}
            },
            { 
                id: 'dia-spectrum', 
                name: 'Spectrum Enterprise', 
                url: 'https://enterprise.spectrum.com/', logoPath: 'companies/spectrum/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-spectrum-100m', name: '100 Mbps', price: 630, description: 'Spectrum Enterprise provides a 100 Mbps dedicated internet access service with guaranteed symmetrical speeds. This ensures your business-critical applications have the reliable, high-performance connectivity they need to operate effectively, backed by a strong service level agreement.' },
                    { id: 'dia-spectrum-200m', name: '200 Mbps', price: 830, description: 'This 200 Mbps DIA plan is designed for businesses that need higher bandwidth to support a growing number of users and more demanding cloud-based applications. It provides a stable and consistent connection for all your daily operations.' },
                    { id: 'dia-spectrum-500m', name: '500 Mbps', price: 1275, description: 'Our 500 Mbps DIA service delivers robust connectivity for mid-sized to large businesses. This plan provides the necessary bandwidth to support data-heavy workflows, extensive video conferencing, and a large number of connected devices without performance degradation.' },
                    { id: 'dia-spectrum-1g', name: '1 Gbps', price: 2075, description: 'Achieve enterprise-grade performance and reliability with our 1 Gbps dedicated fiber internet. This service is designed for organizations that rely on high-speed, uninterrupted connectivity for their mission-critical operations and digital initiatives.' },
                    { id: 'dia-spectrum-2g', name: '2 Gbps', price: 3650, description: 'This 2 Gbps symmetrical bandwidth plan is for organizations with intensive data requirements. It supports large-scale data transfers, high-performance computing, and extensive cloud usage, providing the power your enterprise needs to innovate.' },
                    { id: 'dia-spectrum-10g', name: '10 Gbps', price: 8300, description: 'Our 10 Gbps fiber connectivity is the premier solution for the largest enterprises and most demanding applications. It provides unparalleled speed and capacity for data centers, campus environments, and high-tech industries.' },
                ]}
            },
             { 
                id: 'dia-cox', 
                name: 'Cox Business', 
                url: 'https://www.cox.com/business/', logoPath: 'companies/cox/logo.png',
                pricing: { model: 'bandwidth', tiers: [
                    { id: 'dia-cox-100m', name: '100 Mbps', price: 610, description: 'Cox Business 100 Mbps Dedicated Internet provides consistent, symmetrical speeds for small to mid-sized businesses. This reliable fiber connection is perfect for supporting essential cloud applications, VoIP services, and daily business communications with a guaranteed level of service.' },
                    { id: 'dia-cox-200m', name: '200 Mbps', price: 810, description: 'This 200 Mbps dedicated bandwidth plan is designed to support more users and more demanding applications as your business grows. It ensures your team can collaborate effectively with smooth video conferencing and quick access to cloud resources.' },
                    { id: 'dia-cox-500m', name: '500 Mbps', price: 1225, description: 'Our 500 Mbps fiber internet service is built for businesses with high-volume data needs. It provides ample bandwidth for heavy cloud usage, large file transfers, and maintaining a high-performance network for a large number of employees.' },
                    { id: 'dia-cox-1g', name: '1 Gbps', price: 2025, description: 'Achieve enterprise-level speed and performance with our 1 Gbps dedicated internet plan. This service offers the capacity and reliability needed for mission-critical applications and supporting a large, productive workforce.' },
                    { id: 'dia-cox-2g', name: '2 Gbps', price: 3550, description: 'Our 2 Gbps high-capacity dedicated internet is for large-scale business operations. It provides the massive throughput required for data-intensive workflows, cloud infrastructure, and supporting hundreds of simultaneous users.' },
                    { id: 'dia-cox-10g', name: '10 Gbps', price: 8100, description: 'The 10 Gbps dedicated fiber internet service is our top-tier offering, designed for the most extreme bandwidth needs. It is suitable for large enterprises, data centers, and organizations with massive data processing and transfer requirements.' },
                ]}
            },
            { 
                id: 'dia-zayo', 
                name: 'Zayo', 
                url: 'https://www.zayo.com/', logoPath: 'companies/zayo/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'dia-zayo-quote', name: 'Dedicated Internet Access', description: 'Zayo provides dedicated, high-capacity internet access over its extensive fiber network. Known for its broad footprint and ability to deliver high-bandwidth solutions, Zayo is a go-to provider for businesses, data centers, and carriers that need reliable, scalable connectivity. They offer a range of speeds from 10 Mbps to 100 Gbps.\n\nContact us for a custom quote based on your bandwidth and location needs.' }] }
            },
            { 
                id: 'dia-granite', 
                name: 'Granite', 
                url: 'https://www.granitenet.com/', logoPath: 'companies/granite/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'dia-granite-quote', name: 'Internet Access Solutions', description: 'Granite specializes in providing tailored voice and data solutions for multi-location businesses. While they are a major aggregator, they also provide direct internet access by leveraging their partnerships with numerous underlying carriers. This allows them to offer competitive pricing and a single point of contact for all your connectivity needs, simplifying management and billing.\n\nContact us for a consolidated quote for all your locations.' }] }
            },
            { 
                id: 'dia-cogent', 
                name: 'Cogent', 
                url: 'https://www.cogentco.com/', logoPath: 'companies/cogent/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'dia-cogent-quote', name: 'Dedicated Internet Access', description: 'Cogent is a major global internet service provider, known for its high-speed, net-centric IP transit services. They offer dedicated internet access to enterprises and net-centric customers with a focus on providing high-quality, scalable bandwidth at a competitive price. Their service is delivered over their own international fiber optic network.\n\nContact us for pricing on Cogent\'s high-speed internet services.' }] }
            },
            { 
                id: 'dia-crown-castle', 
                name: 'Crown Castle', 
                url: 'https://www.crowncastle.com/', logoPath: 'companies/crown-castle/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'dia-crown-castle-quote', name: 'Fiber Solutions', description: 'Crown Castle is one of the largest providers of shared communications infrastructure in the United States. While known for their cell towers, they also have an extensive fiber network. They provide high-capacity, dedicated fiber solutions, including dark fiber and dedicated internet access, to enterprise and carrier customers.\n\nContact us for a quote on a custom fiber solution from Crown Castle.' }] }
            },
            { 
                id: 'dia-windstream', 
                name: 'Windstream', 
                url: 'https://www.windstream.com/', logoPath: 'companies/windstream/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'dia-windstream-quote', name: 'Enterprise Internet', description: 'Windstream Enterprise provides a suite of managed communications services, including dedicated internet access over its nationwide fiber network. They focus on delivering reliable connectivity and security solutions to enterprise customers, often bundled with other services like SD-WAN and UCaaS for a complete solution.\n\nContact us to learn more about Windstream\'s enterprise connectivity options.' }] }
            },
        ]
    },
    {
        categoryName: "Internet Aggregators",
        categoryIcon: "Briefcase",
        providers: [
            { id: 'ia-airespring', name: 'Airespring', url: 'https://www.airespring.com/', logoPath: 'companies/airespring/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ia-airespring-quote', name: 'Managed Connectivity', description: 'Airespring is a premier provider of managed connectivity and cloud communications solutions. As an aggregator, they leverage connections from dozens of underlying carriers to provide a complete, nationwide solution for multi-location businesses. They offer a single point of contact for quoting, ordering, billing, and support, dramatically simplifying the management of your network.\n\nContact us for a consolidated quote covering all your locations and services.' }] }
            },
            { id: 'ia-nitel', name: 'Nitel', url: 'https://www.nitelusa.com/', logoPath: 'companies/nitel/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ia-nitel-quote', name: 'Managed Network Services', description: 'Nitel is a next-generation technology services provider that specializes in delivering managed network-as-a-service solutions to enterprises. They aggregate a wide range of network services, including dedicated internet, broadband, and wireless, from numerous carriers to design and deliver a custom network solution that meets your specific performance and budget requirements.\n\nContact us to get a tailored network solution from Nitel.' }] }
            },
            { id: 'ia-commandlink', name: 'CommandLink', url: 'https://commandlink.com/', logoPath: 'companies/commandlink/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ia-commandlink-quote', name: 'IT Services Platform', description: 'CommandLink provides a proprietary IT services platform that integrates connectivity, voice, and data services from various providers into a single, easy-to-manage solution. Their platform provides real-time visibility into network performance and billing, giving you unprecedented control over your technology stack. They offer a single pane of glass for all your IT services.\n\nContact us for a demo and custom quote.' }] }
            },
            { id: 'ia-tpx', name: 'TPx', url: 'https://www.tpx.com/', logoPath: 'companies/tpx/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ia-tpx-quote', name: 'Managed IT Services', description: 'TPx is a leading managed services provider, offering a comprehensive portfolio of IT solutions including managed connectivity, UCaaS, and managed security. As an aggregator, they can source and manage network circuits from a variety of carriers, providing a single vendor solution for all your IT needs. This simplifies management and provides one number to call for support.\n\nContact us for a quote on TPx\'s suite of managed services.' }] }
            },
            { id: 'ia-coeo', name: 'Coeo Solutions', url: 'https://www.coeosolutions.com/', logoPath: 'companies/coeo-solutions/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ia-coeo-quote', name: 'Connectivity & Cloud', description: 'Coeo Solutions is a technology advisor and managed services provider that helps businesses source and manage connectivity and cloud solutions. They aggregate offerings from hundreds of service providers to find the best fit for your business, acting as an extension of your IT team to manage the entire lifecycle from procurement to support.\n\nContact us to leverage Coeo\'s expertise in sourcing your next IT solution.' }] }
            }
        ]
    },
    {
        categoryName: "Internet of Things (IoT) Solutions",
        categoryIcon: "Router",
        providers: [
            {
                id: 'iot-siemens',
                name: 'Siemens MindSphere',
                url: 'https://www.siemens.com/mindsphere',
                logoPath: 'companies/siemens/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'iot-siemens-quote', name: 'Industrial IoT Platform', description: 'MindSphere is Siemens\' industrial IoT as a service solution. It connects real-world machines and physical infrastructure to the digital world, allowing you to collect and analyze data to improve efficiency, reduce downtime, and create new business models. It is designed for the demanding requirements of industrial environments.\n\nContact us for a quote based on your specific industrial IoT needs.' }] }
            },
            {
                id: 'iot-samsara',
                name: 'Samsara',
                url: 'https://www.samsara.com/',
                logoPath: 'companies/samsara/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'iot-samsara-quote', name: 'Connected Operations Cloud', description: 'Samsara is a leader in the Connected Operations Cloud, providing a unified platform for vehicle telematics, video safety, equipment monitoring, and site security. By harnessing IoT data, Samsara helps businesses that depend on physical operations to increase their safety, efficiency, and sustainability.\n\nContact us for a quote on hardware and software subscriptions.' }] }
            },
        ]
    },
    {
        categoryName: "IT Outsourcing",
        categoryIcon: "Globe",
        providers: [
            { id: 'ito-bennettthrasher', name: 'Bennett Thrasher', url: 'https://www.btcpa.net/', logoPath: 'companies/bennett-thrasher/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-bt-quote', name: 'Technology Services', description: 'Bennett Thrasher is a top-tier advisory and accounting firm that provides a comprehensive range of technology outsourcing and consulting services. Their offerings include cybersecurity assessments, risk management, IT compliance audits (like SOC 2 and ISO 27001), and digital transformation strategy. They act as a trusted advisor to help businesses navigate the complexities of the modern technology landscape.\n\nBy leveraging their deep expertise, you can strengthen your security posture, ensure regulatory compliance, and align your technology with your business goals. Contact us for a custom service package.' }] }
            },
            { id: 'ito-ibm', name: 'IBM', url: 'https://www.ibm.com/', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-ibm-quote', name: 'Custom Solution', description: 'As a global leader in technology and consulting, IBM offers a vast portfolio of IT outsourcing services. This includes managing hybrid cloud infrastructure, modernizing and managing applications, and providing comprehensive business process services. IBM combines its deep industry expertise with cutting-edge technology, like AI and automation, to help enterprises optimize their operations and drive innovation.\n\nContact us for a custom enterprise solution tailored to your specific outsourcing and digital transformation needs.' }] }
            },
            { id: 'ito-accenture', name: 'Accenture', url: 'https://www.accenture.com/', logoPath: 'companies/accenture/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-accenture-quote', name: 'Custom Solution', description: 'Accenture is a global professional services company with leading capabilities in digital, cloud, and security. They provide a broad range of managed services across strategy, consulting, technology, and operations. By partnering with Accenture, you can outsource critical business functions, allowing you to focus on your core competencies while leveraging Accenture\'s scale, expertise, and innovation.\n\nContact us for a tailored managed services quote to help you achieve your business objectives.' }] }
            },
            { id: 'ito-dxc', name: 'DXC Technology', url: 'https://dxc.com/', logoPath: 'companies/dxc-technology/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-dxc-quote', name: 'Application Services', description: 'DXC Technology specializes in modernizing mainstream IT infrastructure and deploying digital solutions at scale. Their outsourcing services focus on managing complex application portfolios, ensuring they are secure, reliable, and optimized for performance. DXC helps businesses across the "IT estate" to run their mission-critical systems and operations while they innovate for the future.\n\nContact us for a quote on application and infrastructure managed services.' }] }
            },
            { id: 'ito-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/', logoPath: 'companies/rackspace/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-rackspace-quote', name: 'Managed Services', description: 'Rackspace is a leading end-to-end multicloud solutions expert. They provide managed services for the world\'s leading cloud platforms, including AWS, Azure, and Google Cloud, as well as for private cloud and data center environments. With their "Fanatical Experience," they offer expert guidance, operational support, and management to help you get the most out of your cloud investment.\n\nContact us for a custom support and management quote for your cloud environment.' }] }
            },
            { id: 'ito-insight', name: 'Insight', url: 'https://www.insight.com/', logoPath: 'companies/insight/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'ito-insight-quote', name: 'Managed Services', description: 'Insight provides a wide range of managed services designed to help you manage your IT environment more effectively. Their offerings include managed cloud, managed data center, and managed workplace services. By outsourcing the day-to-day management of your IT infrastructure and end-user support to Insight, you can reduce operational costs, improve service levels, and focus on strategic initiatives.\n\nContact us for a custom quote on a managed services solution that fits your business.' }] }
            },
        ]
    },
    {
        categoryName: "IT Support",
        categoryIcon: "Wrench",
        providers: [
            { id: 'its-geeksquad', name: 'Geek Squad Business', url: 'https://www.bestbuy.com/business', logoPath: 'companies/geek-squad/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'its-gs-basic', name: 'Basic Support', price: 50, description: 'Geek Squad\'s Basic Support plan offers essential remote IT assistance for small businesses. This service covers troubleshooting for common software and hardware issues, new device setup, and software installation. It\'s a cost-effective way to get professional IT help when you need it, without the overhead of an in-house IT team.' },
                  { id: 'its-gs-advanced', name: 'Advanced Support', price: 75, description: 'The Advanced Support plan includes all the benefits of Basic Support and adds the option for on-site assistance. This is ideal for resolving more complex hardware issues, network problems, or any situation where a hands-on approach is required. It provides a greater level of support for businesses with more complex IT needs.' },
                  { id: 'its-gs-premium', name: 'Premium 24/7 Support', price: 100, description: 'Our Premium 24/7 Support plan is designed for businesses that require round-the-clock IT assistance. This plan offers 24/7 remote and on-site support, proactive system monitoring to identify issues before they cause downtime, and a dedicated account advisor. It provides the ultimate peace of mind for your business-critical IT systems.' },
              ]}
            },
            { id: 'its-compucom', name: 'CompuCom', url: 'https://www.compucom.com/', logoPath: 'companies/compucom/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'its-compucom-desktop', name: 'Per Desktop', price: 70, description: 'CompuCom offers a comprehensive managed IT support service priced on a per-desktop basis. This includes unlimited helpdesk support for your end-users, proactive device patching and security management, and detailed reporting. It simplifies your IT management and provides a predictable monthly cost for supporting your entire fleet of computers.' },
                  { id: 'its-compucom-server', name: 'Per Server', price: 200, description: 'Ensure the health and performance of your critical server infrastructure with our Per Server management plan. This service includes 24/7 server monitoring, regular maintenance and patching, performance administration, and backup management. Our team of experts will work to ensure your servers are secure, reliable, and operating at peak performance.' },
              ]}
            },
            { id: 'its-cdw', name: 'CDW', url: 'https://www.cdw.com/', logoPath: 'companies/cdw/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-cdw-quote', name: 'Managed Services', description: 'CDW provides a broad range of tailored IT support and managed services for mid-sized to large enterprises. Their offerings include a fully managed helpdesk, managed security services, and complete infrastructure management for both on-premises and cloud environments. CDW acts as an extension of your IT team, providing expert support and management to drive your business forward.\n\nContact us for a custom quote based on your specific IT support and management needs.' }] }
            },
            { id: 'its-insight', name: 'Insight', url: 'https://www.insight.com/', logoPath: 'companies/insight/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-insight-quote', name: 'Managed Workplace', description: 'Insight\'s Managed Workplace services are designed to improve end-user productivity and satisfaction while reducing IT overhead. The service includes proactive end-user support, comprehensive device lifecycle management (from procurement to disposal), and a modern service desk experience. This allows your IT team to shift focus from reactive support to strategic initiatives.\n\nContact us for a custom quote on a solution that will transform your end-user computing environment.' }] }
            },
            { id: 'its-rackspace', name: 'Rackspace Technology', url: 'https://www.rackspace.com/', logoPath: 'companies/rackspace/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-rackspace-quote', name: 'Managed Services', description: 'Rackspace is a leader in managed services for cloud and data center environments. Their expert support, known as "Fanatical Experience," is available for AWS, Azure, Google Cloud, and private cloud deployments. Their team of certified professionals can manage your infrastructure, ensuring it is secure, optimized, and performing at its best, so you can focus on your applications and business.\n\nContact us for a custom support package for your cloud environment.' }] }
            },
            { id: 'its-connectwise', name: 'ConnectWise', url: 'https://www.connectwise.com/', logoPath: 'companies/connectwise/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'its-connectwise-quote', name: 'IT Nation', description: 'ConnectWise is a leading provider of software and services to technology solution providers (TSPs), including a vast network of Managed Service Providers (MSPs) known as the IT Nation. While ConnectWise itself does not provide direct IT support to end businesses, we can connect you with a certified IT Nation partner in your area.\n\nThese partners offer a full range of IT support and managed services for businesses of all sizes. Contact us to be matched with a qualified MSP.' }] }
            },
        ]
    },
     {
        categoryName: "Managed Security Services",
        categoryIcon: "Shield",
        providers: [
            {
                id: 'mssp-att', name: 'AT&T Cybersecurity', url: 'https://cybersecurity.att.com/', logoPath: 'companies/att-cybersecurity/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mssp-att-quote', name: 'Managed Security Services', description: 'AT&T Cybersecurity offers a comprehensive suite of managed security services, including managed threat detection and response, firewall management, and vulnerability management. They leverage their global network visibility and threat intelligence to protect organizations of all sizes.\n\nContact us for a custom quote on their MSSP offerings.' }] }
            },
            {
                id: 'mssp-verizon', name: 'Verizon', url: 'https://www.verizon.com/business/products/security/', logoPath: 'companies/verizon/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mssp-verizon-quote', name: 'Managed Security Services', description: 'Verizon provides a wide array of managed security services, backed by their extensive global network and the expertise highlighted in their annual Data Breach Investigations Report (DBIR). Services include SOC-as-a-Service, managed firewall, and proactive threat hunting.\n\nContact us to build a managed security plan with Verizon.' }] }
            },
            {
                id: 'mssp-lumen', name: 'Lumen', url: 'https://www.lumen.com/en-us/security.html', logoPath: 'companies/lumen/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mssp-lumen-quote', name: 'Managed Security', description: 'Lumen provides a portfolio of managed security services that are deeply integrated with their global fiber network. This includes DDoS mitigation, managed firewall services, and Security Log Monitoring with their SOC experts, providing a layered defense for your enterprise.\n\nContact us for pricing on Lumen\'s security solutions.' }] }
            },
            {
                id: 'mssp-trustwave', name: 'Trustwave', url: 'https://www.trustwave.com/', logoPath: 'companies/trustwave/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mssp-trustwave-quote', name: 'Managed Security Services', description: 'Trustwave, a Singtel company, is a leading managed security services provider that helps businesses fight cybercrime, protect data, and reduce security risk. They offer a comprehensive portfolio of services, including managed threat detection, vulnerability management, and database security, all powered by their global network of SpiderLabs security experts.\n\nContact us for a quote on Trustwave\'s security services.' }] }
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
                        { id: 'mdr-cs-50u', name: '50 Users', price: 1250, description: 'CrowdStrike Falcon Complete is a comprehensive MDR service that provides 24/7 expert-driven threat monitoring, hunting, and remediation for up to 50 users. It combines the power of the Falcon platform with a dedicated team of security professionals to act as an extension of your team, stopping breaches in their tracks.' },
                        { id: 'mdr-cs-100u', name: '100 Users', price: 2400, description: 'Scaling to 100 users, Falcon Complete provides the same high level of managed detection and response for growing businesses. This ensures you have round-the-clock protection and access to elite security expertise without the overhead of building an in-house 24/7 SOC.' },
                        { id: 'mdr-cs-500u', name: '50 Users', price: 11500, description: 'For larger organizations, this plan provides comprehensive MDR across 500 users. The Falcon Complete team works to proactively hunt for threats in your environment, investigate alerts, and take remediation actions on your behalf, significantly reducing your team\'s workload.' },
                        { id: 'mdr-cs-1000u', name: '1000 Users', price: 22000, description: 'This plan delivers enterprise-wide, fully managed security operations for 1000 users. It offers a turnkey solution for organizations that need to achieve a mature security posture quickly, providing both the technology and the human expertise required to stop sophisticated attacks.' },
                        { id: 'mdr-cs-5000u', name: '5000 Users', price: 100000, description: 'Designed for large-scale enterprise deployments, this 5000-user plan includes a dedicated team of Falcon Complete experts to provide tailored threat hunting and response. It offers the highest level of security service and partnership to protect your most critical assets.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-cs-1g', name: '1GB Data', price: 100, description: 'This plan offers MDR services for log data analysis, starting at 1GB of data ingestion per day. It\'s ideal for organizations that want to extend threat hunting and investigation capabilities beyond the endpoint to include cloud and network log sources.' },
                        { id: 'mdr-cs-50g', name: '50GB Data', price: 4500, description: 'For 50GB of log data per day, this MDR service enables comprehensive threat hunting across broader datasets. It allows security experts to correlate events from multiple sources to uncover complex attack patterns that might otherwise be missed.' },
                        { id: 'mdr-cs-100g', name: '100GB Data', price: 8000, description: 'Designed for organizations with significant security telemetry, this 100GB/day plan provides the data-handling capacity for deep and extensive threat hunting. It turns your vast security data into actionable intelligence.' },
                        { id: 'mdr-cs-1t', name: '1TB Data', price: 75000, description: 'This 1TB/day plan is for large enterprises that require massive-scale log data analysis for security. It provides a powerful security data lake and the expert analysis needed to hunt for threats across a vast and complex IT environment.' },
                        { id: 'mdr-cs-2t', name: '2TB Data', price: 140000, description: 'For organizations with massive security data volumes, this 2TB/day plan offers unparalleled scale for data analysis and threat hunting. It provides the ultimate level of expert oversight for the most demanding security operations.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/', logoPath: 'companies/red-canary/logo.png',
                pricing: { model: 'tiered', sections: [
                    { title: 'Per User Pricing', unit: 'user', tiers: [
                        { id: 'mdr-rc-50u', name: '50 Users', price: 1500, description: 'Red Canary\'s MDR service for 50 endpoints provides 24/7 threat monitoring and investigation by their expert Security Operations team. They analyze data from your existing endpoint security tools (like CrowdStrike or SentinelOne) to identify and confirm threats, providing actionable guidance for remediation.' },
                        { id: 'mdr-rc-100u', name: '100 Users', price: 2900, description: 'For 100 endpoints, this service provides expert-led threat hunting and guided response, acting as a force multiplier for your security team. Red Canary filters out the noise, so your team only deals with confirmed, high-priority threats.' },
                        { id: 'mdr-rc-500u', name: '500 Users', price: 14000, description: 'Scaling to 500 endpoints, this MDR service helps mid-sized organizations protect themselves from advanced threats without the need for a large in-house security team. You get the benefit of elite threat hunters continuously monitoring your environment.' },
                        { id: 'mdr-rc-1000u', name: '1000 Users', price: 27000, description: 'This plan delivers enterprise-level security for 1000 endpoints, including detailed reporting, threat analysis, and customized response playbooks. It provides the assurance that your organization is being watched over by some of the best threat hunters in the industry.' },
                        { id: 'mdr-rc-5000u', name: '5000 Users', price: 125000, description: 'For large-scale deployments, this 5000-endpoint plan offers a dedicated partnership with Red Canary\'s experts. It includes customized threat hunting and response strategies tailored to your specific risk profile and business environment.' },
                    ]},
                    { title: 'Per GB Pricing', unit: 'GB', tiers: [
                        { id: 'mdr-rc-1g', name: '1GB Data', price: 120, description: 'This plan offers Red Canary\'s MDR service for cloud-native environments, starting with 1GB of security data lake ingestion per day. It helps you monitor your cloud workloads for threats and misconfigurations.' },
                        { id: 'mdr-rc-50g', name: '50GB Data', price: 5500, description: 'For 50GB per day of cloud and security data, this service provides deep visibility and expert threat hunting across your cloud infrastructure, helping you secure your cloud-native applications and data.' },
                        { id: 'mdr-rc-100g', name: '100GB Data', price: 10000, description: 'This 100GB/day plan enables comprehensive threat detection across extensive cloud environments. Red Canary\'s experts analyze logs from your cloud providers and security tools to identify suspicious activity.' },
                        { id: 'mdr-rc-1t', name: '1TB Data', price: 95000, description: 'For large-scale cloud-native threat hunting, this 1TB/day plan provides the capacity and expertise to monitor vast and complex cloud environments for the most sophisticated threats.' },
                        { id: 'mdr-rc-2t', name: '2TB Data', price: 180000, description: 'This massive-scale plan for 2TB/day is for organizations with huge volumes of security data. It provides the ultimate level of expert-led threat hunting and investigation across your entire cloud estate.' },
                    ]}
                ]}
            },
            { 
                id: 'mdr-arcticwolf', name: 'Arctic Wolf', url: 'https://arcticwolf.com/', logoPath: 'companies/arctic-wolf/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-arcticwolf-quote', name: 'Custom Quote', description: 'Arctic Wolf provides a comprehensive security operations solution delivered through its cloud-native platform. A key feature is the Concierge Security Team—a dedicated group of security experts who act as an extension of your IT team. They provide 24/7 monitoring, threat detection, and guided remediation across your network, endpoints, and cloud environments.\n\nThis concierge model ensures you have a named team of experts who are deeply familiar with your environment. Pricing is tailored to your specific needs; contact us for a custom quote.' }] }
            },
            { 
                id: 'mdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/', logoPath: 'companies/sophos/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-sophos-bus', name: 'Business', price: 40, description: 'Sophos Managed Threat Response (MTR) Essentials provides 24/7, expert-led threat hunting, investigation, and response. The Sophos team monitors your environment for advanced threats, and when a threat is detected, they take action to neutralize it on your behalf. This plan is an excellent way for businesses to get enterprise-grade security operations without the complexity.' },
                    { id: 'mdr-sophos-ent', name: 'Enterprise', price: 65, description: 'Sophos MTR Advanced includes all the features of the Essentials plan and adds proactive, human-led threat hunting. The Sophos team actively looks for signs of attacker activity in your environment, even without a specific alert. This plan also utilizes enhanced telemetry from Sophos products to provide deeper insights, offering a higher level of security for enterprises.' },
                ]}
            },
            { 
                id: 'mdr-rapid7', name: 'Rapid7', url: 'https://www.rapid7.com/', logoPath: 'companies/rapid7/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-rapid7-quote', name: 'Custom Quote', description: 'Rapid7\'s Managed Detection and Response service provides 24/7/365 monitoring and response from their global Security Operations Centers (SOCs). The service is powered by their Insight platform, which correlates data from endpoints, networks, and cloud environments to detect threats. Rapid7\'s experts then investigate and provide guided response or take direct action to contain threats.\n\nPricing is typically based on the number of endpoints being monitored. Contact us for a custom quote based on the size and complexity of your environment.' }] }
            },
            { 
                id: 'mdr-secureworks', name: 'Secureworks', url: 'https://www.secureworks.com/', logoPath: 'companies/secureworks/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-secureworks-quote', name: 'Custom Quote', description: 'Secureworks offers Taegis ManagedXDR, a managed XDR service that leverages their powerful, cloud-native security platform. Taegis ingests and analyzes telemetry from across your entire IT ecosystem—endpoints, network, cloud, and identity systems. This data is then correlated and analyzed by both AI and Secureworks\' elite team of security experts to detect and respond to threats 24/7.\n\nThis comprehensive approach provides superior visibility and faster response times. Contact us for pricing information.' }] }
            },
            { 
                id: 'mdr-huntress', name: 'Huntress', url: 'https://www.huntress.com/', logoPath: 'companies/huntress/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mdr-huntress-essentials', name: 'Essentials', price: 4, description: 'The Huntress Essentials plan is designed to be an affordable MDR solution for small and mid-sized businesses (SMBs). It focuses on finding the persistent footholds that attackers use to maintain access to a network, and it can detect ransomware "canaries" to provide early warnings of an attack. It complements your existing security tools by adding a layer of human-led threat hunting.' },
                    { id: 'mdr-huntress-advanced', name: 'Advanced', price: 6, description: 'The Advanced plan includes all the features of Essentials and adds a fully managed antivirus (AV) solution based on Microsoft Defender. The Huntress team manages the AV policies, monitors for threats, and handles remediation. This plan also includes host isolation, allowing suspicious devices to be quarantined from the network instantly.' },
                    { id: 'mdr-huntress-complete', name: 'Complete', price: 8, description: 'The Complete plan is the full security suite from Huntress. It includes all the features of the Advanced plan and adds external reconnaissance to monitor for exposed ports and services. Additionally, it includes a managed security awareness training program to help educate your employees and make them your first line of defense against phishing and other social engineering attacks.' },
                ]}
            },
            { 
                id: 'esentire', name: 'eSentire', url: 'https://www.esentire.com/', logoPath: 'companies/esentire/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mdr-esentire-quote', name: 'Custom Quote', description: 'eSentire is a leading Managed Detection and Response provider that delivers its services through its multi-signal Atlas XDR platform. The platform ingests telemetry from your network, endpoints, logs, and cloud services, combining this data with live threat intelligence. This information is then correlated and analyzed by a combination of AI and eSentire\'s 24/7 Security Operations Center (SOC) to hunt for, investigate, and respond to threats.\n\nTheir service is designed to contain threats in minutes. Contact us for a custom quote based on your specific needs.' }] }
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
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-continuant-quote', name: 'Managed Voice Services', description: 'Continuant specializes in providing managed services and support for enterprise communications systems, including both modern UCaaS platforms and legacy PBX hardware from vendors like Avaya and Nortel. They offer a single point of contact for managing complex, multi-vendor environments, ensuring system uptime and optimizing performance.\n\nTheir services are ideal for large organizations looking to extend the life of their existing voice infrastructure or get expert support for their unified communications. Contact us for a custom support contract.' }] }
            },
            {
                id: 'mpbx-weareaura',
                name: 'Aura',
                url: 'https://weareaura.com/', logoPath: 'companies/aura/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-aura-quote', name: 'Unified Communications', description: 'Aura is a global managed service provider that designs, deploys, and manages unified communications and collaboration solutions for large enterprises. They have deep expertise in handling complex, multi-national voice deployments for vendors like Avaya, Cisco, and Microsoft. Their services ensure a consistent and reliable communications experience for your employees and customers worldwide.\n\nContact us for a consultation to design a tailored solution for your global enterprise voice needs.' }] }
            },
            {
                id: 'mpbx-nextiva',
                name: 'Nextiva',
                url: 'https://www.nextiva.com/', logoPath: 'companies/nextiva/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-nextiva-essential', name: 'Managed Essential', price: 30, description: 'This plan provides a fully managed cloud PBX solution with all the essential features for business communication. It includes unlimited calling within the US and Canada, a professional auto-attendant to route calls, and voicemail-to-email transcription. Our team handles the setup, configuration, and ongoing support for a hassle-free experience.' },
                    { id: 'mpbx-nextiva-pro', name: 'Managed Professional', price: 35, description: 'The Managed Professional plan is for teams that need more advanced collaboration tools. It includes everything in the Essential plan and adds multi-party conference calling and full integration with the Nextiva mobile app, allowing your team to stay connected from anywhere. We manage all aspects of the service for you.' },
                    { id: 'mpbx-nextiva-enterprise', name: 'Managed Enterprise', price: 45, description: 'Our Managed Enterprise plan offers a feature-rich, enterprise-grade voice experience. It includes advanced features like call recording for training and compliance, detailed voice analytics for performance insights, and integrations with popular CRM platforms. Let our experts manage your communications while you focus on your business.' },
                ]}
            },
            {
                id: 'mpbx-ringcentral',
                name: 'RingCentral',
                url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-rc-core', name: 'Managed Core', price: 28, description: 'This plan provides RingCentral\'s core MVP (Message, Video, Phone) features with our expert managed setup and ongoing support. It includes unlimited calling, business SMS, and robust team messaging, providing a unified platform for all your business communications. We ensure it\'s configured perfectly for your needs.' },
                    { id: 'mpbx-rc-advanced', name: 'Managed Advanced', price: 33, description: 'The Managed Advanced plan adds powerful features like a multi-level auto-attendant for sophisticated call routing, real-time call monitoring for quality assurance, and out-of-the-box integrations with key business apps like Salesforce and Zendesk. We handle the entire configuration and integration process.' },
                    { id: 'mpbx-rc-ultra', name: 'Managed Ultra', price: 43, description: 'Our top-tier managed plan includes all features from the Advanced plan and adds unlimited cloud storage for recordings and messages, advanced device analytics, and business intelligence features for deep insights into your communication patterns. It\'s the ultimate hands-free, enterprise-grade communications solution.' },
                ]}
            },
            {
                id: 'mpbx-ooma',
                name: 'Ooma Office',
                url: 'https://www.ooma.com/business/',
                logoPath: 'companies/ooma/logo.png',
                pricing: { model: 'per-user', tiers: [
                    { id: 'mpbx-ooma-pro', name: 'Ooma Office Pro', price: 24.95, description: 'Ooma Office Pro is a powerful yet affordable managed phone system for businesses. This plan includes advanced features like a virtual receptionist to handle calls professionally, high-definition video conferencing, on-demand call recording, and a desktop application for a complete unified communications experience.' },
                    { id: 'mpbx-ooma-pro-plus', name: 'Ooma Office Pro Plus', price: 29.95, description: 'The Pro Plus plan is designed for high-volume businesses and contact centers. It adds advanced capabilities such as call queuing to manage high inbound call volumes, hot-desking for flexible work environments, and integration with Salesforce CRM to streamline sales and service workflows.' },
                ]}
            },
            {
                id: 'mpbx-mitel',
                name: 'Mitel',
                url: 'https://www.mitel.com/', logoPath: 'companies/mitel/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'mpbx-mitel-quote', name: 'MiCloud Connect', description: 'Mitel\'s MiCloud Connect is a comprehensive Unified Communications as a Service (UCaaS) solution that seamlessly integrates voice, video, and collaboration tools into a single platform. It is known for its reliability and ease of use, providing a consistent experience across desktop and mobile devices.\n\nAs a managed service, it is sold and supported through a network of certified partners who tailor the solution to your specific business needs. Contact a Mitel partner for a custom quote.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Development",
        categoryIcon: "Smartphone",
        providers: [
            { id: 'mob-fueled', name: 'Fueled', url: 'https://fueled.com/', logoPath: 'companies/fueled/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-fueled-quote', name: 'Project Quote', description: 'Fueled is an award-winning technology consultancy that specializes in designing and developing high-end, beautiful mobile applications for both startups and enterprise clients. They are known for their exceptional UI/UX design, cutting-edge development practices, and a deep understanding of what makes a mobile product successful. Their portfolio includes apps for some of the world\'s most recognized brands.\n\nThey work as a close partner with their clients, from initial strategy to launch and beyond. Contact us for a detailed project estimate and consultation.' }] }
            },
            { id: 'mob-utility', name: 'Utility', url: 'https://www.utility.com/', logoPath: 'companies/utility/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-utility-quote', name: 'Project Quote', description: 'Utility is a full-service mobile app design and development agency that partners with clients to create innovative and effective mobile solutions. They work with a diverse range of clients, from funded startups to Fortune 500 companies. Their process is collaborative and transparent, ensuring that the final product aligns perfectly with business goals and user needs.\n\nTheir team of strategists, designers, and engineers can handle every aspect of the app creation process. Contact us for a project estimate.' }] }
            },
            { id: 'mob-toptal', name: 'Toptal', url: 'https://www.toptal.com/', logoPath: 'companies/toptal/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-toptal-quote', name: 'Hire Freelancer', description: 'Toptal is an exclusive network of the top 3% of freelance software developers, designers, and finance experts in the world. For mobile development, Toptal connects you with elite, pre-vetted iOS and Android developers who have experience working with top companies. This model is ideal for businesses that need to quickly scale their team with proven talent for a specific project or for a longer-term engagement.\n\nContact us to be matched with the right mobile developer. Rates are typically hourly or weekly.' }] }
            },
            { id: 'mob-andela', name: 'Andela', url: 'https://andela.com/', logoPath: 'companies/andela/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-andela-quote', name: 'Hire Talent', description: 'Andela helps companies build brilliant remote engineering teams by connecting them with vetted, world-class talent from emerging markets. They specialize in finding long-term, distributed team members who can integrate seamlessly with your existing engineering culture. This is an excellent solution for businesses looking to build a sustainable and scalable mobile development team with global talent.\n\nContact us to discuss your long-term talent needs and get pricing information.' }] }
            },
            { id: 'mob-bairesdev', name: 'BairesDev', url: 'https://www.bairesdev.com/', logoPath: 'companies/bairesdev/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-bairesdev-quote', name: 'Project Quote', description: 'BairesDev is one of the fastest-growing software development companies in Latin America, providing end-to-end technology solutions to clients worldwide. Their rigorous vetting process ensures they hire only the top 1% of tech talent. Their mobile development services cover the entire lifecycle, from strategy and design to development, testing, and maintenance for both iOS and Android.\n\nContact us for a detailed estimate for your mobile application project.' }] }
            },
            { id: 'mob-intellectsoft', name: 'Intellectsoft', url: 'https://www.intellectsoft.net/', logoPath: 'companies/intellectsoft/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mob-intellectsoft-quote', name: 'Project Quote', description: 'Intellectsoft is a digital transformation consultancy that provides cutting-edge engineering solutions for global organizations. Their services include strategy consulting and the development of enterprise-focused mobile applications. They have deep expertise in building complex, scalable, and secure mobile solutions that integrate with existing enterprise systems. They are an ideal partner for businesses looking to leverage mobile technology for digital transformation.\n\nContact us for a project estimate and to discuss your enterprise mobility needs.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device",
        categoryIcon: "TabletSmartphone",
        providers: [
            { id: 'md-apple', name: 'Apple', url: 'https://www.apple.com/', logoPath: 'companies/apple/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-apple-iphone-pro', name: 'iPhone 17 Pro', price: 1199, description: 'The iPhone 17 Pro is engineered for professionals who demand the best. It features a stunning ProMotion display for incredibly fluid visuals, a powerful A-series chip for unmatched performance, and an advanced pro camera system that captures breathtaking photos and cinematic video. With its durable Ceramic Shield front cover and surgical-grade stainless steel design, it\'s as tough as it is beautiful.' },
                { id: 'md-apple-iphone-pro-max', name: 'iPhone 17 Pro Max', price: 1299, description: 'Experience the pinnacle of iPhone technology with the iPhone 17 Pro Max. It boasts the largest and most advanced display ever on an iPhone, offering an immersive viewing experience for everything from editing videos to gaming. It also features the best battery life ever in an iPhone, ensuring you can power through your entire day. The pro camera system is our most advanced yet, with larger sensors and faster apertures for incredible low-light performance.' },
                { id: 'md-apple-iphone', name: 'iPhone 17', price: 899, description: 'The iPhone 17 offers a perfect blend of power, performance, and value. It features a powerful A-series chip that makes everything feel fast and fluid, and an advanced dual-camera system that takes beautiful photos in any light. With its bright Super Retina XDR display and all-day battery life, it\'s a huge leap forward for the standard iPhone.' },
                { id: 'md-apple-ipad-pro', name: 'iPad Pro', price: 999, description: 'The iPad Pro is the ultimate iPad experience, now supercharged by the revolutionary M4 chip. It delivers mind-blowing performance and features a stunning Liquid Retina XDR display that is perfect for viewing and editing HDR content. With pro-level cameras, a LiDAR scanner for AR experiences, and support for the Apple Pencil Pro and Magic Keyboard, it\'s a versatile tool for any professional.' },
                { id: 'md-apple-ipad-air', name: 'iPad Air', price: 599, description: 'The iPad Air is impossibly thin and light, yet incredibly powerful. It features the M2 chip, which delivers a massive leap in performance for everything from editing photos to playing graphics-intensive games. It also has a beautiful Liquid Retina display, a 12MP Ultra Wide front camera with Center Stage, and now supports the Apple Pencil Pro, making it more versatile than ever.' },
              ]}
            },
            { id: 'md-samsung', name: 'Samsung', url: 'https://www.samsung.com/', logoPath: 'companies/samsung/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-samsung-s25-ultra', name: 'Galaxy S25 Ultra', price: 1399, description: 'The Galaxy S25 Ultra represents the pinnacle of mobile technology, designed for those who demand the best. It features a pro-grade camera with an incredible zoom lens, allowing you to capture stunning detail from afar. The integrated S Pen provides unparalleled precision for writing, drawing, and controlling your phone, while the dynamic AMOLED display offers a breathtakingly smooth and vibrant visual experience.' },
                { id: 'md-samsung-s25', name: 'Galaxy S25', price: 999, description: 'The latest Galaxy S25 is a powerhouse of innovation. It features a powerful next-generation processor for lightning-fast performance, an intelligent camera that captures perfect photos in any lighting condition, and an all-day battery that keeps up with your busiest days. Its sleek design and vibrant display make it a joy to use.' },
                { id: 'md-samsung-fold', name: 'Galaxy Z Fold7', price: 1899, description: 'The Galaxy Z Fold7 redefines what a phone can do. Unfold its massive main screen for a tablet-like experience that\'s perfect for multitasking, gaming, and immersive video viewing. When closed, it\'s a fully-functional premium smartphone. With its advanced durability and powerful performance, it\'s the ultimate device for productivity and entertainment.' },
                { id: 'md-samsung-tab-s10', name: 'Galaxy Tab S10', price: 1099, description: 'The Galaxy Tab S10 is a premium Android tablet that offers a stunning AMOLED display with rich colors and deep contrast. It is powered by a flagship processor for incredible performance, making it perfect for both work and play. With seamless connectivity to the Samsung ecosystem and an included S Pen, it is a versatile tool for creativity and productivity.' },
              ]}
            },
            { id: 'md-google', name: 'Google Pixel', url: 'https://pixel.google.com/', logoPath: 'companies/google/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-google-pixel10-pro', name: 'Pixel 10 Pro', price: 999, description: 'The Pixel 10 Pro is the smartest Pixel yet, infused with Google\'s advanced AI. It features a pro-level camera system that takes breathtaking photos and videos, enhanced by computational photography. The powerful new Tensor G5 chip is custom-built for Pixel, providing incredible performance and enabling exclusive AI features that make your life easier.' },
                { id: 'md-google-pixel10', name: 'Pixel 10', price: 699, description: 'Experience the best of Google in a beautifully designed phone. The Pixel 10 features an amazing camera that captures every moment in stunning detail, helpful AI features that anticipate your needs, and a sleek, modern design. It’s a simple, powerful, and helpful phone that just keeps getting better with regular feature drops.' },
                { id: 'md-google-fold', name: 'Pixel Fold 2', price: 1799, description: 'The Pixel Fold 2 combines the helpfulness of a Pixel with the versatility of a foldable design. Use the exterior display as a premium smartphone, or unfold it to reveal a large, immersive display that\'s perfect for multitasking, watching videos, and reading. It\'s the best of both worlds, with Google\'s amazing software and camera experience.' },
                { id: 'md-google-tablet', name: 'Pixel Tablet 2', price: 499, description: 'The Pixel Tablet 2 is the only tablet that comes with a charging speaker dock, transforming it into a smart home hub. When docked, it can control your smart home, display photos, and play music with room-filling sound. Undock it, and it\'s a powerful Android tablet with a beautiful display and all-day battery life, perfect for entertainment and productivity.' },
              ]}
            },
            { id: 'md-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/', logoPath: 'companies/lenovo/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-lenovo-thinkphone', name: 'ThinkPhone by Motorola', price: 699, description: 'The ThinkPhone is engineered for business, offering enterprise-grade security and manageability. It integrates seamlessly with Lenovo ThinkPads through its "Ready For" platform, enabling unified workflows between your phone and PC. With its rugged, durable design (MIL-STD-810H tested) and features like a dedicated red key for custom actions, it\'s the perfect device for the modern professional.' },
                { id: 'md-lenovo-tab-p12', name: 'Tab P12', price: 349, description: 'The Lenovo Tab P12 is a large-screen tablet designed for both productivity and entertainment. It features a stunning 12.7-inch 3K display, which is perfect for streaming video or multitasking with multiple apps. With an optional keyboard and pen, it can easily transform into a lightweight laptop, making it a versatile companion for work, school, or home.' },
              ]}
            },
            { id: 'md-motorola', name: 'Motorola', url: 'https://www.motorola.com/', logoPath: 'companies/motorola/logo.png',
              pricing: { model: 'per-device', tiers: [
                { id: 'md-moto-thinkphone', name: 'ThinkPhone', price: 699, description: 'The ThinkPhone by Motorola is an enterprise-ready smartphone that brings the legendary reliability of the ThinkPad brand to your pocket. It offers seamless integration with Lenovo PCs, a suite of advanced security features called "ThinkShield for mobile," and a rugged design built to withstand the rigors of business use. It is the ultimate device for professionals who need a phone that works as hard as they do.' },
                { id: 'md-moto-edge', name: 'Motorola Edge+', price: 799, description: 'The Motorola Edge+ is a flagship smartphone that delivers a top-tier mobile experience. It features a premium, high-refresh-rate display that makes everything look incredibly smooth and fluid. The powerful camera system captures stunning photos and videos in any light, and its flagship processor ensures lightning-fast performance for gaming, multitasking, and more.' },
              ]}
            },
            { id: 'md-honeywell', name: 'Honeywell', url: 'https://sps.honeywell.com/', logoPath: 'companies/honeywell/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'md-honeywell-quote', name: 'Mobility Edge', description: 'Honeywell\'s Mobility Edge platform is a unified hardware and software architecture for rugged, enterprise mobile computers. Devices built on this platform offer a longer lifecycle, with support for more Android versions than typical consumer devices. This reduces total cost of ownership and simplifies IT management for large-scale deployments in logistics, retail, and field service.\n\nContact us for pricing on specific models of scanners, mobile computers, and tablets.' }] }
            },
        ]
    },
    {
        categoryName: "Mobile Device Management",
        categoryIcon: "Settings",
        providers: [
            { id: 'mdm-aspis', name: 'Aspis Cyber Security', url: 'https://aspiscyber.com/', logoPath: 'companies/aspis/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-aspis-quote', name: 'Managed MDM', description: 'Aspis Cyber Security provides comprehensive managed Mobile Device Management (MDM) services with a strong emphasis on security and compliance. They help businesses of all sizes to securely manage their fleet of mobile devices, enforce security policies, and protect corporate data. Their team of experts will handle the setup, monitoring, and ongoing management of your MDM platform.\n\nThis service is ideal for organizations that want to ensure a strong mobile security posture without the overhead of managing it in-house. Contact us for a tailored quote.' }] }
            },
            { id: 'mdm-vmware-ws1', name: 'VMware Workspace ONE', url: 'https://www.vmware.com/', logoPath: 'companies/vmware/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-ws1-standard', name: 'Standard', price: 5, description: 'Workspace ONE Standard provides core MDM capabilities for managing your fleet of devices. This includes device enrollment, configuration profiles to enforce settings, and security policies for passcode requirements and encryption. It is a solid foundation for businesses starting with mobile device management.' },
                  { id: 'mdm-ws1-advanced', name: 'Advanced', price: 8, description: 'The Advanced plan includes all the features of Standard and adds robust application management, allowing you to deploy, manage, and secure applications on all devices. It also includes a secure content locker for distributing corporate documents securely. This plan is designed for enterprises that need more control over applications and data.' },
              ]}
            },
            { id: 'mdm-ms-intune', name: 'Microsoft Intune', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
              pricing: { model: 'per-user', tiers: [
                  { id: 'mdm-intune-p1', name: 'Plan 1', price: 6, description: 'Microsoft Intune Plan 1 is a core component of the Enterprise Mobility + Security (EMS) suite. It is a cloud-based service that focuses on both mobile device management (MDM) and mobile application management (MAM). This allows you to manage how devices are used and also protect corporate data within applications, even on personal devices (BYOD).' },
                  { id: 'mdm-intune-p2', name: 'Plan 2', price: 10, description: 'Intune Plan 2 includes all the features of Plan 1 and adds more advanced capabilities for endpoint management. This includes privileged access management, Microsoft Tunnel for mobile application management, and endpoint analytics to proactively improve the user experience. It is designed for organizations with more complex security and management requirements.' },
              ]}
            },
            { id: 'mdm-jamf', name: 'Jamf', url: 'https://www.jamf.com/', logoPath: 'companies/jamf/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-jamf-pro', name: 'Jamf Pro', price: 4, description: 'Jamf Pro is widely considered the gold standard for managing Apple devices (macOS, iOS, iPadOS, and tvOS) in the enterprise. It offers a comprehensive set of tools for device deployment, policy management, application distribution, and inventory. Jamf Pro provides the depth and flexibility needed for large and complex Apple ecosystems.' },
                  { id: 'mdm-jamf-now', name: 'Jamf Now', price: 2, description: 'Jamf Now is a simplified, cloud-based MDM solution designed for small to medium-sized businesses that use Apple devices. It offers an intuitive interface for key tasks like device enrollment, deploying Wi-Fi settings, and distributing apps from the App Store. It\'s the easiest way to get started with Apple device management.' },
              ]}
            },
            { id: 'mdm-soti', name: 'SOTI', url: 'https://soti.net/', logoPath: 'companies/soti/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-soti-mobicontrol', name: 'MobiControl', price: 4, description: 'SOTI MobiControl is a robust Enterprise Mobility Management (EMM) and MDM solution that provides management for a wide range of devices and operating systems. It is particularly strong in managing ruggedized, special-purpose devices used in industries like logistics, retail, and healthcare. MobiControl provides granular control over devices and supports advanced use cases like remote control and kiosk mode.' },
              ]}
            },
            { id: 'mdm-mobileiron', name: 'Ivanti', url: 'https://www.ivanti.com/', logoPath: 'companies/ivanti/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-mobileiron-quote', name: 'Custom Quote', description: 'Ivanti Neurons for UEM (formerly MobileIron) is a comprehensive Unified Endpoint Management solution that provides a single pane of glass to manage devices across all major operating systems. It offers a zero-trust security model to protect corporate data on any device, anywhere. It is known for its strong security features and scalability for large enterprises.\n\nContact us for a custom quote based on your device count and specific security needs.' }] }
            },
            { id: 'mdm-ibm-maas360', name: 'IBM MaaS360', url: 'https://www.ibm.com/products/maas360', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-maas360-essentials', name: 'Essentials', price: 4, description: 'IBM MaaS360 Essentials provides the core MDM capabilities needed to manage and secure your mobile fleet. This includes device enrollment, policy enforcement for passcodes and restrictions, and the ability to distribute public and private applications. It is a solid starting point for enterprise mobility.' },
                  { id: 'mdm-maas360-deluxe', name: 'Deluxe', price: 5, description: 'The Deluxe plan includes all Essentials features and adds a secure productivity suite. This includes a secure container for corporate email, calendar, and contacts, a secure chat application, and a secure web browser to protect corporate data while browsing. This is ideal for organizations with BYOD policies.' },
                  { id: 'mdm-maas360-premier', name: 'Premier', price: 6, description: 'The Premier plan is the most comprehensive offering, adding advanced security features. It includes mobile threat management to protect against malware and phishing attacks, and a secure content locker for distributing and managing corporate documents. This plan provides the highest level of security for your mobile devices and data.' },
              ]}
            },
            { id: 'mdm-blackberry-uem', name: 'BlackBerry UEM', url: 'https://www.blackberry.com/', logoPath: 'companies/blackberry/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'mdm-blackberry-quote', name: 'Custom Quote', description: 'BlackBerry UEM is a unified endpoint management solution with a legendary reputation for security. It provides comprehensive management for a wide range of devices and is known for its secure containerization technology, which isolates corporate data from personal data on a device. It is an excellent choice for government agencies and regulated industries that require the highest level of security.\n\nContact us for a custom quote for this highly secure UEM platform.' }] }
            },
            { id: 'mdm-hexnode', name: 'Hexnode', url: 'https://www.hexnode.com/', logoPath: 'companies/hexnode/logo.png',
              pricing: { model: 'per-device', tiers: [
                  { id: 'mdm-hexnode-express', name: 'Express', price: 1, description: 'Hexnode\'s Express plan is an incredibly affordable entry-point into mobile device management. It provides basic device management features, allowing you to enforce security restrictions and manage settings on your mobile devices. It is perfect for very small businesses or those just getting started with MDM.' },
                  { id: 'mdm-hexnode-pro', name: 'Pro', price: 1.8, description: 'The Pro plan adds more advanced control, including application management for both public and enterprise apps, content management for secure document distribution, and the ability to lock devices into a single-app or multi-app kiosk mode. This is great for managing public-facing or special-purpose devices.' },
                  { id: 'mdm-hexnode-ultimate', name: 'Ultimate', price: 3.6, description: 'The Ultimate plan is a comprehensive Unified Endpoint Management (UEM) solution. It includes advanced features like remote control for troubleshooting devices, geofencing to enforce policies based on location, and extensive reporting capabilities. It provides a full suite of tools for managing a diverse fleet of endpoints.' },
              ]}
            },
        ]
    },
    {
        categoryName: "Mobile Services",
        categoryIcon: "Signal",
        providers: [
            { id: 'mobs-verizon', name: 'Verizon Wireless', url: 'https://www.verizon.com/', logoPath: 'companies/verizon/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-vz-unlimited', name: 'Unlimited Plus', price: 45, description: 'The Unlimited Plus plan from Verizon offers premium unlimited 5G data on their fastest network. It includes a generous mobile hotspot allowance, making it easy to work from anywhere. This plan also comes with international benefits for talk, text, and data, making it ideal for business travelers.' },
                { id: 'mobs-vz-welcome', name: 'Unlimited Welcome', price: 30, description: 'Unlimited Welcome is a cost-effective plan that provides all the mobile essentials for your business. It includes unlimited talk, text, and data with 5G access. This plan is perfect for businesses that need reliable mobile service for their team without the extra features of the premium plans.' },
              ]}
            },
            { id: 'mobs-att', name: 'AT&T Business', url: 'https://www.att.com/', logoPath: 'companies/att/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-att-unlimited', name: 'Unlimited Premium', price: 50, description: 'AT&T\'s Unlimited Premium is their top-tier business plan, offering unlimited premium data that won\'t be slowed down based on usage. It includes a large mobile hotspot data allowance and advanced security features like protection from spam and fraud calls. It is designed for businesses that rely heavily on mobile connectivity for their operations.' },
                { id: 'mobs-att-standard', name: 'Unlimited Standard', price: 40, description: 'The Unlimited Standard plan provides a solid foundation for everyday business use. It offers a substantial amount of high-speed data before speeds may be reduced, a mobile hotspot allowance, and access to AT&T\'s 5G network. This plan strikes a great balance between performance and value for businesses of all sizes.' },
              ]}
            },
            { id: 'mobs-tmobile', name: 'T-Mobile for Business', url: 'https://www.t-mobile.com/', logoPath: 'companies/t-mobile/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-tmo-go5g', name: 'Go5G Business Plus', price: 40, description: 'The Go5G Business Plus plan is packed with features for the modern mobile professional. It includes unlimited premium 5G data, a generous high-speed mobile hotspot allowance, and in-flight Wi-Fi on select airlines. This plan is specifically designed for business travelers and power users who need to stay productive on the go.' },
                { id: 'mobs-tmo-essentials', name: 'Business Unlimited Essentials', price: 25, description: 'This is a cost-effective unlimited plan that covers all the mobile essentials for your business. It includes unlimited talk, text, and data on T-Mobile\'s nationwide 5G network. This plan provides a reliable and affordable way to keep your entire team connected.' },
              ]}
            },
            { id: 'mobs-comcast', name: 'Comcast Business Mobile', url: 'https://business.comcast.com/', logoPath: 'companies/comcast-business/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-comcast-unlimited', name: 'Unlimited Mobile', price: 24, description: 'Comcast Business Mobile offers an exceptional value with its Unlimited Mobile plan, which is available exclusively to Comcast Business Internet customers. The service runs on Verizon\'s reliable nationwide network, providing excellent coverage and performance. You can mix and match Unlimited and By the Gig data options to create a plan that fits your business\'s unique needs and budget.' },
              ]}
            },
            { id: 'mobs-consumercellular', name: 'Consumer Cellular', url: 'https://www.consumercellular.com/', logoPath: 'companies/consumer-cellular/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-cc-5gb', name: '5 GB Plan', price: 25, description: 'This 5 GB data plan from Consumer Cellular is perfect for users with moderate data needs. It offers a flexible and low-cost way to stay connected without paying for a large, unlimited data bucket that you don\'t use. The service runs on the networks of AT&T and T-Mobile, ensuring great coverage.' },
                { id: 'mobs-cc-unlimited', name: 'Unlimited Plan', price: 50, description: 'The Unlimited Plan provides peace of mind with no overage charges. It offers a generous amount of high-speed data, after which speeds are reduced. This plan is ideal for heavy data users who want the freedom to stream, browse, and work without constantly monitoring their data usage.' },
              ]}
            },
            { id: 'mobs-mint', name: 'Mint Mobile', url: 'https://www.mintmobile.com/', logoPath: 'companies/mint-mobile/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'mobs-mint-5gb', name: '5GB Plan', price: 15, description: 'Mint Mobile is known for its incredible value, and the 5GB plan is a prime example. It is a prepaid plan that offers 5GB of high-speed data per month, along with unlimited talk and text. By paying for multiple months in advance, you can lock in a very low monthly rate. It is ideal for budget-conscious users and businesses.' },
                { id: 'mobs-mint-unlimited', name: 'Unlimited Plan', price: 30, description: 'Mint\'s prepaid Unlimited Plan offers a generous amount of high-speed data (40GB) and a hotspot allowance at a very competitive price. It provides all the data most users will ever need, along with the flexibility of a prepaid service with no contracts. It\'s a great option for power users who want to save money.' },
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
                  { id: 'neoc-vultr-cloud', name: 'Cloud Compute', price: 5, description: 'Vultr\'s Cloud Compute instances are known for their high-performance and excellent price-to-performance ratio. With a wide global footprint of data centers, you can deploy servers close to your users to ensure low latency. Vultr provides a straightforward, no-frills cloud experience that is perfect for developers and businesses that value raw performance. Starting at just $5 per month.' },
                  { id: 'neoc-vultr-bare', name: 'Bare Metal', price: 120, description: 'For workloads that require maximum performance and security, Vultr Bare Metal provides fully dedicated, non-virtualized servers. This solution gives you direct access to the hardware, bypassing the "noisy neighbor" effect of shared environments. It is ideal for large-scale databases, high-performance computing, and demanding enterprise applications. Starting at $120 per month.' },
              ]}
            },
            { id: 'neoc-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', logoPath: 'companies/digitalocean/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-do-droplet', name: 'Droplets', price: 4, description: 'DigitalOcean Droplets are simple, scalable virtual machines designed with developers in mind. Known for its ease of use, extensive documentation, and strong community support, DigitalOcean makes it incredibly easy to spin up a server and get started on your project. The predictable and affordable pricing makes it a favorite among developers and startups. Starting at just $4 per month.' },
                  { id: 'neoc-do-k8s', name: 'Kubernetes', price: 12, description: 'DigitalOcean Kubernetes (DOKS) simplifies container orchestration by managing the complex Kubernetes control plane for you. This allows you to focus on building and deploying your containerized applications without worrying about the underlying infrastructure. With simple, predictable pricing per node, DOKS is an accessible way for businesses to adopt modern, cloud-native architectures. Starting at $12 per month per node.' },
              ]}
            },
            { id: 'neoc-linode', name: 'Linode (Akamai)', url: 'https://www.linode.com/', logoPath: 'companies/linode/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-linode-shared', name: 'Shared CPU', price: 5, description: 'Linode\'s Shared CPU instances are a cost-effective and highly reliable option for a wide array of applications. From development environments to production websites, these instances provide a great balance of performance and price. Linode is known for its developer-friendly approach, straightforward pricing, and excellent customer support. Starting at just $5 per month.' },
                  { id: 'neoc-linode-dedicated', name: 'Dedicated CPU', price: 30, description: 'When your application requires consistent, high performance, Linode\'s Dedicated CPU instances are the ideal choice. These instances provide dedicated CPU cores, which means your performance is not affected by other users on the host machine. They are perfect for CPU-intensive workloads like CI/CD, video processing, and high-traffic applications. Starting at $30 per month.' },
              ]}
            },
            { id: 'neoc-upcloud', name: 'UpCloud', url: 'https://upcloud.com/', logoPath: 'companies/upcloud/logo.png',
              pricing: { model: 'feature', tiers: [
                  { id: 'neoc-upcloud-1cpu', name: '1 CPU, 1GB RAM', price: 5, description: 'UpCloud offers high-performance cloud servers that are known for their industry-leading reliability and speed. Their key differentiator is their MaxIOPS block storage, which is significantly faster than traditional SSD storage offered by other providers. This entry-level plan provides a powerful server for a very competitive price.' },
                  { id: 'neoc-upcloud-2cpu', name: '2 CPU, 2GB RAM', price: 10, description: 'This more powerful server configuration from UpCloud is ideal for growing applications that need additional compute and memory resources. With its high-performance CPU and faster-than-SSD storage, this plan ensures your application remains fast and responsive even as your user base grows. It represents an excellent value for performance-oriented workloads.' },
              ]}
            },
            { id: 'neoc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', logoPath: 'companies/flexential/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'neoc-flexential-quote', name: 'Hybrid IT Solutions', description: 'Flexential offers a comprehensive suite of hybrid IT solutions, including a robust Hosted Private Cloud offering. This service provides dedicated, single-tenant cloud infrastructure that delivers the security and control of a private environment with the scalability and flexibility of the cloud. It\'s an ideal solution for businesses with strict compliance or performance requirements.\n\nContact us for a custom quote on their private cloud and colocation services.' }] }
            },
            { id: 'neoc-coreweave', name: 'CoreWeave', url: 'https://www.coreweave.com/', logoPath: 'companies/coreweave/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'neoc-coreweave-quote', name: 'Specialized Cloud for AI', description: 'CoreWeave is a specialized cloud provider built from the ground up for GPU-accelerated workloads. They offer access to a massive fleet of the latest NVIDIA GPUs at a significantly lower cost than traditional cloud providers. This makes them the go-to platform for AI/ML training and inference, visual effects rendering, and other high-performance computing tasks.\n\nContact us for pricing on their GPU cloud instances.' }] }
            },
        ]
    },
    {
        categoryName: "Payroll and HR Services",
        categoryIcon: "DollarSign",
        providers: [
            { id: 'hr-adp', name: 'ADP', url: 'https://www.adp.com/', logoPath: 'companies/adp/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'hr-adp-quote', name: 'Workforce Now', description: 'ADP Workforce Now is a comprehensive, all-in-one HR platform for mid-sized businesses. It integrates payroll, time and attendance, benefits administration, and talent management into a single system. This unified approach simplifies HR processes, ensures compliance, and provides powerful analytics to help you manage your workforce more effectively.\n\nContact us for a custom quote based on your employee count and required modules.' }] }
            },
            { id: 'hr-paychex', name: 'Paychex', url: 'https://www.paychex.com/', logoPath: 'companies/paychex/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'hr-paychex-quote', name: 'Flex', description: 'Paychex Flex is a scalable, cloud-based HR solution designed to grow with your business. It offers a range of services, from simple payroll processing to a full suite of HR tools including hiring, onboarding, and benefits administration. With 24/7 support from HR professionals, Paychex provides peace of mind for businesses of all sizes.\n\nContact us to get a quote tailored to your specific payroll and HR needs.' }] }
            },
            { id: 'hr-gusto', name: 'Gusto', url: 'https://gusto.com/', logoPath: 'companies/gusto/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'hr-gusto-simple', name: 'Simple', price: 40, description: 'Gusto\'s Simple plan is perfect for small businesses that need straightforward, full-service payroll. It includes automated tax filing, employee self-service portals, and basic hiring and onboarding tools. The base price is $40 per month plus $6 per person per month.' },
                { id: 'hr-gusto-plus', name: 'Plus', price: 60, description: 'The Plus plan includes everything in Simple and adds more advanced HR tools. This includes time tracking, project tracking, PTO management, and next-day direct deposit. It\'s an all-in-one platform for managing your team. The base price is $60 per month plus $9 per person per month.' },
              ]}
            },
            { id: 'hr-rippling', name: 'Rippling', url: 'https://www.rippling.com/', logoPath: 'companies/rippling/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'hr-rippling-core', name: 'Core Platform', price: 35, description: 'Rippling\'s unique approach starts with a core workforce management platform that unifies all employee data. This becomes the single source of truth for your entire organization. From there, you can add on any service you need, including Payroll, Benefits, and IT management (like app and device management). This modular approach allows you to build a completely custom solution.\n\nThe base price is $35/month. Pricing for add-on services like Payroll starts at $8 per user per month. Contact us for a full quote.' }] }
            }
        ]
    },
    {
        categoryName: "Physical Security Integration",
        categoryIcon: "Shield",
        providers: [
            {
                id: 'phys-verkada',
                name: 'Verkada',
                url: 'https://www.verkada.com/',
                logoPath: 'companies/verkada/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'phys-verkada-quote', name: 'Cloud-Based Physical Security', description: 'Verkada offers a modern, cloud-based solution for physical security. Their platform integrates security cameras, access control, and environmental sensors into a single, easy-to-use web dashboard. The hybrid cloud approach makes it simple to manage security across all your locations.\n\nContact us for pricing on cameras, access control hardware, and software licenses.' }] }
            },
            {
                id: 'phys-adt',
                name: 'ADT Commercial',
                url: 'https://www.adt.com/commercial',
                logoPath: 'companies/adt/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'phys-adt-quote', name: 'Commercial Security Integration', description: 'ADT Commercial is a leading provider of integrated security solutions for businesses. They design, install, and monitor systems that include intrusion detection, video surveillance, access control, and fire safety. Their expertise ensures a comprehensive security solution tailored to your business\'s needs.\n\nContact us for a professional security assessment and quote.' }] }
            },
        ]
    },
    {
        categoryName: "POTS Solutions",
        categoryIcon: "Phone",
        providers: [
            { id: 'pots-acc-business', name: 'ACC Business', url: 'https://www.accbusiness.com/', logoPath: 'companies/acc-business/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-acc-business-quote', name: 'Analog Line Replacement', description: 'ACC Business is an AT&T-backed provider that offers tailored telecommunications solutions, often at a very competitive price point. They can provide a range of analog line replacement options, leveraging the power and reliability of the AT&T network. They specialize in creating custom solutions for small and mid-sized businesses, providing a high level of service and support.\n\nContact us for a competitive quote on replacing your analog lines.' }] }
            },
            { id: 'pots-att', name: 'AT&T Business', url: 'https://www.business.att.com/', logoPath: 'companies/att/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-att-quote', name: 'Phone Lines for Business', description: 'AT&T Business provides a range of solutions to meet your voice needs, including both traditional analog phone lines where available, and modern wireless replacement options. Their wireless solutions leverage the broad coverage of the AT&T mobile network to provide a reliable alternative for critical services like alarms and point-of-sale systems.\n\nContact us to discuss the best voice line solution for your specific business requirements and locations.' }] }
            },
            { id: 'pots-cradlepoint', name: 'Cradlepoint', url: 'https://cradlepoint.com/', logoPath: 'companies/cradlepoint/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-cradlepoint-quote', name: 'Wireless WAN for POTS', description: 'Cradlepoint\'s enterprise-grade cellular routers can be used to create highly reliable wireless connections for POTS replacement. By combining a Cradlepoint router with a POTS-to-Ethernet adapter, you can connect your legacy analog devices to a modern, manageable, and resilient wireless network. This is a flexible solution for businesses that want to build their own POTS replacement architecture.\n\nContact us for a quote on Cradlepoint routers and NetCloud service plans.' }] }
            },
            { id: 'pots-dataremote', name: 'DataRemote', url: 'https://www.dataremote.com/', logoPath: 'companies/dataremote/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-dataremote-quote', name: 'POTS-in-a-Box', description: 'DataRemote is a manufacturer of specialized hardware designed to facilitate the transition from analog POTS lines to cellular networks. Their "POTS-in-a-Box" solutions are gateways that connect to existing analog devices (like alarm panels or fax machines) and provide connectivity over an LTE or 5G network. This allows businesses to keep their existing equipment while modernizing the underlying connection.\n\nContact us for pricing on DataRemote hardware solutions.' }] }
            },
            { id: 'pots-digi', name: 'Digi', url: 'https://www.digi.com/', logoPath: 'companies/digi/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-digi-quote', name: 'IoT Connectivity for POTS', description: 'Digi offers a wide range of industrial-grade cellular routers and gateways that are well-suited for connecting critical POTS devices to modern networks. Their hardware is known for its reliability and security features, making it a solid choice for connecting life-safety systems and other important analog devices over an an LTE or 5G network. This approach allows for remote monitoring and management that is not possible with traditional copper lines.\n\nContact us for pricing on Digi hardware.' }] }
            },
            { id: 'pots-granite', name: 'Granite Telecommunications', url: 'https://www.granitenet.com/', logoPath: 'companies/granite-telecommunications/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-granite-quote', name: 'POTS Replacement', description: 'Granite is a leader in managing and consolidating Plain Old Telephone Service (POTS) lines for large, multi-location businesses. As traditional copper lines are being retired, Granite provides comprehensive replacement strategies, utilizing a range of alternative technologies like wireless and IP-based solutions to ensure continuity for critical services like alarms, elevators, and fax lines.\n\nTheir service simplifies the management of thousands of lines into a single point of contact and a single invoice. Contact us for a custom quote.' }] }
            },
            { id: 'pots-mach-networks', name: 'MACH Networks', url: 'https://machnetworks.com/', logoPath: 'companies/mach-networks/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-mach-quote', name: 'Wireless POTS Replacement', description: 'MACH Networks specializes in providing fully-managed LTE and 5G solutions for replacing traditional analog phone lines. They offer a complete, turnkey service that includes the necessary hardware, network connectivity from major carriers, and ongoing monitoring and management. This is an ideal solution for businesses looking for a simple, reliable way to replace their aging POTS lines for fire alarms, elevators, and other critical systems.\n\nContact us for a custom quote that includes both hardware and monthly service.' }] }
            },
            { id: 'pots-mettel', name: 'MetTel', url: 'https://www.mettel.net/', logoPath: 'companies/mettel/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-mettel-quote', name: 'POTS Transformation', description: 'MetTel provides a comprehensive, managed approach to "POTS Transformation." They assess your entire inventory of analog lines and develop a customized strategy to replace them with more modern, reliable, and cost-effective technologies, including wireless and IP-based solutions. Their fully managed service handles everything from procurement and installation to ongoing monitoring and support.\n\nThis is an end-to-end solution for large enterprises looking to modernize their legacy voice infrastructure. Contact us for a custom plan.' }] }
            },
            {
                id: 'pots-momentum',
                name: 'Momentum Telecom',
                url: 'https://momentumtelecom.com/',
                logoPath: 'companies/momentum-telecom/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-momentum-quote', name: 'Analog Line Replacement', description: 'Momentum Telecom provides a range of cloud communications solutions, including reliable analog line replacement services. They leverage broadband and wireless connectivity to replace aging POTS lines, ensuring business continuity for essential services while often reducing monthly telecom costs. Their solutions are suitable for businesses of all sizes looking to modernize their voice infrastructure.\n\nContact us to learn about Momentum\'s flexible POTS replacement options.' }] }
            },
            {
                id: 'pots-ooma',
                name: 'Ooma AirDial',
                url: 'https://www.ooma.com/business/airdial/',
                logoPath: 'companies/ooma/logo.png',
                pricing: { model: 'per-device', tiers: [
                    { id: 'pots-ooma-airdial', name: 'AirDial POTS Replacement', price: 39.99, description: 'Ooma AirDial is a complete, all-in-one hardware and service solution designed to replace traditional analog lines for life-safety systems. It provides a dedicated wireless connection (with battery backup) for fire alarms, elevator phones, and emergency call boxes, ensuring compliance with regulatory requirements. The solution is fully managed and monitored through an online portal.\n\nThe price shown is per line, per month for the service, with a one-time cost for the hardware.' }
                ]}
            },
            {
                id: 'pots-valiant',
                name: 'Valiant',
                url: 'https://www.valiant.com/',
                logoPath: 'companies/valiant/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-valiant-quote', name: 'POTS Line Replacement', description: 'Valiant offers comprehensive managed services for POTS line replacement, helping enterprises transition from legacy copper infrastructure to modern wireless and IP-based alternatives. They specialize in handling large, complex, multi-location deployments for critical services like alarms, elevators, and POS systems, providing a single point of contact and simplified billing.\n\nContact us for a tailored quote to manage your POTS transformation.' }] }
            },
            { id: 'pots-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/', logoPath: 'companies/verizon/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'pots-verizon-quote', name: 'POTS Replacement', description: 'Verizon Business offers wireless POTS replacement solutions that leverage their extensive and highly reliable LTE and 5G networks. This provides a secure and compliant alternative to a traditional copper lines for critical applications like fire alarms, security systems, and elevators. By moving to a wireless solution, businesses can often reduce costs and increase reliability.\n\nContact us to explore Verizon\'s wireless options for replacing your analog lines.' }] }
            },
        ]
    },
    {
        categoryName: "SD-WAN",
        categoryIcon: "Globe",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-cisco-50', name: 'Up to 50 Users', description: 'Cisco\'s SD-WAN solution, powered by Viptela, provides secure, automated, and intelligent network management for small to medium-sized branch offices. This plan enables you to optimize application performance over any connection (MPLS, internet, 4G) and simplify your WAN architecture with centralized, cloud-based control.', trialUrl: 'https://www.cisco.com/c/en/us/products/routers/sd-wan/index.html#~stickynav=1' },
                { id: 'sdwan-cisco-100', name: 'Up to 100 Users', description: 'This scalable SD-WAN solution is designed for mid-sized deployments. It offers advanced application performance visibility and ensures a high-quality user experience for critical cloud applications. The platform\'s advanced security features provide robust protection for your branch offices and remote users.' },
                { id: 'sdwan-cisco-500', name: '500+ Users', description: 'Our enterprise-scale SD-WAN solution provides comprehensive security, advanced analytics, and centralized policy control for large, global organizations. It enables you to build a secure access service edge (SASE) architecture, combining networking and security into a single, cloud-delivered service to protect your distributed workforce.' },
              ]}
            },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/', logoPath: 'companies/fortinet/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-fortinet-50', name: 'Up to 50 Users', description: 'Fortinet offers a unique Secure SD-WAN solution that is fully integrated into their FortiGate Next-Generation Firewalls. This provides a cost-effective and highly secure solution for small deployments, as you get both industry-leading security and advanced SD-WAN capabilities in a single appliance, managed from one console.' },
                { id: 'sdwan-fortinet-100', name: 'Up to 100 Users', description: 'This mid-sized SD-WAN deployment provides application-aware routing to intelligently steer traffic and self-healing capabilities to automatically recover from network brownouts or outages. It ensures that your critical applications are always running with the best possible performance and reliability.' },
                { id: 'sdwan-fortinet-500', name: '500+ Users', description: 'Fortinet\'s enterprise-scale SD-WAN solution delivers centralized management and deep analytics for large, distributed networks. The Fortinet Security Fabric provides a unified view of your entire network, from the data center to the cloud to the branch, enabling consistent policy enforcement and simplified operations.' },
              ]}
            },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/', logoPath: 'companies/palo-alto-networks/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-paloalto-50', name: 'Up to 50 Users', description: 'Prisma SD-WAN from Palo Alto Networks is a cloud-delivered solution that makes branch networking simple and secure. It uses application-defined policies, allowing you to prioritize critical apps and ensure they always have the bandwidth they need. This plan is perfect for small businesses looking to improve cloud application performance.' },
                { id: 'sdwan-paloalto-100', name: 'Up to 100 Users', description: 'This scalable SD-WAN solution for mid-sized companies ensures optimal application performance and enables a secure access service edge (SASE) architecture. By integrating with Prisma Access, you can provide consistent security for all your users, whether they are at the office or working remotely.' },
                { id: 'sdwan-paloalto-500', name: '500+ Users', description: 'The enterprise-grade Prisma SD-WAN solution provides autonomous capabilities, leveraging AI and machine learning (AIOps) to predict and resolve network issues before they impact users. This self-driving network simplifies operations and ensures a superior user experience for large, complex organizations.' },
              ]}
            },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/', logoPath: 'companies/vmware/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-vmware-50', name: 'Up to 50 Users', description: 'VMware SD-WAN offers exceptional application performance through its Dynamic Multi-Path Optimization (DMPO) technology. For small deployments, this means your real-time applications like VoIP and video conferencing will be clear and reliable, even over standard internet connections. A global network of cloud gateways ensures fast and dependable access to SaaS applications.' },
                { id: 'sdwan-vmware-100', name: 'Up to 100 Users', description: 'This robust SD-WAN solution for mid-sized businesses simplifies branch networking by providing centralized management and zero-touch provisioning. It ensures that all your applications, whether in the data center or the cloud, perform at their best, improving user productivity and satisfaction.' },
                { id: 'sdwan-vmware-500', name: '500+ Users', description: 'The enterprise-scale VMware SD-WAN provides massive scalability, intrinsic security, and automated operations for global networks. It is a key component of VMware\'s SASE solution, providing a unified platform for networking and security that is simple, secure, and scalable.' },
              ]}
            },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', logoPath: 'companies/versa-networks/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-versa-50', name: 'Up to 50 Users', description: 'Versa Secure SD-WAN provides a unified solution for smaller organizations by integrating networking and advanced security into a single software platform. This approach reduces complexity and lowers costs by eliminating the need for multiple point products at the branch office.' },
                { id: 'sdwan-versa-100', name: 'Up to 100 Users', description: 'This scalable and feature-rich SD-WAN solution is ideal for growing businesses. It offers multi-tenancy, which is great for managed service providers, and provides advanced analytics for deep visibility into network and application performance. It gives you the tools you need to effectively manage and secure your growing network.' },
                { id: 'sdwan-versa-500', name: '500+ Users', description: 'For large enterprises, Versa offers a comprehensive SASE platform that fully integrates SD-WAN, Zero Trust Network Access (ZTNA), Secure Web Gateway (SWG), and Next-Generation Firewall (NGFW) capabilities. This provides a single, cloud-native solution to connect and secure all your users, devices, and sites.' },
              ]}
            },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', logoPath: 'companies/aryaka/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-aryaka-quote', name: 'Managed SD-WAN', description: 'Aryaka offers a unique, fully managed SD-WAN and SASE solution that is delivered as a service over their global private network. This approach bypasses the unpredictable public internet for business-critical traffic, resulting in superior application performance and reliability. It is an ideal solution for businesses that want a turnkey, all-in-one service without the complexity of managing their own WAN.\n\nContact us for pricing, which is based on site bandwidth and desired features.' }] }
            },
            { id: 'sdwan-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/', logoPath: 'companies/juniper-networks/logo.png',
               pricing: { model: 'per-user', tiers: [
                { id: 'sdwan-juniper-50', name: 'Up to 50 Users', description: 'Juniper\'s SD-WAN solution is driven by Mist AI, which brings automation and insights to your wide area network. For small businesses, this means a more reliable and self-correcting network that requires less manual intervention. The platform optimizes user experiences by monitoring application performance and proactively addressing issues.' },
                { id: 'sdwan-juniper-100', name: 'Up to 100 Users', description: 'This scalable, AI-driven SD-WAN solution for mid-sized enterprises provides deep insights into network health, anomaly detection, and self-driving network capabilities. It simplifies operations and helps you meet your Service Level Expectations (SLEs) for all critical applications.' },
                { id: 'sdwan-juniper-500', name: '500+ Users', description: 'The enterprise-scale, AI-driven SD-WAN from Juniper is designed for large, distributed organizations that want to simplify their network operations while ensuring the best possible user experience. The Mist AI engine automates troubleshooting and provides unparalleled visibility across the entire network fabric.' },
              ]}
            },
            { id: 'sdwan-silverpeak', name: 'HPE/Aruba (Silver Peak)', url: 'https://www.arubanetworks.com/', logoPath: 'companies/aruba/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'sdwan-silverpeak-quote', name: 'EdgeConnect', description: 'The Aruba EdgeConnect SD-WAN platform (formerly Silver Peak) is designed to be business-driven. It allows you to define application policies based on business intent, and the platform automatically steers traffic to ensure performance and security. A key feature is its ability to improve application performance over any transport, including broadband, reducing reliance on expensive MPLS circuits.\n\nContact an Aruba partner for pricing on EdgeConnect physical or virtual appliances and software licenses.' }] }
            },
        ]
    },
    {
        categoryName: "Security Professional Services",
        categoryIcon: "Lock",
        providers: [
            { id: 'secpro-bishopfox', name: 'Bishop Fox', url: 'https://bishopfox.com/', logoPath: 'companies/bishop-fox/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-bf-pentest', name: 'Penetration Test', price: 15000, description: 'A Bishop Fox penetration test provides an in-depth, manual security assessment of your applications or networks to identify and exploit vulnerabilities. Their world-class consultants simulate real-world attacks to discover weaknesses that automated tools miss. This service is ideal for testing the security of web applications, mobile apps, and internal or external networks. The starting price is for a standard web application assessment.' },
                  { id: 'secpro-bf-redteam', name: 'Red Team Exercise', price: 50000, description: 'A red team exercise is a goal-oriented, adversarial attack simulation designed to test your organization\'s overall security posture, including its people, processes, and technology. The Bishop Fox team will use a combination of techniques to try and achieve a specific objective, such as gaining access to sensitive data. This provides a realistic measure of your detection and response capabilities. The starting price is for a two-week engagement.' },
              ]}
            },
            { id: 'secpro-kudelski', name: 'Kudelski Security', url: 'https://www.kudelskisecurity.com/', logoPath: 'companies/kudelski-security/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-ks-assessment', name: 'Security Assessment', price: 10000, description: 'Kudelski Security offers a comprehensive range of security assessments to evaluate your security posture. This can include risk assessments to identify key threats, compliance assessments against standards like PCI DSS or HIPAA, and security program maturity assessments. These services provide a clear roadmap for improving your security strategy. The starting price is for a standard risk assessment.' },
                  { id: 'secpro-ks-vciso', name: 'vCISO Retainer', price: 5000, description: 'For organizations that need strategic security leadership but don\'t have a full-time Chief Information Security Officer, Kudelski\'s vCISO service is an ideal solution. You get access to a team of experienced security executives on a fractional basis to help you build and manage your security program, guide strategy, and report to the board. The starting price is for a monthly retainer.' },
              ]}
            },
            { id: 'secpro-optiv', name: 'Optiv', url: 'https://www.optiv.com/', logoPath: 'companies/optiv/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-optiv-quote', name: 'Advisory Services', description: 'Optiv is a "cyber advisory and solutions leader" that provides a wide range of strategic security services. Their advisory practice can help you with everything from developing a security strategy and architecture to managing risk and achieving compliance. They take a business-first approach to help you align your security program with your organizational goals.\n\nContact us for a quote on their advisory services, which are tailored to your specific needs.' }] }
            },
            { id: 'secpro-guidepoint', name: 'GuidePoint Security', url: 'https://www.guidepointsecurity.com/', logoPath: 'companies/guidepoint-security/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-gp-ir', name: 'Incident Response Retainer', price: 20000, description: 'An Incident Response (IR) retainer with GuidePoint Security ensures that you have expert help on standby in the event of a security breach. A retainer guarantees rapid response times and provides you with a team of forensic investigators and incident responders who can help you contain the threat, understand the impact, and recover quickly. The starting price is for an annual retainer.' },
                  { id: 'secpro-gp-pentest', name: 'Cloud Penetration Test', price: 18000, description: 'GuidePoint offers specialized penetration testing services for cloud environments like AWS, Azure, and Google Cloud. Their experts will test for common cloud misconfigurations, identity and access management issues, and vulnerabilities in your cloud-native applications and services. This is essential for ensuring the security of your cloud infrastructure. The starting price is for a standard cloud configuration review.' },
              ]}
            },
            { id: 'secpro-crowdstrike-svcs', name: 'CrowdStrike Services', url: 'https://www.crowdstrike.com/services/', logoPath: 'companies/crowdstrike/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-cs-quote', name: 'Proactive & Incident Response', description: 'CrowdStrike, a leader in endpoint security, also offers a full suite of professional services. Their proactive services include tabletop exercises to test your response plans, threat hunting to proactively search for adversaries in your network, and security assessments. Their emergency services provide world-class incident response and forensic investigation in the event of a breach.\n\nContact us for pricing on their range of security services.' }] }
            },
            { id: 'secpro-mandiant', name: 'Mandiant (Google)', url: 'https://cloud.google.com/mandiant', logoPath: 'companies/mandiant/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-mandiant-quote', name: 'Consulting Services', description: 'Mandiant, now part of Google Cloud, is world-renowned for its expertise in incident response and threat intelligence. Their consulting services are built on the front-line experience gained from investigating the world\'s most significant security breaches. They offer a range of services, including incident response, security assessments, and strategic advisory services to help you build a more resilient security program.\n\nContact us for a quote from one of the most respected names in cybersecurity.' }] }
            },
            { id: 'secpro-rapid7-svcs', name: 'Rapid7 Services', url: 'https://www.rapid7.com/services/', logoPath: 'companies/rapid7/logo.png',
              pricing: { model: 'project', tiers: [
                  { id: 'secpro-r7-pentest', name: 'Penetration Testing', price: 12000, description: 'Rapid7 offers a variety of penetration testing services to help you identify and remediate security weaknesses. This includes testing for web and mobile applications, internal and external networks, and cloud environments. Their methodical approach helps you understand your real-world risk and prioritize your remediation efforts. The starting price is for a standard web application penetration test.' },
                  { id: 'secpro-r7-assessment', name: 'Security Assessment', price: 8000, description: 'In addition to penetration testing, Rapid7 provides targeted security assessments to evaluate specific areas of your security program. This can include threat modeling to identify likely attack paths, security program maturity assessments, and advisory services to help you build a more effective security strategy. The starting price is for a standard threat modeling exercise.' },
              ]}
            },
            { id: 'secpro-ncc', name: 'NCC Group', url: 'https://www.nccgroup.com/', logoPath: 'companies/ncc-group/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-ncc-quote', name: 'Security Consulting', description: 'NCC Group is a global cybersecurity consultancy that offers a wide range of services to help organizations manage their cyber risk. Their services include technical assurance (like penetration testing and code reviews), compliance consulting (for standards like PCI DSS and ISO 27001), and incident response. They work as a partner to help you build a more secure and resilient organization.\n\nContact us for a quote on their extensive portfolio of security consulting services.' }] }
            },
            { id: 'secpro-beazley', name: 'Beazley', url: 'https://www.beazley.com/', logoPath: 'companies/beazley/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'secpro-beazley-quote', name: 'Cyber & Tech Insurance', description: 'Beazley is a specialist insurance provider that offers comprehensive cyber and technology insurance policies. A key part of their offering is their in-house incident response team, which provides pre-breach and post-breach services to their policyholders. This can include risk management advice, tabletop exercises, and expert handling of a security incident, including forensics, legal, and PR services.\n\nContact us for a quote on a cyber insurance policy that includes these valuable response services.' }] }
            },
        ]
    },
    {
        categoryName: "Server Hardware",
        categoryIcon: "Server",
        providers: [
            { id: 'shw-dell', name: 'Dell Technologies', url: 'https://www.dell.com/', logoPath: 'companies/dell/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-dell-quote', name: 'PowerEdge Servers', description: 'Dell PowerEdge servers are a global leader in the server market, offering a comprehensive portfolio of rack, tower, and modular servers. They are designed to handle a wide range of workloads, from small business applications to high-performance computing and enterprise data centers. With features like integrated security and intelligent automation, PowerEdge servers help you innovate and adapt in a changing business landscape.\n\nContact us for a custom quote on a server configured to your exact specifications.' }] }
            },
            { id: 'shw-hpe', name: 'HPE', url: 'https://www.hpe.com/', logoPath: 'companies/hpe/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-hpe-quote', name: 'ProLiant Servers', description: 'HPE ProLiant servers are renowned for their industry-leading performance, security, and automation capabilities. A key feature is HPE\'s "silicon root of trust," which builds security directly into the hardware, providing a secure foundation for your infrastructure. ProLiant servers are designed to be highly automated and are managed through HPE\'s Integrated Lights-Out (iLO) for simplified operations.\n\nContact us for a custom quote on an HPE ProLiant server for your data center needs.' }] }
            },
            { id: 'shw-lenovo', name: 'Lenovo', url: 'https://www.lenovo.com/', logoPath: 'companies/lenovo/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-lenovo-quote', name: 'ThinkSystem Servers', description: 'Lenovo ThinkSystem servers are known for their legendary reliability and performance. They offer a broad portfolio of servers, including rack, tower, and blade systems, to meet the needs of data centers of all sizes. Lenovo consistently ranks as one of the most reliable server vendors, ensuring that your critical workloads are running on a dependable platform.\n\nContact us for a quote on a highly reliable Lenovo server for your business.' }] }
            },
            { id: 'shw-supermicro', name: 'Supermicro', url: 'https://www.supermicro.com/', logoPath: 'companies/supermicro/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-supermicro-quote', name: 'Custom Servers', description: 'Supermicro specializes in high-performance, high-efficiency server technology and innovation. They are known for their wide range of server solutions, including GPU-optimized systems for AI and high-performance computing, as well as high-density storage servers. Their building-block approach allows for the creation of highly customized server solutions to meet specific workload requirements.\n\nContact us for pricing on a custom-built server solution from Supermicro.' }] }
            },
            { id: 'shw-cisco-ucs', name: 'Cisco UCS', url: 'https://www.cisco.com/', logoPath: 'companies/cisco/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-cisco-quote', name: 'UCS Servers', description: 'Cisco\'s Unified Computing System (UCS) revolutionized the server market by integrating computing, networking, and storage into a single, cohesive system. This approach simplifies management, reduces cabling, and lowers the total cost of ownership. Cisco UCS is known for its service profiles, which allow for rapid provisioning and stateless computing, making it ideal for virtualized and cloud environments.\n\nContact us for a quote on Cisco UCS blade or rack servers.' }] }
            },
            { id: 'shw-ibm-power', name: 'IBM Power', url: 'https://www.ibm.com/power', logoPath: 'companies/ibm/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-ibm-power-quote', name: 'Power Systems', description: 'IBM Power systems are enterprise servers designed for mission-critical applications and AI workloads. Built on IBM\'s POWER processor architecture, these servers are known for their exceptional performance, reliability, and security. They are particularly well-suited for running demanding databases like Oracle and SAP HANA, as well as for building large-scale private cloud environments.\n\nContact us for pricing on an IBM Power system for your enterprise needs.' }] }
            },
            { id: 'shw-oracle-x86', name: 'Oracle', url: 'https://www.oracle.com/', logoPath: 'companies/oracle/logo.png',
              pricing: { model: 'quote-based', tiers: [{ id: 'shw-oracle-x86-quote', name: 'X86 Servers', description: 'Oracle\'s x86 servers are engineered, tested, and optimized to run Oracle software, including the Oracle Database, with the highest levels of performance and reliability. While they are standard x86 servers, they are designed to provide the best experience for customers running an Oracle-centric IT environment. They offer unique features that can improve the performance and manageability of Oracle workloads.\n\nContact us for pricing on an Oracle server optimized for your software stack.' }] }
            },
        ]
    },
    {
        categoryName: "Structured Cabling",
        categoryIcon: "Network",
        providers: [
            {
                id: 'cable-commscope', name: 'CommScope', url: 'https://www.commscope.com/', logoPath: 'companies/commscope/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cable-commscope-quote', name: 'Fiber & Copper Infrastructure', description: 'CommScope is a global leader in structured cabling solutions, providing high-performance fiber and copper infrastructure for data centers and enterprise networks. Our systems are designed for reliability and scalability, supporting the ever-increasing bandwidth demands of modern businesses.\n\nContact us for a comprehensive site survey and custom quote for your structured cabling needs.' }] }
            },
            {
                id: 'cable-panduit', name: 'Panduit', url: 'https://www.panduit.com/', logoPath: 'companies/panduit/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cable-panduit-quote', name: 'Physical Infrastructure Solutions', description: 'Panduit offers complete physical infrastructure solutions that help businesses optimize their data centers and office spaces. Our portfolio includes high-quality cabling, conduit, racks, and management systems that work together to simplify deployment and ensure maximum performance.\n\nContact us for a detailed quote tailored to your facility\'s physical infrastructure requirements.' }] }
            },
            {
                id: 'cable-corning', name: 'Corning', url: 'https://www.corning.com/', logoPath: 'companies/corning/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'cable-corning-quote', name: 'Optical Connectivity', description: 'Corning is world-renowned for its innovation in fiber optics. We provide cutting-edge optical connectivity solutions that power some of the world\'s largest data centers and communication networks. Our products are designed for high density and rapid installation, minimizing downtime and maximizing capacity.\n\nContact us for a specialized quote for your fiber-to-the-desk or data center interconnect project.' }] }
            }
        ]
    },
    {
        categoryName: "Telecom Expense Management",
        categoryIcon: "Contact",
        providers: [
            {
                id: 'tem-tangoe', name: 'Tangoe', url: 'https://www.tangoe.com/', logoPath: 'companies/tangoe/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-tangoe-quote', name: 'TEM Platform', description: 'Tangoe is a leading provider of Technology Expense and Asset Management solutions. Their platform helps businesses manage and optimize their spending across telecom, mobile, and cloud services. By centralizing inventory, invoices, and usage data, Tangoe provides the visibility and control needed to identify savings opportunities and streamline operations.\n\nTheir services can help you reduce costs, improve efficiency, and gain a better understanding of your technology landscape. Contact us for a custom quote.' }] }
            },
            {
                id: 'tem-calero', name: 'Calero', url: 'https://www.calero.com/', logoPath: 'companies/calero/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-calero-quote', name: 'TEM Solutions', description: 'Calero offers a comprehensive suite of telecom and mobility expense management solutions. Their platform helps organizations to manage the entire lifecycle of their communications assets, from procurement and invoice processing to usage analytics and cost optimization. They provide the tools and insights needed to control your telecom spend and improve operational efficiency.\n\nContact us for a custom quote based on the size and complexity of your telecom environment.' }] }
            },
            {
                id: 'tem-sakon', name: 'Sakon', url: 'https://www.sakon.com/', logoPath: 'companies/sakon/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-sakon-quote', name: 'TEM & MDM Platform', description: 'Sakon offers a unique platform that combines Telecom Expense Management (TEM) with Managed Mobility Services (MMS). This unified approach allows businesses to manage not only their telecom costs but also their entire fleet of mobile devices from a single platform. This simplifies management, improves visibility, and helps to control costs across both fixed and mobile communications.\n\nContact us for a quote on Sakon\'s integrated TEM and mobility management platform.' }] }
            },
            {
                id: 'tem-auditmacs', name: 'Auditmacs', url: 'https://www.auditmacs.com/', logoPath: 'companies/auditmacs/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'tem-auditmacs-quote', name: 'Telecom & Mobility Management', description: 'Auditmacs provides technology expense management and lifecycle services with a focus on delivering measurable ROI. Their services include invoice auditing to recover billing errors, contract negotiation to secure better rates, and inventory management to ensure you are only paying for what you use. They offer a hands-on, high-touch approach to managing telecom expenses.\n\nContact us for a free consultation and to learn how much you can save.' }] }
            },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        categoryIcon: "Phone",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', logoPath: 'companies/ringcentral/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-rc-core', name: 'Core', price: 20, description: 'The RingCentral Core plan provides an essential, all-in-one business phone system. It includes unlimited calling within the US and Canada, robust team messaging capabilities, and business SMS. This plan is perfect for small businesses and teams that need a reliable and professional communications platform to connect with customers and collaborate internally.', demoUrl: 'https://www.youtube.com/embed/DFR1A3p_a-g' },
                { id: 'voip-rc-advanced', name: 'Advanced', price: 25, description: 'The Advanced plan builds on the Core features by adding powerful capabilities for managing a higher volume of calls and more complex workflows. This includes a multi-level auto-attendant for sophisticated call routing, real-time call monitoring for quality assurance, and out-of-the-box integrations with popular business applications like Salesforce and Zendesk.' },
                { id: 'voip-rc-ultra', name: 'Ultra', price: 35, description: 'Our top-tier Ultra plan is designed for data-driven organizations. It includes all the features of the Advanced plan and adds unlimited cloud storage for call recordings and messages, advanced device analytics, and business intelligence features for deep insights into your communication patterns. It offers the most comprehensive set of tools for optimizing your business communications.' },
              ]}
            },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/', logoPath: 'companies/microsoft/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-ms-phone', name: 'Teams Phone Standard', price: 15, description: 'Microsoft Teams Phone Standard is an add-on license for Microsoft 365 that adds cloud-based PBX capabilities to Microsoft Teams. This allows your users to make, receive, and transfer calls to and from landlines and mobile phones on the public switched telephone network (PSTN) directly from the Teams interface. This license requires a connection to the PSTN, either through a Microsoft Calling Plan or Direct Routing.' },
                { id: 'voip-ms-domestic', name: 'Teams Phone with Calling Plan', price: 20, description: 'This plan provides a bundled, all-in-one solution for domestic calling within Teams. It includes both the Teams Phone system license and a Microsoft Domestic Calling Plan, which provides a pool of minutes for making calls to landlines and mobile phones in your country. This simplifies billing and management by providing a single solution from Microsoft for all your calling needs.' },
              ]}
            },
            { id: 'voip-zoom', name: 'Zoom', url: 'https://zoom.us/', logoPath: 'companies/zoom/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-zoom-pro', name: 'Zoom One Pro', price: 15.99, description: 'The Zoom One Pro plan combines the world-class video meetings your team already knows and loves with persistent team chat and a cloud phone system. This plan includes metered outbound calling, allowing you to pay as you go for your phone calls, making it a flexible and cost-effective option for businesses with lower call volumes.' },
                { id: 'voip-zoom-bus', name: 'Zoom One Business', price: 19.99, description: 'The Zoom One Business plan is a comprehensive collaboration suite that includes everything in the Pro plan and adds unlimited regional calling. This provides predictable monthly costs for your business communications. It also includes more advanced features, making it ideal for businesses that are scaling their communication and collaboration efforts.' },
              ]}
            },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', logoPath: 'companies/nextiva/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-nextiva-essential', name: 'Essential', price: 23, description: 'Nextiva\'s Essential plan provides a complete and reliable business phone system with all the core features you need. This includes unlimited calling in the US and Canada, a professional auto-attendant to greet and route callers, and voicemail-to-email transcription so you never miss an important message. It\'s a solid foundation for any business\'s communications.' },
                { id: 'voip-nextiva-pro', name: 'Professional', price: 27, description: 'The Professional plan is designed for teams that need more collaboration tools. It includes everything in the Essential plan and adds multi-party conference calling for group discussions and full integration with the Nextiva mobile app, which turns any smartphone into a powerful business phone. This ensures your team can stay connected and productive from anywhere.' },
                { id: 'voip-nextiva-enterprise', name: 'Enterprise', price: 37, description: 'Our Enterprise plan delivers a feature-rich experience for businesses with more advanced needs. It includes valuable features like on-demand call recording for training and compliance, detailed voice analytics to provide insights into your call patterns, and seamless integrations with popular CRM platforms like Salesforce to streamline your workflows.' },
              ]}
            },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', logoPath: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22108%22%20height%3D%2232%22%20viewBox%3D%220%200%20108%2032%22%3E%3Ctext%20x%3D%220%22%20y%3D%2226%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2232%22%20font-weight%3D%22bold%22%20fill%3D%22%23E12D53%22%3E8x8%3C%2Ftext%3E%3C%2Fsvg%3E',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-8x8-x2', name: 'X2', price: 24, description: 'The 8x8 X2 plan is an all-in-one voice, video, and chat solution for small businesses. It provides a unified platform for all your communications, including unlimited calling in up to 14 countries. This makes it an incredibly cost-effective solution for businesses that frequently communicate with international customers or partners.' },
                { id: 'voip-8x8-x4', name: 'X4', price: 44, description: 'The X4 plan is designed for larger teams and contact centers that need more advanced features. It includes supervisor analytics dashboards, call monitoring capabilities (like listen, whisper, and barge) for quality assurance and agent training, and extends the unlimited calling to 48 countries, providing even greater global reach for your business.' },
              ]}
            },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', logoPath: 'companies/dialpad/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-dialpad-standard', name: 'Standard', price: 15, description: 'Dialpad\'s Standard plan provides a modern, AI-powered business phone system. A key feature is Dialpad Ai, which provides real-time transcriptions of all your calls. This plan includes unlimited calling and SMS within the US and Canada and is an excellent starting point for businesses looking to leverage AI in their communications.' },
                { id: 'voip-dialpad-pro', name: 'Pro', price: 25, description: 'The Pro plan is designed for businesses with more complex needs. It includes all the features of the Standard plan and adds CRM integrations (like Salesforce and Zendesk), the ability to manage multiple office locations from a single account, and international calling options. This plan requires a minimum of 3 users.' },
                { id: 'voip-dialpad-enterprise', name: 'Enterprise', price: 35, description: 'The Enterprise plan is for large organizations that require advanced security and control. It includes Single Sign-On (SSO) integration for secure access, advanced analytics for deep insights into communication patterns, and a guaranteed uptime SLA for mission-critical reliability. This plan requires a minimum of 100 users.' },
              ]}
            },
            { id: 'voip-goto', name: 'GoTo Connect', url: 'https://www.goto.com/', logoPath: 'companies/goto/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-goto-basic', name: 'Basic', price: 24, description: 'GoTo Connect\'s Basic plan offers a simple yet powerful cloud phone system with all the essential features for small businesses. It includes smart call routing to ensure calls get to the right person, call forwarding, and team messaging. It\'s an easy and affordable way to modernize your business phone system.' },
                { id: 'voip-goto-standard', name: 'Standard', price: 29, description: 'This is GoTo Connect\'s most popular plan, and it provides a complete unified communications solution. It includes all the features of the Basic plan and adds high-definition video meetings, on-demand call recording, and more advanced call routing options. It\'s a comprehensive solution for businesses of all sizes.' },
                { id: 'voip-goto-premium', name: 'Premium', price: 39, description: 'The Premium plan is designed for sales and support teams that need more advanced capabilities. It adds contact center features like call queues and supervisor dashboards, as well as advanced analytics to provide insights into agent performance and call volumes. It helps you to deliver a more professional and efficient customer experience.' },
              ]}
            },
            { id: 'voip-vonage', name: 'Vonage', url: 'https://www.vonage.com/', logoPath: 'companies/vonage/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-vonage-mobile', name: 'Mobile', price: 20, description: 'The Vonage Mobile plan is a mobile-first communication solution that is perfect for teams that are always on the go. It includes unlimited calling and SMS, as well as a powerful desktop and mobile app that turns any device into a business phone. This plan is ideal for businesses with a remote or mobile workforce.' },
                { id: 'voip-vonage-premium', name: 'Premium', price: 30, description: 'The Premium plan is the most popular choice, and it includes all the features of the Mobile plan plus multi-level auto-attendant for professional call routing, video conferencing for up to 100 participants, and integrations with popular CRM platforms. It provides a complete unified communications solution.' },
                { id: 'voip-vonage-advanced', name: 'Advanced', price: 40, description: 'The Advanced plan is designed for larger teams and includes more advanced features. This includes call groups (or hunt groups) for departmental call routing, on-demand call recording for training and compliance, and other advanced features for businesses with more complex communication needs. This plan requires a minimum of 5 users.' },
              ]}
            },
            { id: 'voip-webex', name: 'Webex Calling', url: 'https://www.webex.com/', logoPath: 'companies/webex/logo.png',
              pricing: { model: 'per-user', tiers: [
                { id: 'voip-webex-call', name: 'Call Plan', price: 17, description: 'The Webex Call plan provides a cloud-based phone system with enterprise-grade calling features from Cisco. It delivers a reliable and secure calling experience with features like extension dialing, call forwarding, and voicemail. This plan is ideal for businesses that need a robust, standalone cloud phone system.' },
                { id: 'voip-webex-suite', name: 'Meet + Call Plan', price: 25, description: 'The Webex Suite provides a complete collaboration solution by bundling Webex Calling with the world-class Webex Meetings platform. This single, unified plan gives your team everything they need for calling, meeting, and messaging. It simplifies procurement and provides a seamless user experience across all of your collaboration tools.' },
              ]}
            },
        ]
    },
    {
        categoryName: "AI & Machine Learning Services",
        categoryIcon: "Bot",
        providers: [
            {
                id: 'ai-datarobot',
                name: 'DataRobot',
                url: 'https://www.datarobot.com/',
                logoPath: 'companies/datarobot/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'ai-datarobot-quote', name: 'Enterprise AI Platform', description: 'DataRobot is an end-to-end enterprise AI platform that automates the entire machine learning lifecycle. It enables users of all skill levels to build and deploy highly accurate predictive models in a fraction of the time of traditional methods. It handles everything from data preparation and feature engineering to model training, validation, and deployment.\n\nContact us for a quote based on your specific use case and data volume.' }] }
            },
            {
                id: 'ai-h2o',
                name: 'H2O.ai',
                url: 'https://h2o.ai/',
                logoPath: 'companies/h2o-ai/logo.png',
                pricing: { model: 'quote-based', tiers: [{ id: 'ai-h2o-quote', name: 'H2O AI Cloud', description: 'H2O.ai offers an advanced AI platform designed to help organizations build and operate their own AI models. Their open-source tools are widely used by data scientists globally. The H2O AI Cloud provides a comprehensive solution for making, operating, and innovating with AI, enabling businesses to tackle complex challenges.\n\nContact us for information on their enterprise offerings.' }] }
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

const getCategoryHint = (category: string) => {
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
                        imageUrl: `https://picsum.photos/seed/${serviceId}/600/400`,
                        imageHint: getCategoryHint(category.categoryName),
                        demoUrl: tier.demoUrl,
                        trialUrl: tier.trialUrl,
                        priceModel: provider.pricing.model,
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
                    imageUrl: `https://picsum.photos/seed/${serviceId}/600/400`,
                    imageHint: getCategoryHint(category.categoryName),
                    demoUrl: tier.demoUrl,
                    trialUrl: tier.trialUrl,
                    priceModel: provider.pricing.model,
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
            imageUrl: `https://picsum.photos/seed/${provider.id}/600/400`,
            imageHint: getCategoryHint(category.categoryName),
            priceModel: provider.pricing.model,
        };
    };
    
    return category.providers.flatMap(processProvider);

}).sort((a, b) => a.title.localeCompare(b.title));
