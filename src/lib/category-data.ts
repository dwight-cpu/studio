
export const categoryDetails: Record<string, { keywords: string[]; expertise: string[]; features: string[]; benefits: string }> = {
    "SD-WAN": {
        keywords: ["Network Optimization", "MPLS Replacement", "Cloud Access", "Application Performance", "SASE"],
        expertise: ["Network Architecture", "Security Policy", "Vendor Evaluation", "Circuit Provisioning", "Performance Monitoring"],
        features: ["Dynamic Path Selection", "Zero-Touch Provisioning", "Integrated NGFW", "Application-Aware Routing", "Cloud Gateway Integration"],
        benefits: "Dramatically improve application performance and reduce WAN costs by up to 40% while simplifying branch connectivity."
    },
    "Data Center Services": {
        keywords: ["Colocation", "Hybrid Cloud", "Disaster Recovery", "Interconnection", "Managed Hosting"],
        expertise: ["Data Center Migration", "Capacity Planning", "Network Security", "Compliance Auditing", "Cloud Connectivity"],
        features: ["Carrier-Neutral Interconnection", "N+1 Power Redundancy", "Remote Hands Support", "Direct Cloud On-ramps", "Biometric Physical Security"],
        benefits: "Secure your mission-critical infrastructure in world-class facilities with guaranteed 99.999% uptime and global scale."
    },
    "Cloud Hosting Services (IaaS & PaaS)": {
        keywords: ["AWS", "Azure", "GCP", "Kubernetes", "Serverless", "VM Migration"],
        expertise: ["Cloud Architecture", "DevOps", "Cost Optimization", "Security & Compliance", "Cloud Native Development"],
        features: ["Auto-scaling Compute", "Serverless Functions", "Managed Databases", "Global CDN Distribution", "Private Virtual Networks"],
        benefits: "Accelerate innovation and reduce time-to-market with infinitely scalable infrastructure and high-performance developer tools."
    },
    "Internet Access": {
        keywords: ["Fiber Internet", "SLA", "BGP", "Low Latency", "High Bandwidth"],
        expertise: ["Network Provisioning", "BGP Configuration", "DDoS Mitigation", "Peering Strategy", "Network Monitoring"],
        features: ["Symmetrical Bandwidth", "Guaranteed 99.99% SLA", "Dedicated Fiber Optic", "24/7 Proactive Monitoring", "Managed Router Options"],
        benefits: "Ensure mission-critical business continuity with dedicated, high-speed fiber connectivity backed by enterprise-grade SLAs."
    },
    "Internet Aggregators": {
        keywords: ["Multi-Carrier", "Circuit Monitoring", "Unified Billing", "Network Procurement", "Project Management"],
        expertise: ["Carrier Sourcing", "Circuit Provisioning", "SLA Management", "Cost Optimization", "Network Aggregation"],
        features: ["Global Carrier Sourcing", "Consolidated Portal Management", "Unified Billing & Invoicing", "Service Level Monitoring", "Multi-Circuit Resilience"],
        benefits: "Simplify global network management and reduce administrative overhead with a single partner for all carrier relationships."
    },
    "Broadband & Fixed Wireless Access": {
        keywords: ["5G Business Internet", "LTE Failover", "Branch Connectivity", "Cable Internet", "Rural Broadband"],
        expertise: ["Wireless Site Survey", "Signal Optimization", "SD-WAN Integration", "Device Management", "Cost Management"],
        features: ["High-Speed 5G/LTE Connectivity", "Instant Deployment", "Diverse Path Redundancy", "Carrier-Grade FWA", "Managed Wireless Gateways"],
        benefits: "Get branch offices and remote sites online in hours, not weeks, with flexible and resilient high-speed wireless connectivity."
    },
    "VoIP Solutions": {
        keywords: ["UCaaS", "Microsoft Teams Calling", "Cloud PBX", "SIP Trunking", "Business Phones"],
        expertise: ["System Integration", "Number Porting", "Call Flow Design", "Device Provisioning", "Quality of Service (QoS)"],
        features: ["Cloud-Based PBX", "HD Video Conferencing", "Team Messaging Integration", "Mobile Softphone Apps", "Auto-Attendant & IVR"],
        benefits: "Unify your business communications and empower your remote workforce with a feature-rich, global cloud phone system."
    },
    "Contact Center": {
        keywords: ["CCaaS", "Omnichannel", "IVR", "Workforce Optimization", "AI Chatbots"],
        expertise: ["CRM Integration", "IVR Scripting", "Agent Training", "Reporting & Analytics", "Compliance (PCI/HIPAA)"],
        features: ["Omnichannel Routing", "Real-time Agent Analytics", "Workforce Management", "CRM Integration", "Supervisor Monitoring"],
        benefits: "Deliver exceptional customer experiences and improve agent productivity with a unified, cloud-native contact center."
    },
    "Contact Center AI": {
        keywords: ["Conversational AI", "AI Chatbots", "Voice AI", "Agent Assist", "Sentiment Analysis", "Real-time Transcription"],
        expertise: ["Natural Language Processing (NLP)", "Bot Development", "CRM Integration", "Contact Center Analytics", "Speech Recognition", "Workflow Automation"],
        features: ["Generative AI Chatbots", "Real-time Agent Coaching", "Automated Post-Call Summaries", "Sentiment Analysis Engine", "Voice Biometric Authentication"],
        benefits: "Automate routine inquiries and empower agents with AI-driven insights to resolve complex issues faster and more effectively."
    },
    "Cloud Security Services (SSE)": {
        keywords: ["SASE", "Zero Trust (ZTNA)", "CASB", "SWG", "Firewall as a Service"],
        expertise: ["Security Architecture", "Policy Enforcement", "Data Loss Prevention (DLP)", "Threat Intelligence", "Identity and Access Management"],
        features: ["Secure Web Gateway", "Cloud Access Security Broker", "Zero Trust Network Access", "DLP Engine", "Cloud-Native Firewall"],
        benefits: "Secure your distributed workforce and applications with a unified, cloud-delivered security architecture."
    },
    "Managed Detection and Response (MDR)": {
        keywords: ["24/7 SOC", "Threat Hunting", "Incident Response", "Endpoint Detection (EDR)", "SIEM"],
        expertise: ["Threat Analysis", "Forensics", "Playbook Development", "Compliance Reporting", "Security Tool Integration"],
        features: ["24/7 Managed SOC", "Human-Led Threat Hunting", "Automated Incident Containment", "Endpoint Security Monitoring", "Regular Vulnerability Scanning"],
        benefits: "Offload the complexity of security operations to experts who monitor, detect, and respond to threats on your behalf."
    },
    "Extended Detection and Response (XDR)": {
        keywords: ["Endpoint Security", "Network Security", "Cloud Security", "Threat Correlation", "Automated Response"],
        expertise: ["Security Operations", "Threat Modeling", "Data Analysis", "API Integration", "Security Automation"],
        features: ["Multi-Vector Data Correlation", "Automated Threat Response", "Unified Security Dashboard", "Cloud & Network Integration", "Advanced SIEM Capabilities"],
        benefits: "Gain a holistic view of your security posture by correlating data across endpoints, network, and cloud workloads."
    },
    "Security Professional Services": {
        keywords: ["Penetration Testing", "Compliance Audits", "Security Architecture", "Incident Response Planning", "vCISO"],
        expertise: ["Ethical Hacking", "PCI/HIPAA/SOC2", "Cloud Security Design", "Forensic Investigation", "Security Strategy"],
        features: ["Vulnerability Assessment", "Compliance Gap Analysis", "IR Retainer Services", "Strategic vCISO Advisory", "Security Awareness Training"],
        benefits: "Strengthen your defenses and ensure regulatory compliance with expert-led security assessments and strategic consulting."
    },
    "Cloud Solutions": {
        keywords: ["Cloud Migration", "SaaS Integration", "Cloud Backup", "Disaster Recovery", "DevOps"],
        expertise: ["Solution Architecture", "Application Modernization", "Data Migration", "Security & Compliance", "Cost Optimization"],
        features: ["Hybrid Cloud Integration", "Application Modernization", "Managed Backup Services", "Disaster Recovery as a Service", "Cloud Cost Governance"],
        benefits: "Maximize the ROI of your cloud investments with expert design, migration, and ongoing optimization services."
    },
    "Data Analytics": {
        keywords: ["Business Intelligence", "Data Warehousing", "Machine Learning", "Big Data", "Data Visualization"],
        expertise: ["Data Engineering", "Data Science", "BI Tooling (Tableau, PowerBI)", "ETL Development", "Predictive Modeling"],
        features: ["Custom Dashboard Design", "Data Lake Architecture", "Predictive Analytics Models", "Automated ETL Pipelines", "Big Data Processing"],
        benefits: "Turn your data into a strategic asset with advanced analytics and visualization tools that drive informed decision-making."
    },
    "IT Support": {
        keywords: ["Managed IT", "Helpdesk", "On-site Support", "Device Management", "Network Monitoring"],
        expertise: ["Helpdesk Management", "Windows/Mac Support", "Mobile Device Management (MDM)", "Network Troubleshooting", "Vendor Management"],
        features: ["24/7 Remote Helpdesk", "On-Site Technical Support", "Proactive System Patching", "IT Asset Management", "Network Health Monitoring"],
        benefits: "Eliminate technical friction and maintain peak operational efficiency with professional, reliable IT support services."
    },
    "Mobile Development": {
        keywords: ["iOS", "Android", "React Native", "Flutter", "Cross-Platform"],
        expertise: ["Native App Development", "UI/UX Design", "API Integration", "App Store Submission", "Mobile Security"],
        features: ["Custom Native App Dev", "Cross-Platform Frameworks", "UI/UX Prototyping", "Back-end API Integration", "Post-Launch Maintenance"],
        benefits: "Reach your customers wherever they are with high-performance, engaging mobile applications designed for your business."
    },
    "Mobile Device": {
        keywords: ["Smartphones", "Tablets", "5G Devices", "Device as a Service", "Mobile Security"],
        expertise: ["Device Procurement", "Mobile Device Management (MDM)", "Carrier Plan Negotiation", "Lifecycle Management", "Security Policy"],
        features: ["Bulk Hardware Sourcing", "Device as a Service (DaaS)", "Pre-Configured Rollouts", "Repair & Replacement SLAs", "Leasing & Finance Options"],
        benefits: "Equip your workforce with the latest enterprise-grade mobile hardware while reducing capital expenditure and management effort."
    },
    "CPE": {
        keywords: ["Routers", "Switches", "Firewalls", "Access Points", "Hardware Procurement"],
        expertise: ["Network Design", "Hardware Configuration", "Firmware Management", "Vendor Management", "Leasing vs. Buying Analysis"],
        features: ["Edge Router Solutions", "L3/L2 PoE Switching", "Enterprise Access Points", "Rack-Mount Infrastructure", "Hardware Maintenance Support"],
        benefits: "Deploy high-performance networking hardware engineered for enterprise reliability and seamless vendor integration."
    },
    "Mobile Device Management": {
        keywords: ["MDM", "EMM", "UEM", "Device Provisioning", "Security Policy", "Application Management"],
        expertise: ["Policy Configuration", "Compliance Reporting", "Device Enrollment", "Security Auditing", "Integration Services"],
        features: ["Over-the-Air Provisioning", "Remote Wipe & Lock", "App Catalog Management", "Policy Compliance Enforcement", "Inventory Tracking"],
        benefits: "Secure and manage your entire mobile fleet from a central console, ensuring data integrity and policy compliance."
    },
    "Mobile Services": {
        keywords: ["5G", "4G LTE", "Business Plans", "IoT Connectivity", "Wireless"],
        expertise: ["Carrier Negotiation", "Plan Optimization", "Device Management", "Network Coverage Analysis", "Billing Management"],
        features: ["Unlimited Data Plans", "Shared Data Pools", "Global Roaming Options", "Mobile Expense Management", "Priority Network Access"],
        benefits: "Optimize your corporate wireless spend and ensure your workforce stays connected with reliable global mobile services."
    },
    "Neo Cloud Providers": {
        keywords: ["IaaS", "PaaS", "Simple Cloud", "Developer Cloud", "Object Storage"],
        expertise: ["Cloud Architecture", "Cost Optimization", "API Integration", "Kubernetes", "Storage Solutions"],
        features: ["Simplified Virtual Machines", "Developer-Friendly APIs", "Object Storage (S3 Compatible)", "Managed Kubernetes", "Predictable Monthly Pricing"],
        benefits: "Reduce cloud complexity and costs with high-performance infrastructure designed for modern developers and agile teams."
    },
    "IT Outsourcing": {
        keywords: ["Managed Services", "Global Delivery", "Application Management", "Infrastructure Support", "Business Process Outsourcing"],
        expertise: ["Vendor Management", "SLA Management", "Offshore/Onshore Models", "Digital Transformation", "Cost Reduction"],
        features: ["Strategic Team Augmentation", "Dedicated Offshore SOC", "Application Lifecycle Mgmt", "Infrastructure Managed Services", "Governance & Compliance Ops"],
        benefits: "Scale your technical capabilities and focus on core business objectives by leveraging global talent and managed services."
    },
    "Business Process Outsourcers": {
        keywords: ["Customer Support", "Technical Support", "Back Office", "Call Center", "Omnichannel Support"],
        expertise: ["Contact Center Operations", "Workforce Management", "Quality Assurance", "Customer Experience (CX)", "Technical Troubleshooting"],
        features: ["24/7 Global Support Ops", "Multilingual CX Delivery", "Back-Office Automation", "Technical Helpdesk BPO", "Sales & Lead Generation"],
        benefits: "Enhance customer satisfaction and optimize operational costs with professional, high-scale business process support."
    },
    "Payroll and HR Services": {
        keywords: ["Payroll Processing", "Benefits Administration", "HRIS", "Time & Attendance", "Talent Management"],
        expertise: ["Payroll Compliance", "HR Technology", "Benefits Brokering", "Implementation", "HCM Consulting"],
        features: ["Automated Tax Compliance", "Direct Deposit & Global Pay", "Benefits Admin Portal", "Onboarding Workflows", "Time & Attendance Tracking"],
        benefits: "Ensure 100% payroll accuracy and simplify human capital management with automated, compliant HR technology."
    },
    "Server Hardware": {
        keywords: ["Rack Server", "Blade Server", "Tower Server", "HCI", "Data Center Hardware"],
        expertise: ["Hardware Sizing", "Server Configuration", "Data Center Design", "Virtualization", "Lifecycle Management"],
        features: ["High-Density Rack Compute", "GPU-Optimized Servers", "Hyperconverged Infrastructure", "NVMe Storage Arrays", "Custom Server Configuration"],
        benefits: "Power your most demanding workloads with high-performance server hardware designed for the modern data center."
    },
    "Firewall": {
        keywords: ["Next-Gen Firewall", "UTM", "Network Security", "VPN", "Intrusion Prevention"],
        expertise: ["Firewall Policy", "Security Rule Auditing", "VPN Configuration", "Threat Management", "Network Segmentation"],
        features: ["Deep Packet Inspection", "Encrypted Traffic Analysis", "Integrated IPS/IDS", "Application Control", "Advanced Malware Protection"],
        benefits: "Protect your network perimeter from evolving cyber threats with industry-leading Next-Generation Firewall technology."
    },
    "CRM": {
        keywords: ["Sales Automation", "Customer Service", "Marketing Automation", "Lead Management", "Customer Data Platform"],
        expertise: ["Salesforce Admin", "HubSpot Integration", "Data Migration", "Custom Reporting", "Workflow Automation"],
        features: ["Lead & Opportunity Mgmt", "Sales Pipeline Automation", "Customer Service Ticketing", "Marketing Campaign Tools", "Robust Data Analytics"],
        benefits: "Drive revenue growth and build lasting customer relationships with a unified, data-driven CRM platform."
    },
    "ERP": {
        keywords: ["Financial Management", "Supply Chain", "Manufacturing", "HR Management", "Inventory Control"],
        expertise: ["NetSuite Implementation", "SAP Consulting", "Process Re-engineering", "Custom Module Development", "Data Integration"],
        features: ["Consolidated Financials", "Supply Chain Visibility", "Inventory & Warehouse Mgmt", "Automated Procurement", "Real-time Operations Dash"],
        benefits: "Unify your entire business operations from finance to supply chain with a single, integrated source of truth."
    },
    "Accounting Firms": {
        keywords: ["Tax Compliance", "Financial Audit", "Risk Assessment", "Advisory", "Internal Controls", "Bookkeeping"],
        expertise: ["CPA Services", "SOX Compliance", "Forensic Accounting", "Tax Strategy", "IT Audit"],
        features: ["Certified Audit & Assurance", "Global Tax Advisory", "Enterprise Risk Consulting", "M&A Financial Support", "Regulatory Compliance Sync"],
        benefits: "Maintain impeccable financial integrity and navigate complex regulatory environments with world-class accounting partners."
    },
    "Telecom Expense Management": {
        keywords: ["Cost Optimization", "Invoice Management", "Inventory Management", "Mobile Expense", "Usage Analytics"],
        expertise: ["Carrier Negotiation", "Invoice Auditing", "MDM Integration", "Reporting", "Contract Management"],
        features: ["Automated Invoice Auditing", "Telecom Inventory Tracking", "Dispute & Recovery Services", "Usage Analytics Engine", "Sourcing & Contract Mgmt"],
        benefits: "Uncover hidden savings and gain total visibility into your global telecom and mobility expenditures."
    },
    "Audio Visual": {
        keywords: ["Video Conferencing", "Digital Signage", "Live Events", "Huddle Rooms", "AV Integration"],
        expertise: ["System Design", "AV Installation", "Control Systems (Crestron/AMX)", "Live Sound", "Video Streaming"],
        features: ["Microsoft Teams/Zoom Rooms", "4K Digital Signage Ops", "Smart Control Systems", "High-Fidelity Audio Ops", "Remote AV Management"],
        benefits: "Create collaborative, high-impact meeting environments with professional AV design and seamless technology integration."
    },
    "Managed PBX": {
        keywords: ["Hosted PBX", "Cloud PBX", "Virtual PBX", "Business Phones", "UCaaS"],
        expertise: ["Call Flow Design", "Device Provisioning", "Number Porting", "System Integration", "Network Assessment"],
        features: ["Virtualized Call Routing", "Managed SIP Trunking", "Unified Voice/Chat/Video", "Advanced IVR Queues", "Global Dialing Infrastructure"],
        benefits: "Modernize your voice infrastructure with a professionally managed cloud PBX that delivers superior reliability."
    },
    "POTS Solutions": {
        keywords: ["POTS Replacement", "Analog Line", "Copper Retirement", "LTE Failover", "5G Failover", "Alarm Lines", "Elevator Lines", "Fax Lines", "Point of Sale (POS)"],
        expertise: ["Wireless WAN", "LTE/5G Solutions", "Project Management", "FCC Compliance", "Multi-site Deployment"],
        features: ["LTE/5G Analog Conversion", "E911 Compliant Voice", "Battery-Backed Gateway", "Alarm & Fax Link Support", "Centralized Portal Mgmt"],
        benefits: "Future-proof your analog infrastructure and reduce costs by up to 60% with modern POTS replacement solutions."
    },
    "Chip Manufacturer": {
        keywords: ["CPU", "GPU", "SoC", "Semiconductor", "FPGA", "ASIC"],
        expertise: ["Chip Design", "Fabrication", "Silicon Engineering", "Embedded Systems", "System Architecture"],
        features: ["Advanced Node Lithography", "Hardware-Based Security", "High-Bandwidth Memory Ops", "Neural Processing Units", "Power-Optimized Silicon"],
        benefits: "Power your most compute-intensive AI and enterprise applications with world-class silicon engineered for performance."
    },
    "Managed Security Services": {
        keywords: ["MSSP", "SOC-as-a-Service", "Firewall Management", "Threat Monitoring", "Vulnerability Management", "Compliance Monitoring"],
        expertise: ["Security Operations", "SIEM Management", "Incident Response Coordination", "Firewall Policy Management", "Log Analysis"],
        features: ["Managed Firewall Ops", "Continuous Threat Monitoring", "Co-Managed SIEM Services", "Managed Endpoint Security", "Real-time Compliance Audit"],
        benefits: "Fortify your defenses with 24/7 security expertise and managed infrastructure designed to stop advanced threats."
    },
    "DevOps & DevSecOps": {
        keywords: ["CI/CD", "Infrastructure as Code (IaC)", "Kubernetes", "Containerization", "Automation", "Security Scanning"],
        expertise: ["Cloud Platform Engineering", "Pipeline Automation", "Observability & Monitoring", "SAST/DAST", "Policy as Code"],
        features: ["Automated CI/CD Pipelines", "IaC Design (Terraform/HCL)", "Container Security Scan", "Observability Dashboards", "Automated Release Ops"],
        benefits: "Accelerate software delivery and improve reliability with automated pipelines and integrated security scanning."
    },
    "Internet of Things (IoT) Solutions": {
        keywords: ["IoT Platform", "Device Management", "Edge Computing", "IoT Security", "Data Ingestion"],
        expertise: ["Hardware Integration", "Firmware Development", "Connectivity Protocols (MQTT, LoRaWAN)", "IoT Analytics", "Solution Architecture"],
        features: ["Scalable Device Mgmt", "Edge Data Processing", "End-to-End IoT Security", "Connectivity Mgmt Platform", "Asset Tracking Analytics"],
        benefits: "Connect, monitor, and manage thousands of devices globally with an integrated IoT architecture and real-time data ingestion."
    },
    "AI & Machine Learning Services": {
        keywords: ["Custom Model Development", "MLOps", "Natural Language Processing (NLP)", "Computer Vision", "Predictive Analytics"],
        expertise: ["Data Science", "Python/TensorFlow/PyTorch", "Model Training & Tuning", "Data Engineering", "AI Strategy"],
        features: ["Custom LLM Fine-Tuning", "Automated MLOps Pipeline", "Predictive Engine Dev", "Computer Vision Models", "Conversational AI Design"],
        benefits: "Unlock competitive advantages by deploying custom AI models engineered to solve your specific business challenges."
    },
    "Physical Security Integration": {
        keywords: ["IP Cameras", "Access Control Systems", "Video Management Systems (VMS)", "Building Security", "Intrusion Detection"],
        expertise: ["System Installation", "Network Configuration", "Security Assessment", "VMS Integration", "Maintenance & Support"],
        features: ["AI-Powered Video Search", "Cloud Access Control", "Integrated Building Security", "Remote Video Monitoring", "Biometric Identity Access"],
        benefits: "Protect your people and physical assets with an integrated, intelligent security system that provides total situational awareness."
    },
    "Desk Phones": {
        keywords: ["VoIP Phones", "IP Phones", "Business Phones", "SIP Phones", "Desktop Phones"],
        expertise: ["Device Provisioning", "Network Configuration", "UCaaS Integration", "Handset Deployment", "Troubleshooting"],
        features: ["HD Audio Handsets", "Touchscreen Display Ops", "Integrated Bluetooth/Wi-Fi", "One-Touch Meeting Join", "Custom Branding Options"],
        benefits: "Enhance executive and office productivity with high-performance desktop hardware designed for seamless voice integration."
    },
    "Structured Cabling": {
        keywords: ["Fiber Optic", "Conduit", "Low Voltage", "Rack Management", "Patch Panels", "Site Survey"],
        expertise: ["Data Center Infrastructure", "Network Design", "Project Management", "Inside Plant (ISP)", "Outside Plant (OSP)"],
        features: ["High-Density Fiber Ops", "Cat6A/Cat7 Certification", "Professional Rack Cleanup", "Site Survey & Design", "Horizontal/Vertical Cabling"],
        benefits: "Build a rock-solid foundation for your network with professional cabling and rack management that meets strict industry standards."
    },
    "Data Certifications & Attestations": {
        keywords: ["ISO 27001", "SOC 2 Type II", "PCI DSS", "HIPAA", "NIST", "Compliance Audit"],
        expertise: ["Compliance Readiness", "Risk Assessment", "IT Attestation", "Gap Analysis", "Internal Audit"],
        features: ["Compliance Automation", "Continuous Audit Monitor", "Security Policy Templates", "Vendor Risk Assessments", "Evidence Collection Vault"],
        benefits: "Achieve and maintain your critical security certifications faster and with less manual effort using automated compliance tools."
    },
    "Compliance & Certification Services": {
        keywords: ["ISO 27001", "SOC 1", "SOC 2", "SSAE 16", "SSAE 18", "Attestation", "Regulatory Audit", "Cyber Governance"],
        expertise: ["Audit Readiness", "Framework Implementation", "Control Testing", "Policy Governance", "Risk Mitigation", "Technical Attestation"],
        features: ["Automated Evidence Collection", "Audit-Ready Dashboards", "Gap Remediation Workflow", "Policy Management Engine", "Multi-Framework Mapping", "Vetting & Attestation Support"],
        benefits: "Fast-track your path to ISO 27001 and SOC 2 Type II with expert-led guidance and automated compliance management platforms."
    },
    "Computers": {
        keywords: ["Laptop Procurement", "Enterprise Workstations", "Monitor Setup", "DaaS", "Lifecycle Management"],
        expertise: ["Hardware Sizing", "Inventory Logistics", "OS Imaging", "Leasing & Financing", "Mobile Workforce Enablement"],
        features: ["Bulk Hardware Sourcing", "Pre-Configured OS Imaging", "Asset Tagging & Tracking", "Global Logistics Support", "Warranty & Repair SLAs"],
        benefits: "Equip your workforce with top-tier enterprise hardware while simplifying procurement and lifecycle management."
    },
    "Accounts Payable": {
        keywords: ["Invoice Automation", "B2B Payments", "Vendor Management", "AP Automation", "ERP Sync"],
        expertise: ["Financial Workflows", "Audit Compliance", "Cash Flow Optimization", "Software Integration", "Tax Reporting"],
        features: ["Automated Invoice Capture", "Global Payment Rails", "Vendor Self-Service Portal", "Real-time ERP Sync", "Fraud Detection Engine"],
        benefits: "Streamline your financial operations and reduce manual overhead with automated, compliant AP workflows."
    },
    "Cloud Storage": {
        keywords: ["Object Storage", "Block Storage", "Cloud Backup", "S3 Compatible", "Data Sovereignty"],
        expertise: ["Storage Architecture", "Backup Strategy", "Disaster Recovery", "Cost Tiering", "Compliance Auditing"],
        features: ["Scalable S3-Compatible Ops", "Immutable Backup Copies", "Multi-Region Redundancy", "Hot/Cold Data Tiering", "Enterprise Encryption"],
        benefits: "Protect your data with infinitely scalable, highly durable cloud storage designed for performance and compliance."
    },
    "UCaaS": {
        keywords: ["Omnichannel", "Video Conferencing", "Cloud PBX", "Team Messaging", "API Integration"],
        expertise: ["Global Voice Deployment", "Networking QoS", "Integration Strategy", "SLA Management", "Hybrid Work Enablement"],
        features: ["Unified Communications App", "High-Definition Video", "Global PSTN Connectivity", "CRM/Teams Integration", "Advanced Analytics Hub"],
        benefits: "Unify your business communication into a single, high-reliability platform that empowers collaboration anywhere."
    }
};
