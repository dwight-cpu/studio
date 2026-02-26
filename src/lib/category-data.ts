export const categoryDetails: Record<string, { keywords: string[]; expertise: string[] }> = {
    "SD-WAN": {
        keywords: ["Network Optimization", "MPLS Replacement", "Cloud Access", "Application Performance", "SASE"],
        expertise: ["Network Architecture", "Security Policy", "Vendor Evaluation", "Circuit Provisioning", "Performance Monitoring"]
    },
    "Data Center Services": {
        keywords: ["Colocation", "Hybrid Cloud", "Disaster Recovery", "Interconnection", "Managed Hosting"],
        expertise: ["Data Center Migration", "Capacity Planning", "Network Security", "Compliance Auditing", "Cloud Connectivity"]
    },
    "Cloud Hosting Services (IaaS & PaaS)": {
        keywords: ["AWS", "Azure", "GCP", "Kubernetes", "Serverless", "VM Migration"],
        expertise: ["Cloud Architecture", "DevOps", "Cost Optimization", "Security & Compliance", "Cloud Native Development"]
    },
    "Internet Access": {
        keywords: ["Fiber Internet", "SLA", "BGP", "Low Latency", "High Bandwidth"],
        expertise: ["Network Provisioning", "BGP Configuration", "DDoS Mitigation", "Peering Strategy", "Network Monitoring"]
    },
    "Internet Aggregators": {
        keywords: ["Multi-Carrier", "Circuit Monitoring", "Unified Billing", "Network Procurement", "Project Management"],
        expertise: ["Carrier Sourcing", "Circuit Provisioning", "SLA Management", "Cost Optimization", "Network Aggregation"]
    },
    "Broadband & Fixed Wireless Access": {
        keywords: ["5G Business Internet", "LTE Failover", "Branch Connectivity", "Cable Internet", "Rural Broadband"],
        expertise: ["Wireless Site Survey", "Signal Optimization", "SD-WAN Integration", "Device Management", "Cost Management"]
    },
    "VoIP Solutions": {
        keywords: ["UCaaS", "Microsoft Teams Calling", "Cloud PBX", "SIP Trunking", "Business Phones"],
        expertise: ["System Integration", "Number Porting", "Call Flow Design", "Device Provisioning", "Quality of Service (QoS)"]
    },
    "Contact Center": {
        keywords: ["CCaaS", "Omnichannel", "IVR", "Workforce Optimization", "AI Chatbots"],
        expertise: ["CRM Integration", "IVR Scripting", "Agent Training", "Reporting & Analytics", "Compliance (PCI/HIPAA)"]
    },
    "Contact Center AI": {
        keywords: ["Conversational AI", "AI Chatbots", "Voice AI", "Agent Assist", "Sentiment Analysis", "Real-time Transcription"],
        expertise: ["Natural Language Processing (NLP)", "Bot Development", "CRM Integration", "Contact Center Analytics", "Speech Recognition", "Workflow Automation"]
    },
    "Cloud Security Services (SSE)": {
        keywords: ["SASE", "Zero Trust (ZTNA)", "CASB", "SWG", "Firewall as a Service"],
        expertise: ["Security Architecture", "Policy Enforcement", "Data Loss Prevention (DLP)", "Threat Intelligence", "Identity and Access Management"]
    },
    "Managed Detection and Response (MDR)": {
        keywords: ["24/7 SOC", "Threat Hunting", "Incident Response", "Endpoint Detection (EDR)", "SIEM"],
        expertise: ["Threat Analysis", "Forensics", "Playbook Development", "Compliance Reporting", "Security Tool Integration"]
    },
    "Extended Detection and Response (XDR)": {
        keywords: ["Endpoint Security", "Network Security", "Cloud Security", "Threat Correlation", "Automated Response"],
        expertise: ["Security Operations", "Threat Modeling", "Data Analysis", "API Integration", "Security Automation"]
    },
    "Security Professional Services": {
        keywords: ["Penetration Testing", "Compliance Audits", "Security Architecture", "Incident Response Planning", "vCISO"],
        expertise: ["Ethical Hacking", "PCI/HIPAA/SOC2", "Cloud Security Design", "Forensic Investigation", "Security Strategy"]
    },
    "Cloud Solutions": {
        keywords: ["Cloud Migration", "SaaS Integration", "Cloud Backup", "Disaster Recovery", "DevOps"],
        expertise: ["Solution Architecture", "Application Modernization", "Data Migration", "Security & Compliance", "Cost Optimization"]
    },
    "Data Analytics": {
        keywords: ["Business Intelligence", "Data Warehousing", "Machine Learning", "Big Data", "Data Visualization"],
        expertise: ["Data Engineering", "Data Science", "BI Tooling (Tableau, PowerBI)", "ETL Development", "Predictive Modeling"]
    },
    "IT Support": {
        keywords: ["Managed IT", "Helpdesk", "On-site Support", "Device Management", "Network Monitoring"],
        expertise: ["Helpdesk Management", "Windows/Mac Support", "Mobile Device Management (MDM)", "Network Troubleshooting", "Vendor Management"]
    },
    "Mobile Development": {
        keywords: ["iOS", "Android", "React Native", "Flutter", "Cross-Platform"],
        expertise: ["Native App Development", "UI/UX Design", "API Integration", "App Store Submission", "Mobile Security"]
    },
    "Mobile Device": {
        keywords: ["Smartphones", "Tablets", "5G Devices", "Device as a Service", "Mobile Security"],
        expertise: ["Device Procurement", "Mobile Device Management (MDM)", "Carrier Plan Negotiation", "Lifecycle Management", "Security Policy"]
    },
    "CPE": {
        keywords: ["Routers", "Switches", "Firewalls", "Access Points", "Hardware Procurement"],
        expertise: ["Network Design", "Hardware Configuration", "Firmware Management", "Vendor Management", "Leasing vs. Buying Analysis"]
    },
    "Mobile Device Management": {
        keywords: ["MDM", "EMM", "UEM", "Device Provisioning", "Security Policy", "Application Management"],
        expertise: ["Policy Configuration", "Compliance Reporting", "Device Enrollment", "Security Auditing", "Integration Services"]
    },
    "Mobile Services": {
        keywords: ["5G", "4G LTE", "Business Plans", "IoT Connectivity", "Wireless"],
        expertise: ["Carrier Negotiation", "Plan Optimization", "Device Management", "Network Coverage Analysis", "Billing Management"]
    },
    "Neo Cloud Providers": {
        keywords: ["IaaS", "PaaS", "Simple Cloud", "Developer Cloud", "Object Storage"],
        expertise: ["Cloud Architecture", "Cost Optimization", "API Integration", "Kubernetes", "Storage Solutions"]
    },
    "IT Outsourcing": {
        keywords: ["Managed Services", "Global Delivery", "Application Management", "Infrastructure Support", "Business Process Outsourcing"],
        expertise: ["Vendor Management", "SLA Management", "Offshore/Onshore Models", "Digital Transformation", "Cost Reduction"]
    },
    "Business Process Outsourcers": {
        keywords: ["Customer Support", "Technical Support", "Back Office", "Call Center", "Omnichannel Support"],
        expertise: ["Contact Center Operations", "Workforce Management", "Quality Assurance", "Customer Experience (CX)", "Technical Troubleshooting"]
    },
    "Payroll and HR Services": {
        keywords: ["Payroll Processing", "Benefits Administration", "HRIS", "Time & Attendance", "Talent Management"],
        expertise: ["Payroll Compliance", "HR Technology", "Benefits Brokering", "Implementation", "HCM Consulting"]
    },
    "Server Hardware": {
        keywords: ["Rack Server", "Blade Server", "Tower Server", "HCI", "Data Center Hardware"],
        expertise: ["Hardware Sizing", "Server Configuration", "Data Center Design", "Virtualization", "Lifecycle Management"]
    },
    "Firewall": {
        keywords: ["Next-Gen Firewall", "UTM", "Network Security", "VPN", "Intrusion Prevention"],
        expertise: ["Firewall Policy", "Security Rule Auditing", "VPN Configuration", "Threat Management", "Network Segmentation"]
    },
    "CRM": {
        keywords: ["Sales Automation", "Customer Service", "Marketing Automation", "Lead Management", "Customer Data Platform"],
        expertise: ["Salesforce Admin", "HubSpot Integration", "Data Migration", "Custom Reporting", "Workflow Automation"]
    },
    "ERP": {
        keywords: ["Financial Management", "Supply Chain", "Manufacturing", "HR Management", "Inventory Control"],
        expertise: ["NetSuite Implementation", "SAP Consulting", "Process Re-engineering", "Custom Module Development", "Data Integration"]
    },
    "Accounting Firms": {
        keywords: ["Tax Compliance", "Financial Audit", "Risk Assessment", "Advisory", "Internal Controls", "Bookkeeping"],
        expertise: ["CPA Services", "SOX Compliance", "Forensic Accounting", "Tax Strategy", "IT Audit"]
    },
    "Telecom Expense Management": {
        keywords: ["Cost Optimization", "Invoice Management", "Inventory Management", "Mobile Expense", "Usage Analytics"],
        expertise: ["Carrier Negotiation", "Invoice Auditing", "MDM Integration", "Reporting", "Contract Management"]
    },
    "Audio Visual": {
        keywords: ["Video Conferencing", "Digital Signage", "Live Events", "Huddle Rooms", "AV Integration"],
        expertise: ["System Design", "AV Installation", "Control Systems (Crestron/AMX)", "Live Sound", "Video Streaming"]
    },
    "Managed PBX": {
        keywords: ["Hosted PBX", "Cloud PBX", "Virtual PBX", "Business Phones", "UCaaS"],
        expertise: ["Call Flow Design", "Device Provisioning", "Number Porting", "System Integration", "Network Assessment"]
    },
    "POTS Solutions": {
        keywords: ["POTS Replacement", "Analog Line", "Copper Retirement", "LTE Failover", "5G Failover", "Alarm Lines", "Elevator Lines", "Fax Lines", "Point of Sale (POS)"],
        expertise: ["Wireless WAN", "LTE/5G Solutions", "Project Management", "FCC Compliance", "Multi-site Deployment"]
    },
    "Chip Manufacturer": {
        keywords: ["CPU", "GPU", "SoC", "Semiconductor", "FPGA", "ASIC"],
        expertise: ["Chip Design", "Fabrication", "Silicon Engineering", "Embedded Systems", "System Architecture"]
    },
    "Managed Security Services": {
        keywords: ["MSSP", "SOC-as-a-Service", "Firewall Management", "Threat Monitoring", "Vulnerability Management", "Compliance Monitoring"],
        expertise: ["Security Operations", "SIEM Management", "Incident Response Coordination", "Firewall Policy Management", "Log Analysis"]
    },
    "DevOps & DevSecOps": {
        keywords: ["CI/CD", "Infrastructure as Code (IaC)", "Kubernetes", "Containerization", "Automation", "Security Scanning"],
        expertise: ["Cloud Platform Engineering", "Pipeline Automation", "Observability & Monitoring", "SAST/DAST", "Policy as Code"]
    },
    "Internet of Things (IoT) Solutions": {
        keywords: ["IoT Platform", "Device Management", "Edge Computing", "IoT Security", "Data Ingestion"],
        expertise: ["Hardware Integration", "Firmware Development", "Connectivity Protocols (MQTT, LoRaWAN)", "IoT Analytics", "Solution Architecture"]
    },
    "AI & Machine Learning Services": {
        keywords: ["Custom Model Development", "MLOps", "Natural Language Processing (NLP)", "Computer Vision", "Predictive Analytics"],
        expertise: ["Data Science", "Python/TensorFlow/PyTorch", "Model Training & Tuning", "Data Engineering", "AI Strategy"]
    },
    "Physical Security Integration": {
        keywords: ["IP Cameras", "Access Control Systems", "Video Management Systems (VMS)", "Building Security", "Intrusion Detection"],
        expertise: ["System Installation", "Network Configuration", "Security Assessment", "VMS Integration", "Maintenance & Support"]
    },
    "Desk Phones": {
        keywords: ["VoIP Phones", "IP Phones", "Business Phones", "SIP Phones", "Desktop Phones"],
        expertise: ["Device Provisioning", "Network Configuration", "UCaaS Integration", "Handset Deployment", "Troubleshooting"]
    },
    "Structured Cabling": {
        keywords: ["Fiber Optic", "Conduit", "Low Voltage", "Rack Management", "Patch Panels", "Site Survey"],
        expertise: ["Data Center Infrastructure", "Network Design", "Project Management", "Inside Plant (ISP)", "Outside Plant (OSP)"]
    },
    "Data Certifications & Attestations": {
        keywords: ["ISO 27001", "SOC 2 Type II", "PCI DSS", "HIPAA", "NIST", "Compliance Audit"],
        expertise: ["Compliance Readiness", "Risk Assessment", "IT Attestation", "Gap Analysis", "Internal Audit"]
    }
};
