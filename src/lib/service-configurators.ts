
export const configuratorData = {
  "Accounting Firms": {
    "title": "Accounting & Audit Wizard",
    "description": "Find the ideal financial partner for enterprise audit, tax, and risk advisory.",
    "steps": [
      {
        "id": "scope",
        "title": "Service Scope",
        "questions": [
          { "name": "serviceType", "label": "Primary requirement?", "type": "select", "options": ["Financial Audit", "Tax Strategy", "M&A Advisory", "Internal Controls", "Forensic Accounting"], "defaultValue": "Financial Audit" },
          { "name": "revenue", "label": "Annual Revenue (USD)", "type": "select", "options": ["<$10M", "$10M-$100M", "$100M-$1B", "$1B+"], "defaultValue": "$10M-$100M" }
        ]
      },
      {
        "id": "compliance",
        "title": "Compliance Needs",
        "questions": [
          { "name": "frameworks", "label": "Required frameworks?", "type": "checkbox-group", "options": ["SOX Compliance", "GAAP", "IFRS", "SEC Reporting"] },
          { "name": "jurisdiction", "label": "Geographic scope?", "type": "radio-group", "options": ["US Only", "International", "Multi-National"], "defaultValue": "US Only" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Model",
        "questions": [
          { "name": "cadence", "label": "Engagement frequency?", "type": "select", "options": ["Annual Audit", "Quarterly Review", "Monthly Bookkeeping", "Ongoing Advisory"], "defaultValue": "Annual Audit" },
          { "name": "software", "label": "Existing ERP/Accounting software?", "type": "select", "options": ["NetSuite", "SAP", "Sage Intacct", "QuickBooks Enterprise"], "defaultValue": "NetSuite" },
          { "name": "timeline", "label": "Audit start target?", "type": "select", "options": ["Immediate", "Next Quarter", "End of Fiscal Year"], "defaultValue": "Next Quarter" },
          { "name": "budget", "label": "Approximate annual budget?", "type": "select", "options": ["<$25k", "$25k-$100k", "$100k-$500k", "$500k+"], "defaultValue": "$25k-$100k" }
        ]
      }
    ]
  },
  "AI & Machine Learning Services": {
    "title": "AI & ML Strategy Wizard",
    "description": "Scope your custom AI development or data science project.",
    "steps": [
      {
        "id": "goal",
        "title": "Strategic Goal",
        "questions": [
          { "name": "objective", "label": "Primary AI objective?", "type": "select", "options": ["Predictive Analytics", "Natural Language Processing (NLP)", "Computer Vision", "Generative AI / LLM", "Process Automation"], "defaultValue": "Generative AI / LLM" },
          { "name": "readiness", "label": "Current data maturity?", "type": "radio-group", "options": ["Raw Data", "Cleaned & Structured", "Existing ML Pipeline"], "defaultValue": "Raw Data" }
        ]
      },
      {
        "id": "tech",
        "title": "Technical Environment",
        "questions": [
          { "name": "platform", "label": "Preferred cloud platform?", "type": "select", "options": ["AWS", "Azure", "Google Cloud", "On-Premise / Private Cloud"], "defaultValue": "AWS" },
          { "name": "deployment", "label": "Deployment model?", "type": "radio-group", "options": ["API-based", "Edge Deployment", "Embedded in SaaS"], "defaultValue": "API-based" }
        ]
      },
      {
        "id": "delivery",
        "title": "Project Delivery",
        "questions": [
          { "name": "support", "label": "Desired engagement type?", "type": "select", "options": ["Full-stack Outsourcing", "Team Augmentation", "AI Strategy Consulting"], "defaultValue": "Full-stack Outsourcing" },
          { "name": "security", "label": "Security requirements?", "type": "checkbox-group", "options": ["Private Data Training", "Air-gapped Environment", "PII Redaction"] },
          { "name": "timeline", "label": "PoC Target Timeline?", "type": "select", "options": ["< 1 Month", "1-3 Months", "3-6 Months"], "defaultValue": "1-3 Months" },
          { "name": "maintenance", "label": "Ongoing MLOps needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Audio Visual": {
    "title": "Audio Visual Solution Wizard",
    "description": "Design the perfect AV setup for your corporate spaces.",
    "steps": [
      {
        "id": "space",
        "title": "Space Profiles",
        "questions": [
          { "name": "roomType", "label": "What type of room?", "type": "select", "options": ["Huddle Room", "Conference Room", "Auditorium", "Digital Signage Network"], "defaultValue": "Conference Room" },
          { "name": "capacity", "label": "Typical room capacity?", "type": "slider", "min": 2, "max": 500, "step": 1, "defaultValue": 10 }
        ]
      },
      {
        "id": "collab",
        "title": "Collaboration Stack",
        "questions": [
          { "name": "ecosystem", "label": "Primary platform?", "type": "radio-group", "options": ["Microsoft Teams", "Zoom", "Google Meet", "Cisco Webex"], "defaultValue": "Microsoft Teams" },
          { "name": "hardware", "label": "Hardware preference?", "type": "select", "options": ["Logitech", "Poly", "Yealink", "Crestron Flex"], "defaultValue": "Logitech" }
        ]
      },
      {
        "id": "integration",
        "title": "Integration & Support",
        "questions": [
          { "name": "control", "label": "Centralized room control needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "signage", "label": "Include digital signage?", "type": "checkbox-group", "options": ["Lobby Displays", "Wayfinding", "Dashboard Monitoring"] },
          { "name": "installation", "label": "Installation scope?", "type": "select", "options": ["Hardware Only", "Full Installation", "Design + Install + Support"], "defaultValue": "Full Installation" },
          { "name": "management", "label": "Managed AV services needed?", "type": "radio-group", "options": ["Yes (24/7 Monitoring)", "No (Self-managed)"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "Broadband & Fixed Wireless Access": {
    "title": "Broadband & FWA Strategy Wizard",
    "description": "Source resilient internet connectivity for branch and remote sites.",
    "steps": [
      {
        "id": "deployment",
        "title": "Site Deployment",
        "questions": [
          { "name": "useCase", "label": "Primary use case?", "type": "select", "options": ["Primary Internet", "LTE/5G Failover", "Rapid Deployment (Temp)"], "defaultValue": "Primary Internet" },
          { "name": "siteCount", "label": "Number of sites?", "type": "slider", "min": 1, "max": 1000, "step": 1, "defaultValue": 10 }
        ]
      },
      {
        "id": "perf",
        "title": "Performance Targets",
        "questions": [
          { "name": "bandwidth", "label": "Target download speed?", "type": "select", "options": ["25 Mbps", "100 Mbps", "300 Mbps", "1 Gbps+"], "defaultValue": "100 Mbps" },
          { "name": "priority", "label": "Network priority needed?", "type": "radio-group", "options": ["Standard Business", "Mission Critical (Public Safety)"], "defaultValue": "Standard Business" }
        ]
      },
      {
        "id": "ops",
        "title": "Operations & Hardware",
        "questions": [
          { "name": "router", "label": "Provide managed router?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "sdwan", "label": "Integrate with SD-WAN?", "type": "select", "options": ["Cisco Meraki", "Fortinet", "VMware VeloCloud", "None"], "defaultValue": "None" },
          { "name": "staticIp", "label": "Static IP required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "sla", "label": "SLA Requirement?", "type": "select", "options": ["Best Effort", "Business Grade", "Carrier Grade (99.9%)"], "defaultValue": "Business Grade" }
        ]
      }
    ]
  },
  "Business Process Outsourcers": {
    "title": "BPO Operations Wizard",
    "description": "Optimize your back-office and customer support operations.",
    "steps": [
      {
        "id": "domain",
        "title": "Process Domain",
        "questions": [
          { "name": "process", "label": "Primary process to outsource?", "type": "select", "options": ["Customer Support (CX)", "Technical Helpdesk", "Finance & Accounting", "Data Entry / Moderation", "Sales & Lead Gen"], "defaultValue": "Customer Support (CX)" },
          { "name": "scale", "label": "Estimated monthly volume?", "type": "select", "options": ["< 1,000 interactions", "1k - 10k", "10k - 50k", "50k+"], "defaultValue": "1k - 10k" }
        ]
      },
      {
        "id": "delivery",
        "title": "Delivery Model",
        "questions": [
          { "name": "location", "label": "Delivery location?", "type": "select", "options": ["Onshore (US)", "Nearshore (LATAM)", "Offshore (Asia/EMEA)", "Hybrid Model"], "defaultValue": "Onshore (US)" },
          { "name": "language", "label": "Language requirements?", "type": "checkbox-group", "options": ["English", "Spanish", "French", "Multi-lingual Support"] }
        ]
      },
      {
        "id": "compliance",
        "title": "Governance & Tech",
        "questions": [
          { "name": "hours", "label": "Support window?", "type": "radio-group", "options": ["Business Hours", "24/7 Coverage"], "defaultValue": "Business Hours" },
          { "name": "compliance", "label": "Required compliance?", "type": "checkbox-group", "options": ["PCI DSS", "HIPAA", "SOC 2"] },
          { "name": "crm", "label": "Target CRM integration?", "type": "select", "options": ["Salesforce", "Zendesk", "ServiceNow", "Proprietary System"], "defaultValue": "Salesforce" },
          { "name": "contract", "label": "Estimated contract length?", "type": "select", "options": ["1 Year", "3 Years", "Ongoing/Month-to-month"], "defaultValue": "1 Year" }
        ]
      }
    ]
  },
  "Chip Manufacturer": {
    "title": "Semiconductor Strategy Wizard",
    "description": "Identify the best silicon architecture for your enterprise compute needs.",
    "steps": [
      {
        "id": "workload",
        "title": "Compute Workload",
        "questions": [
          { "name": "application", "label": "Primary application?", "type": "select", "options": ["AI Training / LLM", "Edge Computing", "General Enterprise Server", "VDI / High-End Workstation"], "defaultValue": "AI Training / LLM" },
          { "name": "architecture", "label": "Instruction set preference?", "type": "radio-group", "options": ["x86 (Intel/AMD)", "ARM", "RISC-V", "GPU / Accelerator"], "defaultValue": "x86 (Intel/AMD)" }
        ]
      },
      {
        "id": "perf",
        "title": "Performance Specs",
        "questions": [
          { "name": "nodes", "label": "Lithography preference?", "type": "select", "options": ["Cutting Edge (3-5nm)", "Enterprise Mature (7-14nm)", "Legacy/Embedded"], "defaultValue": "Enterprise Mature (7-14nm)" },
          { "name": "density", "label": "Core density requirements?", "type": "select", "options": ["Low (< 16 cores)", "Medium (16-64 cores)", "High (64-128+ cores)"], "defaultValue": "Medium (16-64 cores)" }
        ]
      },
      {
        "id": "security",
        "title": "Hardware Security",
        "questions": [
          { "name": "rootOfTrust", "label": "Hardware root of trust required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "encryption", "label": "In-memory encryption needed?", "type": "checkbox-group", "options": ["Total Memory Encryption", "Secure Enclaves (SGX/SEV)"] },
          { "name": "supplyChain", "label": "Supply chain origin requirement?", "type": "select", "options": ["US-based Fab", "TAA Compliant", "No Restriction"], "defaultValue": "US-based Fab" },
          { "name": "lifecycle", "label": "Target lifecycle support?", "type": "select", "options": ["3 Years", "5 Years", "7-10 Years (Extended)"], "defaultValue": "5 Years" }
        ]
      }
    ]
  },
  "Cloud Hosting Services (IaaS & PaaS)": {
    "title": "Cloud Infrastructure Wizard",
    "description": "Design your scalable enterprise cloud environment.",
    "steps": [
      {
        "id": "model",
        "title": "Deployment Model",
        "questions": [
          { "name": "cloudType", "label": "Preferred cloud model?", "type": "select", "options": ["Public Cloud", "Private Cloud (Dedicated)", "Hybrid Cloud", "Multi-Cloud"], "defaultValue": "Public Cloud" },
          { "name": "computeType", "label": "Primary compute abstraction?", "type": "radio-group", "options": ["Virtual Machines (VMs)", "Kubernetes / Containers", "Serverless Functions"], "defaultValue": "Virtual Machines (VMs)" }
        ]
      },
      {
        "id": "scale",
        "title": "Resource Scaling",
        "questions": [
          { "name": "vcpus", "label": "Initial vCPU requirement?", "type": "slider", "min": 2, "max": 1000, "step": 2, "defaultValue": 32 },
          { "name": "storage", "label": "Storage type?", "type": "checkbox-group", "options": ["Block Storage (SSD)", "Object Storage (S3)", "File Storage (NFS)"] }
        ]
      },
      {
        "id": "ops",
        "title": "Operations & Compliance",
        "questions": [
          { "name": "management", "label": "Management level?", "type": "select", "options": ["Unmanaged (Self-service)", "Managed Infrastructure", "Full PaaS"], "defaultValue": "Unmanaged (Self-service)" },
          { "name": "compliance", "label": "Data sovereignty/compliance?", "type": "checkbox-group", "options": ["HIPAA", "PCI DSS", "FedRAMP", "GDPR"] },
          { "name": "networking", "label": "Network requirements?", "type": "select", "options": ["Public Internet", "Private Direct Connect", "IPSec VPN Only"], "defaultValue": "Private Direct Connect" },
          { "name": "budget", "label": "Target monthly spend?", "type": "select", "options": ["<$1k", "$1k-$5k", "$5k-$20k", "$20k+"], "defaultValue": "$1k-$5k" }
        ]
      }
    ]
  },
  "Cloud Security Services (SSE)": {
    "title": "Cloud Security (SSE) Wizard",
    "description": "Secure your distributed workforce with Zero Trust architecture.",
    "steps": [
      {
        "id": "users",
        "title": "User Base",
        "questions": [
          { "name": "userCount", "label": "Total protected users?", "type": "slider", "min": 50, "max": 50000, "step": 50, "defaultValue": 500 },
          { "name": "remotePercent", "label": "% of remote/hybrid users?", "type": "select", "options": ["0-25%", "25-75%", "75-100%"], "defaultValue": "75-100%" }
        ]
      },
      {
        "id": "capabilities",
        "title": "Required Capabilities",
        "questions": [
          { "name": "features", "label": "Primary SSE components?", "type": "checkbox-group", "options": ["Zero Trust (ZTNA)", "Secure Web Gateway (SWG)", "CASB (Cloud App Security)", "Firewall-as-a-Service (FWaaS)"] },
          { "name": "dlp", "label": "Data Loss Prevention (DLP) needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "integration",
        "title": "Identity & Policy",
        "questions": [
          { "name": "idp", "label": "Primary Identity Provider?", "type": "select", "options": ["Okta", "Microsoft Azure AD", "Ping Identity", "Google Workspace"], "defaultValue": "Microsoft Azure AD" },
          { "name": "inspections", "label": "TLS/SSL Inspection required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "visibility", "label": "Deep visibility requirements?", "type": "checkbox-group", "options": ["Shadow IT Discovery", "Real-time User Activity", "Application Usage Logs"] },
          { "name": "support", "label": "Support Requirement?", "type": "select", "options": ["Self-Managed", "Partner-Managed", "Vendor Professional Services"], "defaultValue": "Partner-Managed" }
        ]
      }
    ]
  },
  "Cloud Solutions": {
    "title": "Cloud Migration & Modernization Wizard",
    "description": "Strategy and execution for your cloud transformation journey.",
    "steps": [
      {
        "id": "journey",
        "title": "Migration Phase",
        "questions": [
          { "name": "phase", "label": "Current project phase?", "type": "select", "options": ["Initial Assessment", "Migration Execution", "Cloud Optimization", "Legacy Modernization"], "defaultValue": "Initial Assessment" },
          { "name": "strategy", "label": "Primary cloud strategy?", "type": "radio-group", "options": ["Lift & Shift", "Re-platforming", "Serverless / Cloud Native"], "defaultValue": "Lift & Shift" }
        ]
      },
      {
        "id": "env",
        "title": "Source Environment",
        "questions": [
          { "name": "source", "label": "Where are you migrating from?", "type": "select", "options": ["On-Premise DC", "Co-location", "Another Public Cloud", "Mixed Environment"], "defaultValue": "On-Premise DC" },
          { "name": "workloads", "label": "Workload volume?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Governance",
        "questions": [
          { "name": "compliance", "label": "Target compliance?", "type": "checkbox-group", "options": ["SOC 2", "HIPAA", "PCI DSS", "ISO 27001"] },
          { "name": "finops", "label": "Cloud cost management (FinOps) included?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "devops", "label": "Include CI/CD pipeline setup?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Completion target?", "type": "select", "options": ["3 Months", "6 Months", "1 Year+", "Undetermined"], "defaultValue": "6 Months" }
        ]
      }
    ]
  },
  "Compliance & Certification Services": {
    "title": "Compliance & Certification Wizard",
    "description": "Accelerate your path to ISO 27001, SOC 2, and SSAE 16/18 attestations.",
    "steps": [
      {
        "id": "goal",
        "title": "Strategic Objective",
        "questions": [
          { "name": "targetFramework", "label": "Which framework is your primary certification goal?", "type": "select", "options": ["ISO 27001", "SOC 1", "SOC 2 Type II", "SSAE 16/18", "HIPAA", "PCI DSS"], "defaultValue": "SOC 2 Type II" },
          { "name": "readinessLevel", "label": "What is your current readiness level?", "type": "radio-group", "options": ["Greenfield (Starting from scratch)", "Self-Assessed", "Previous Audit Exists", "Ready for Final Audit"], "defaultValue": "Greenfield (Starting from scratch)" }
        ]
      },
      {
        "id": "environment",
        "title": "Technical Environment",
        "questions": [
          { "name": "organizationSize", "label": "How many employees are in your organization?", "type": "slider", "min": 1, "max": 5000, "step": 10, "defaultValue": 100 },
          { "name": "cloudEnvironment", "label": "Where is your primary infrastructure hosted?", "type": "select", "options": ["AWS", "Microsoft Azure", "Google Cloud", "Hybrid Cloud", "On-Premise"], "defaultValue": "AWS" }
        ]
      },
      {
        "id": "scoping",
        "title": "Audit Scope & Timeline",
        "questions": [
          { "name": "targetTimeline", "label": "What is your target timeline for certification?", "type": "select", "options": ["Immediate (ASAP)", "1-3 Months", "3-6 Months", "6+ Months"], "defaultValue": "3-6 Months" },
          { "name": "dataScope", "label": "What types of sensitive data are in scope?", "type": "checkbox-group", "options": ["PII (Personally Identifiable)", "PHI (Healthcare Data)", "PCI (Payment Data)", "Intellectual Property"] },
          { "name": "automation", "label": "Use a compliance automation platform?", "type": "radio-group", "options": ["Yes (Vanta/Drata/etc)", "No (Manual Evidence)"], "defaultValue": "Yes" },
          { "name": "advisory", "label": "Need vCISO advisory support?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "Contact Center": {
    "title": "Contact Center (CCaaS) Wizard",
    "description": "Optimize customer experience with cloud-native contact center solutions.",
    "steps": [
      {
        "id": "agents",
        "title": "Team Size",
        "questions": [
          { "name": "agentCount", "label": "Number of concurrent agents?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 50 },
          { "name": "locations", "label": "Geographic deployment?", "type": "radio-group", "options": ["US Only", "Global / Multi-region"], "defaultValue": "US Only" }
        ]
      },
      {
        "id": "channels",
        "title": "Engagement Channels",
        "questions": [
          { "name": "channels", "label": "Required communication channels?", "type": "checkbox-group", "options": ["Voice", "Email", "Web Chat", "SMS", "Social Media"] },
          { "name": "crm", "label": "Primary CRM for integration?", "type": "select", "options": ["Salesforce", "ServiceNow", "Zendesk", "Microsoft Dynamics", "Custom API"], "defaultValue": "Salesforce" }
        ]
      },
      {
        "id": "ops",
        "title": "Advanced Operations",
        "questions": [
          { "name": "ai", "label": "AI/Automation requirements?", "type": "checkbox-group", "options": ["AI Chatbots", "Voice Biometrics", "Agent Assist", "Sentiment Analysis"] },
          { "name": "wfm", "label": "Workforce Management (WFM) needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "recording", "label": "Recording/Compliance needed?", "type": "select", "options": ["Standard Recording", "Full PCI/HIPAA Compliant", "None"], "defaultValue": "Full PCI/HIPAA Compliant" },
          { "name": "budget", "label": "Target cost per agent/mo?", "type": "select", "options": ["<$100", "$100-$200", "$200+"], "defaultValue": "$100-$200" }
        ]
      }
    ]
  },
  "Contact Center AI": {
    "title": "CCAI Innovation Wizard",
    "description": "Implement Generative AI and automation in your customer service operations.",
    "steps": [
      {
        "id": "goal",
        "title": "Primary AI Goal",
        "questions": [
          { "name": "goal", "label": "Most important AI objective?", "type": "select", "options": ["Deflect Calls (Self-service)", "Reduce AHT (Agent Assist)", "Quality Management Automation", "Predictive Routing"], "defaultValue": "Deflect Calls (Self-service)" },
          { "name": "interaction", "label": "AI interaction type?", "type": "radio-group", "options": ["Voice AI", "Text/Chat AI", "Multi-modal AI"], "defaultValue": "Text/Chat AI" }
        ]
      },
      {
        "id": "platform",
        "title": "Platform Compatibility",
        "questions": [
          { "name": "ccaaS", "label": "Existing CCaaS Platform?", "type": "select", "options": ["NICE", "Genesys", "Talkdesk", "Five9", "AWS Connect", "None / Legacy"], "defaultValue": "Genesys" },
          { "name": "languages", "label": "AI language support needed?", "type": "checkbox-group", "options": ["English", "Spanish", "French", "Global (40+ languages)"] }
        ]
      },
      {
        "id": "implementation",
        "title": "Implementation Scope",
        "questions": [
          { "name": "botType", "label": "Bot complexity level?", "type": "select", "options": ["FAQ/Standard", "Transactional (API Integrated)", "Generative/Conversational"], "defaultValue": "Transactional (API Integrated)" },
          { "name": "coaching", "label": "Real-time agent coaching needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "analytics", "label": "Sentiment & Intent analytics needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Pilot Launch Target?", "type": "select", "options": ["< 1 Month", "1-3 Months", "3-6 Months"], "defaultValue": "1-3 Months" }
        ]
      }
    ]
  },
  "CPE": {
    "title": "CPE Configuration Wizard",
    "description": "Select the right hardware for your office network.",
    "steps": [
      {
        "id": "deviceType",
        "title": "Device Type",
        "questions": [
          { "name": "deviceType", "label": "What type of equipment do you need?", "type": "radio-group", "options": ["Router", "Switch", "Firewall", "Access Point"], "defaultValue": "Router" },
          { "name": "portCount", "label": "How many wired device connections (ports) do you need?", "type": "select", "options": ["8 Ports", "16 Ports", "24 Ports", "48 Ports"], "defaultValue": "24 Ports" }
        ]
      },
      {
        "id": "performance",
        "title": "Performance Needs",
        "questions": [
          { "name": "userCount", "label": "How many users will this device support?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 },
          { "name": "poe", "label": "Do you require Power over Ethernet (PoE) to power devices like phones or cameras?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "management",
        "title": "Management and Features",
        "questions": [
          { "name": "managementType", "label": "How do you prefer to manage the device?", "type": "select", "options": ["Cloud-managed", "On-premise / CLI"], "defaultValue": "Cloud-managed" },
          { "name": "wifiStandard", "label": "What is the desired Wi-Fi standard (for Access Points)?", "type": "select", "options": ["Wi-Fi 6 (802.11ax)", "Wi-Fi 6E", "Wi-Fi 7", "Not applicable"], "defaultValue": "Wi-Fi 6 (802.11ax)" },
          { "name": "redundancy", "label": "Dual power supply needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "support", "label": "On-site hardware replacement SLA?", "type": "select", "options": ["Next Day", "4-Hour", "Standard Warranty"], "defaultValue": "Next Day" }
        ]
      }
    ]
  },
  "CRM": {
    "title": "CRM Implementation Wizard",
    "description": "Select and configure the best CRM for your sales and marketing goals.",
    "steps": [
      {
        "id": "scale",
        "title": "User Scale",
        "questions": [
          { "name": "userCount", "label": "Total CRM users?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 25 },
          { "name": "department", "label": "Primary user departments?", "type": "checkbox-group", "options": ["Sales", "Marketing", "Customer Service", "Field Service"] }
        ]
      },
      {
        "id": "integration",
        "title": "Integration Stack",
        "questions": [
          { "name": "email", "label": "Email system?", "type": "radio-group", "options": ["Microsoft 365", "Google Workspace"], "defaultValue": "Microsoft 365" },
          { "name": "erp", "label": "ERP integration required?", "type": "select", "options": ["NetSuite", "SAP", "Microsoft Dynamics", "None"], "defaultValue": "None" }
        ]
      },
      {
        "id": "ops",
        "title": "Business Logic",
        "questions": [
          { "name": "automation", "label": "Advanced automation needed?", "type": "checkbox-group", "options": ["Lead Scoring", "Marketing Automation", "Service Desk / Ticketing", "Predictive Forecasting"] },
          { "name": "migration", "label": "Data migration required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "mobile", "label": "Mobile app requirements?", "type": "select", "options": ["Standard", "Offline Access Required", "None"], "defaultValue": "Standard" },
          { "name": "budget", "label": "Budget per user/month?", "type": "select", "options": ["<$50", "$50-$150", "$150+"], "defaultValue": "$50-$150" }
        ]
      }
    ]
  },
  "Data Analytics": {
    "title": "Data Analytics Platform Wizard",
    "description": "Unlock insights from your enterprise data assets.",
    "steps": [
      {
        "id": "strategy",
        "title": "Data Strategy",
        "questions": [
          { "name": "objective", "label": "Primary objective?", "type": "select", "options": ["Executive Dashboards", "Data Warehousing", "Machine Learning Prep", "Operational Reporting"], "defaultValue": "Executive Dashboards" },
          { "name": "userType", "label": "Primary users?", "type": "radio-group", "options": ["Business Users", "Data Scientists", "Technical Analysts"], "defaultValue": "Business Users" }
        ]
      },
      {
        "id": "sources",
        "title": "Data Sources",
        "questions": [
          { "name": "volume", "label": "Total data volume?", "type": "select", "options": ["< 1 TB", "1-10 TB", "10-100 TB", "Petabyte Scale"], "defaultValue": "1-10 TB" },
          { "name": "sources", "label": "Source systems?", "type": "checkbox-group", "options": ["Cloud Databases", "Legacy On-Premise", "SaaS Applications (CRM/ERP)", "Streaming/Real-time Data"] }
        ]
      },
      {
        "id": "ops",
        "title": "Visuals & Ops",
        "questions": [
          { "name": "tool", "label": "Preferred BI Tool?", "type": "select", "options": ["Power BI", "Tableau", "Looker", "Sigma", "No Preference"], "defaultValue": "No Preference" },
          { "name": "latency", "label": "Update frequency needed?", "type": "radio-group", "options": ["Daily", "Hourly", "Near Real-time"], "defaultValue": "Daily" },
          { "name": "governance", "label": "Data governance needed?", "type": "radio-group", "options": ["Yes (Cataloging/Lineage)", "No"], "defaultValue": "No" },
          { "name": "timeline", "label": "First phase completion?", "type": "select", "options": ["1 Month", "3 Months", "6 Months"], "defaultValue": "3 Months" }
        ]
      }
    ]
  },
  "Data Center Services": {
    "title": "Data Center Colocation Wizard",
    "description": "Define your colocation requirements to find the ideal data center space.",
    "steps": [
      {
        "id": "space",
        "title": "Space and Power",
        "questions": [
          { "name": "rackUnits", "label": "How many rack units (U) do you need?", "type": "slider", "min": 1, "max": 42, "step": 1, "defaultValue": 10 },
          { "name": "powerDensity", "label": "What is the estimated power density per rack?", "type": "select", "options": ["Low (< 5 kW)", "Medium (5-10 kW)", "High (10-15 kW)", "Very High (15+ kW)"], "defaultValue": "Medium (5-10 kW)" },
          { "name": "redundancy", "label": "What power redundancy level do you need?", "type": "select", "options": ["N+1", "2N"], "defaultValue": "N+1" }
        ]
      },
      {
        "id": "connectivity",
        "title": "Connectivity & Security",
        "questions": [
          { "name": "crossConnects", "label": "Do you require cross-connects to specific carriers?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "cloudOnRamp", "label": "Do you need direct cloud on-ramps (e.g., to AWS, Azure)?", "type": "checkbox-group", "options": ["AWS Direct Connect", "Azure ExpressRoute", "Google Cloud Interconnect"] },
          { "name": "complianceNeeds", "label": "What compliance certifications do you require?", "type": "checkbox-group", "options": ["SOC 2", "HIPAA", "PCI DSS", "ISO 27001"] },
          { "name": "hands", "label": "Remote hands support required?", "type": "radio-group", "options": ["Yes (24/7)", "No"], "defaultValue": "Yes" },
          { "name": "location", "label": "Target Region?", "type": "select", "options": ["North America", "Europe", "Asia Pacific", "Global"], "defaultValue": "North America" }
        ]
      }
    ]
  },
  "Data Certifications & Attestations": {
    "title": "Data Attestation Wizard",
    "description": "Formalize your security posture with professional attestations.",
    "steps": [
      {
        "id": "goal",
        "title": "Primary Goal",
        "questions": [
          { "name": "framework", "label": "Target framework?", "type": "select", "options": ["ISO 27001", "SOC 2 Type II", "PCI DSS", "HIPAA/HITECH", "NIST 800-53"], "defaultValue": "SOC 2 Type II" },
          { "name": "readiness", "label": "Readiness status?", "type": "radio-group", "options": ["Greenfield", "Self-Assessed", "Renewal"], "defaultValue": "Greenfield" }
        ]
      },
      {
        "id": "scope",
        "title": "Org Scope",
        "questions": [
          { "name": "employees", "label": "Total employee count?", "type": "slider", "min": 1, "max": 5000, "step": 10, "defaultValue": 100 },
          { "name": "infra", "label": "Infrastructure footprint?", "type": "select", "options": ["Cloud-native (AWS/Azure/GCP)", "Hybrid", "On-Premise Only"], "defaultValue": "Cloud-native (AWS/Azure/GCP)" }
        ]
      },
      {
        "id": "ops",
        "title": "Audit Ops",
        "questions": [
          { "name": "timeline", "label": "Target audit date?", "type": "select", "options": ["Immediate", "3 Months", "6 Months", "Next Year"], "defaultValue": "6 Months" },
          { "name": "automation", "label": "Use automation platform?", "type": "radio-group", "options": ["Yes (Vanta/Drata)", "No"], "defaultValue": "Yes" },
          { "name": "consulting", "label": "Include vCISO consulting?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "budget", "label": "Budget for audit only?", "type": "select", "options": ["<$15k", "$15k-$30k", "$30k-$60k", "$60k+"], "defaultValue": "$15k-$30k" }
        ]
      }
    ]
  },
  "DevOps & DevSecOps": {
    "title": "DevOps Transformation Wizard",
    "description": "Streamline your software delivery lifecycle with automation and security.",
    "steps": [
      {
        "id": "focus",
        "title": "Technical Focus",
        "questions": [
          { "name": "priority", "label": "Primary DevOps goal?", "type": "select", "options": ["CI/CD Pipeline Automation", "Infrastructure as Code (IaC)", "Containerization / Kubernetes", "Security Scanning (DevSecOps)"], "defaultValue": "CI/CD Pipeline Automation" },
          { "name": "maturity", "label": "Current DevOps maturity?", "type": "radio-group", "options": ["Ad-hoc / Manual", "Basic Automation", "Advanced / Scaled"], "defaultValue": "Basic Automation" }
        ]
      },
      {
        "id": "tech",
        "title": "Tech Stack",
        "questions": [
          { "name": "cloud", "label": "Primary cloud environment?", "type": "select", "options": ["AWS", "Azure", "Google Cloud", "Hybrid"], "defaultValue": "AWS" },
          { "name": "scm", "label": "Source Control Management?", "type": "radio-group", "options": ["GitHub", "GitLab", "Azure DevOps", "Bitbucket"], "defaultValue": "GitHub" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Governance",
        "questions": [
          { "name": "compliance", "label": "Security compliance target?", "type": "checkbox-group", "options": ["SOC 2", "PCI DSS", "FedRAMP"] },
          { "name": "monitoring", "label": "Observability tools needed?", "type": "select", "options": ["Datadog", "New Relic", "Splunk", "Dynatrace"], "defaultValue": "Datadog" },
          { "name": "engagement", "label": "Engagement type?", "type": "select", "options": ["Consulting Project", "Managed DevOps", "Team Augmentation"], "defaultValue": "Consulting Project" },
          { "name": "timeline", "label": "First milestone target?", "type": "select", "options": ["1 Month", "3 Months", "6 Months"], "defaultValue": "3 Months" }
        ]
      }
    ]
  },
  "Desk Phones": {
    "title": "Desk Phone Procurement Wizard",
    "description": "Source high-fidelity hardware for your corporate voice environment.",
    "steps": [
      {
        "id": "scale",
        "title": "Deployment Scale",
        "questions": [
          { "name": "handsets", "label": "Number of handsets?", "type": "slider", "min": 5, "max": 2000, "step": 5, "defaultValue": 50 },
          { "name": "location", "label": "Shipping requirement?", "type": "radio-group", "options": ["Single Office", "Multi-site / Global", "Remote Employee Shipping"], "defaultValue": "Single Office" }
        ]
      },
      {
        "id": "tech",
        "title": "Hardware Specs",
        "questions": [
          { "name": "platform", "label": "Primary voice platform?", "type": "select", "options": ["Microsoft Teams", "Zoom Phone", "RingCentral", "8x8", "Generic SIP"], "defaultValue": "Microsoft Teams" },
          { "name": "type", "label": "Phone category?", "type": "checkbox-group", "options": ["Standard Desk", "Executive / Touchscreen", "Wireless / DECT", "Conference Room"] }
        ]
      },
      {
        "id": "ops",
        "title": "Management & Logistics",
        "questions": [
          { "name": "provisioning", "label": "Zero-touch provisioning needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "headsets", "label": "Include headsets?", "type": "select", "options": ["Standard Corded", "Wireless/Noise Cancelling", "None"], "defaultValue": "None" },
          { "name": "lease", "label": "Financing preference?", "type": "select", "options": ["Capital Purchase", "Lease (36mo)", "Device as a Service (DaaS)"], "defaultValue": "Capital Purchase" },
          { "name": "warranty", "label": "Support level?", "type": "select", "options": ["Standard (1yr)", "Advanced Replacement", "Lifetime Managed"], "defaultValue": "Advanced Replacement" }
        ]
      }
    ]
  },
  "ERP": {
    "title": "ERP Strategy Wizard",
    "description": "Unify your enterprise operations with an integrated ERP solution.",
    "steps": [
      {
        "id": "industry",
        "title": "Business Context",
        "questions": [
          { "name": "sector", "label": "Primary industry?", "type": "select", "options": ["Manufacturing", "Distribution", "Retail", "Professional Services", "Healthcare", "Technology"], "defaultValue": "Manufacturing" },
          { "name": "employees", "label": "Total employee count?", "type": "slider", "min": 50, "max": 10000, "step": 50, "defaultValue": 250 }
        ]
      },
      {
        "id": "modules",
        "title": "Required Modules",
        "questions": [
          { "name": "core", "label": "Core functionality needed?", "type": "checkbox-group", "options": ["Financials/GL", "Inventory Management", "Order-to-Cash", "Procure-to-Pay", "CRM Integration"] },
          { "name": "specialized", "label": "Advanced modules?", "type": "checkbox-group", "options": ["Warehouse Management (WMS)", "Advanced Manufacturing", "E-commerce Sync", "Project Accounting"] }
        ]
      },
      {
        "id": "implementation",
        "title": "Deployment & Strategy",
        "questions": [
          { "name": "cloud", "label": "Deployment preference?", "type": "radio-group", "options": ["Cloud SaaS", "Hybrid", "Private / Single Tenant"], "defaultValue": "Cloud SaaS" },
          { "name": "integrations", "label": "Critical external integrations?", "type": "checkbox-group", "options": ["Salesforce", "Shopify", "Legacy On-prem SQL", "Bank Feeds"] },
          { "name": "support", "label": "Implementation support?", "type": "select", "options": ["Self-lead", "Partner-led Implementation", "Full Business Transformation"], "defaultValue": "Partner-led Implementation" },
          { "name": "budget", "label": "Estimated annual budget?", "type": "select", "options": ["<$50k", "$50k-$200k", "$200k-$1M", "$1M+"], "defaultValue": "$50k-$200k" }
        ]
      }
    ]
  },
  "Extended Detection and Response (XDR)": {
    "title": "XDR Strategy Wizard",
    "description": "Unified threat detection and response across your entire digital estate.",
    "steps": [
      {
        "id": "scale",
        "title": "Asset Scale",
        "questions": [
          { "name": "endpoints", "label": "Total endpoints?", "type": "slider", "min": 100, "max": 50000, "step": 100, "defaultValue": 1000 },
          { "name": "cloud", "label": "Protect cloud workloads?", "type": "radio-group", "options": ["Yes (AWS/Azure/GCP)", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "visibility",
        "title": "Visibility Vectors",
        "questions": [
          { "name": "sources", "label": "Data sources to ingest?", "type": "checkbox-group", "options": ["Endpoint (EDR)", "Network Traffic", "Identity (IdP)", "Email Gateway", "SaaS Logs"] },
          { "name": "correlation", "label": "Automated correlation needed?", "type": "radio-group", "options": ["Yes (Native AI)", "Manual SIEM Rules"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "ops",
        "title": "Operations & Response",
        "questions": [
          { "name": "management", "label": "Management preference?", "type": "select", "options": ["Platform Only (Internal SOC)", "Managed XDR (MXDR)", "Hybrid/Co-managed"], "defaultValue": "Platform Only (Internal SOC)" },
          { "name": "automation", "label": "Active containment automation?", "type": "radio-group", "options": ["Full Auto", "Human-in-the-loop", "Alerting Only"], "defaultValue": "Human-in-the-loop" },
          { "name": "retention", "label": "Data retention period?", "type": "select", "options": ["30 Days", "90 Days", "1 Year", "Compliance Target (7 yrs)"], "defaultValue": "90 Days" },
          { "name": "integration", "label": "SIEM/SOAR integration required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "Firewall": {
    "title": "Firewall Configuration Wizard",
    "description": "Find the perfect firewall by answering a few simple questions about your needs.",
    "steps": [
      {
        "id": "basics",
        "title": "Basic Requirements",
        "questions": [
          { "name": "userCount", "label": "How many users will this firewall protect?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 },
          { "name": "internetSpeed", "label": "What is your primary internet connection speed?", "type": "select", "options": ["50 Mbps", "100 Mbps", "500 Mbps", "1 Gbps", "10 Gbps"], "defaultValue": "100 Mbps" }
        ]
      },
      {
        "id": "features",
        "title": "Security Features",
        "questions": [
          { "name": "securityFeatures", "label": "Which security features are most important?", "type": "checkbox-group", "options": ["VPN Support", "Intrusion Prevention System (IPS)", "Antivirus Gateway", "Application Control", "Web Filtering"] },
          { "name": "highAvailability", "label": "Do you require High Availability (HA) for failover?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "management",
        "title": "Management & Form Factor",
        "questions": [
          { "name": "managementPreference", "label": "What is your management preference?", "type": "radio-group", "options": ["Cloud-managed", "On-premise managed"], "defaultValue": "Cloud-managed" },
          { "name": "formFactor", "label": "What form factor do you need?", "type": "select", "options": ["Desktop Appliance", "Rack-mountable 1U"], "defaultValue": "Rack-mountable 1U" },
          { "name": "throughput", "label": "Deep Packet Inspection (DPI) Target?", "type": "select", "options": ["< 1 Gbps", "1-5 Gbps", "5-20 Gbps", "20+ Gbps"], "defaultValue": "1-5 Gbps" },
          { "name": "support", "label": "Hardware Support Level?", "type": "select", "options": ["Standard Warranty", "Next Business Day", "4-Hour On-site"], "defaultValue": "Next Business Day" }
        ]
      }
    ]
  },
  "Internet Access": {
    "title": "Internet Access Configuration Wizard",
    "description": "Find the best dedicated internet service for your business needs.",
    "steps": [
      {
        "id": "bandwidth",
        "title": "Bandwidth & Reliability",
        "questions": [
          { "name": "connectionSpeed", "label": "What symmetrical internet speed do you require?", "type": "select", "options": ["100 Mbps", "500 Mbps", "1 Gbps", "2 Gbps", "10 Gbps"], "defaultValue": "1 Gbps" },
          { "name": "sla", "label": "What is your uptime Service Level Agreement (SLA) requirement?", "type": "radio-group", "options": ["99.9%", "99.99%", "99.999%"], "defaultValue": "99.99%" }
        ]
      },
      {
        "id": "features",
        "title": "Features & Management",
        "questions": [
          { "name": "staticIps", "label": "How many static IP addresses do you need?", "type": "slider", "min": 0, "max": 29, "step": 1, "defaultValue": 5 },
          { "name": "managedRouter", "label": "Do you require a managed router from the provider?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "backupConnectivity", "label": "Do you need a backup connectivity solution?", "type": "select", "options": ["None", "LTE/5G Failover", "Secondary Fiber Circuit"], "defaultValue": "None" },
          { "name": "ddosMigation", "label": "Is DDoS mitigation a requirement?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "monitoring", "label": "Include proactive 24/7 network monitoring?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "contract", "label": "Target contract term?", "type": "select", "options": ["12 Months", "36 Months", "60 Months"], "defaultValue": "36 Months" }
        ]
      }
    ]
  },
  "Internet Aggregators": {
    "title": "Internet Aggregator Wizard",
    "description": "Simplify multi-carrier network management with a unified portal and bill.",
    "steps": [
      {
        "id": "scale",
        "title": "Network Scale",
        "questions": [
          { "name": "siteCount", "label": "Total number of sites?", "type": "slider", "min": 5, "max": 5000, "step": 5, "defaultValue": 100 },
          { "name": "region", "label": "Geographic distribution?", "type": "select", "options": ["US Only", "North America", "International / Global"], "defaultValue": "US Only" }
        ]
      },
      {
        "id": "billing",
        "title": "Operational Goals",
        "questions": [
          { "name": "consolidation", "label": "Unified billing required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "support", "label": "Single-point-of-contact support?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "ops",
        "title": "Technical Strategy",
        "questions": [
          { "name": "sdwan", "label": "Include SD-WAN hardware?", "type": "select", "options": ["Cisco Meraki", "Fortinet", "VMware", "None"], "defaultValue": "Cisco Meraki" },
          { "name": "monitoring", "label": "Portal-based circuit monitoring?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "types", "label": "Circuit types to aggregate?", "type": "checkbox-group", "options": ["Fiber DIA", "Broadband Cable", "Starlink Business", "LTE/5G Mobile"] },
          { "name": "implementation", "label": "Include site survey & install?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Internet of Things (IoT) Solutions": {
    "title": "IoT Ecosystem Wizard",
    "description": "Connect and manage your global device fleet with enterprise IoT infrastructure.",
    "steps": [
      {
        "id": "fleet",
        "title": "Device Fleet",
        "questions": [
          { "name": "deviceCount", "label": "Estimated number of devices?", "type": "slider", "min": 100, "max": 100000, "step": 100, "defaultValue": 1000 },
          { "name": "deviceType", "label": "Primary device category?", "type": "select", "options": ["Sensors/Monitoring", "Asset Trackers", "Smart Utilities", "Connected Vehicles", "Industrial Controllers"], "defaultValue": "Sensors/Monitoring" }
        ]
      },
      {
        "id": "connectivity",
        "title": "Connectivity Layer",
        "questions": [
          { "name": "network", "label": "Primary network protocol?", "type": "select", "options": ["Cellular (LTE-M/NB-IoT)", "LoRaWAN", "Wi-Fi / Zigbee", "Satellite"], "defaultValue": "Cellular (LTE-M/NB-IoT)" },
          { "name": "roaming", "label": "Global roaming required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "ops",
        "title": "Management & Security",
        "questions": [
          { "name": "security", "label": "Security level needed?", "type": "checkbox-group", "options": ["Device Identity (PKI)", "Data-at-rest Encryption", "Private APN / VPN", "Secure OTA Updates"] },
          { "name": "platform", "label": "Cloud integration?", "type": "select", "options": ["AWS IoT", "Azure IoT Hub", "Google Cloud IoT", "Proprietary Portal"], "defaultValue": "AWS IoT" },
          { "name": "battery", "label": "Power requirement?", "type": "radio-group", "options": ["Low Power (Years of life)", "Mains Powered"], "defaultValue": "Low Power (Years of life)" },
          { "name": "analytics", "label": "Edge analytics needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "IT Outsourcing": {
    "title": "IT Outsourcing Wizard",
    "description": "Strategic staffing and managed teams for enterprise technology goals.",
    "steps": [
      {
        "id": "focus",
        "title": "Engagement Focus",
        "questions": [
          { "name": "focus", "label": "Primary domain?", "type": "select", "options": ["Application Development", "Infrastructure Managed Services", "Cybersecurity Operations", "Data Engineering", "Cloud Center of Excellence"], "defaultValue": "Infrastructure Managed Services" },
          { "name": "model", "label": "Preferred model?", "type": "radio-group", "options": ["Team Augmentation", "Project-based", "Fully Managed Service"], "defaultValue": "Team Augmentation" }
        ]
      },
      {
        "id": "delivery",
        "title": "Delivery Model",
        "questions": [
          { "name": "location", "label": "Talent location?", "type": "select", "options": ["Onshore (US)", "Nearshore", "Offshore", "Global Blended"], "defaultValue": "Global Blended" },
          { "name": "teamSize", "label": "FTE requirement?", "type": "slider", "min": 1, "max": 100, "step": 1, "defaultValue": 5 }
        ]
      },
      {
        "id": "ops",
        "title": "Governance & Quality",
        "questions": [
          { "name": "languages", "label": "English proficiency level?", "type": "radio-group", "options": ["Native / Bilingual", "Professional / Technical"], "defaultValue": "Native / Bilingual" },
          { "name": "compliance", "label": "Security clearances needed?", "type": "checkbox-group", "options": ["Public Trust", "Secret/Top Secret", "None"] },
          { "name": "hours", "label": "Timezone alignment?", "type": "select", "options": ["Full US Overlap", "Partial Overlap", "Follow-the-sun (24/7)"], "defaultValue": "Full US Overlap" },
          { "name": "duration", "label": "Engagement duration?", "type": "select", "options": ["Short term (< 6mo)", "Long term (1yr+)", "Rolling Contract"], "defaultValue": "Long term (1yr+)" }
        ]
      }
    ]
  },
  "IT Support": {
    "title": "Managed IT Support Wizard",
    "description": "Reliable helpdesk and infrastructure support for your workforce.",
    "steps": [
      {
        "id": "scope",
        "title": "Support Scope",
        "questions": [
          { "name": "deviceCount", "label": "Number of users/devices?", "type": "slider", "min": 10, "max": 2000, "step": 10, "defaultValue": 100 },
          { "name": "locations", "label": "Number of office locations?", "type": "slider", "min": 1, "max": 50, "step": 1, "defaultValue": 2 }
        ]
      },
      {
        "id": "level",
        "title": "Service Level",
        "questions": [
          { "name": "hours", "label": "Coverage window?", "type": "radio-group", "options": ["Business Hours (8-5)", "24/7/365 Support"], "defaultValue": "Business Hours (8-5)" },
          { "name": "onsite", "label": "On-site support required?", "type": "radio-group", "options": ["Yes (Scheduled)", "Yes (Emergency Only)", "No (Remote Only)"], "defaultValue": "No (Remote Only)" }
        ]
      },
      {
        "id": "ops",
        "title": "Technical Requirements",
        "questions": [
          { "name": "os", "label": "OS environment?", "type": "checkbox-group", "options": ["Windows", "macOS", "Mobile (iOS/Android)"] },
          { "name": "patching", "label": "Automated patching & updates?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "assetMgmt", "label": "Include hardware inventory mgmt?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "sla", "label": "Target response time?", "type": "select", "options": ["< 15 min", "1 Hour", "4 Hours", "Next Business Day"], "defaultValue": "1 Hour" }
        ]
      }
    ]
  },
  "Managed Detection and Response (MDR)": {
      "title": "MDR Service Wizard",
      "description": "Find the right managed security partner to protect your business.",
      "steps": [
          {
              "id": "endpoints",
              "title": "Environment Size",
              "questions": [
                  { "name": "endpointCount", "label": "How many endpoints (desktops, laptops, servers) do you need to protect?", "type": "slider", "min": 50, "max": 5000, "step": 50, "defaultValue": 250 },
                  { "name": "assetsToCover", "label": "Besides endpoints, what other assets need coverage?", "type": "checkbox-group", "options": ["Cloud Infrastructure (IaaS)", "SaaS Applications", "Network Devices", "Identity Systems (AD/Okta)"] }
              ]
          },
          {
              "id": "compliance",
              "title": "Compliance & Monitoring",
              "questions": [
                  { "name": "monitoringLevel", "label": "What level of monitoring do you require?", "type": "radio-group", "options": ["24/7 Monitoring", "Business Hours Only"], "defaultValue": "24/7 Monitoring" },
                  { "name": "complianceNeeds", "label": "Do you have specific compliance requirements?", "type": "checkbox-group", "options": ["PCI DSS", "HIPAA", "SOC 2", "GDPR", "CMMC"] }
              ]
          },
          {
            "id": "response",
            "title": "Response Actions",
            "questions": [
                { "name": "responsePreference", "label": "How do you want the MDR provider to respond to threats?", "type": "radio-group", "options": ["Notify and provide guidance", "Actively contain threats on our behalf"], "defaultValue": "Actively contain threats on our behalf" },
                { "name": "reportingFrequency", "label": "How often do you need formal reports?", "type": "select", "options": ["Weekly", "Monthly", "Quarterly"], "defaultValue": "Monthly" },
                { "name": "threatHunting", "label": "Include proactive human-led threat hunting?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
                { "name": "incidentRetainer", "label": "Add Incident Response (IR) Retainer?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
            ]
          }
      ]
  },
  "Managed PBX": {
    "title": "Managed PBX Wizard",
    "description": "Modernize your business voice with a cloud-managed PBX solution.",
    "steps": [
      {
        "id": "scale",
        "title": "User Scale",
        "questions": [
          { "name": "users", "label": "Total phone users?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 25 },
          { "name": "location", "label": "Site distribution?", "type": "radio-group", "options": ["Single Office", "Multi-site (Domestic)", "International"], "defaultValue": "Single Office" }
        ]
      },
      {
        "id": "collab",
        "title": "Collaboration Needs",
        "questions": [
          { "name": "features", "label": "Critical features?", "type": "checkbox-group", "options": ["Mobile App", "Video Meetings", "Team Chat", "CRM Pop-up", "Call Recording"] },
          { "name": "handsets", "label": "Physical desk phones needed?", "type": "radio-group", "options": ["Yes (All users)", "Yes (Reception/Common)", "No (Softphone only)"], "defaultValue": "Yes (Reception/Common)" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Setup",
        "questions": [
          { "name": "ivr", "label": "Complex IVR/Auto-attendant needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "admin", "label": "Management preference?", "type": "select", "options": ["Full Managed by Vendor", "Self-managed via Portal", "Co-managed"], "defaultValue": "Self-managed via Portal" },
          { "name": "connectivity", "label": "How will you connect?", "type": "select", "options": ["Public Internet", "Dedicated Voice Circuit", "SD-WAN Integrated"], "defaultValue": "Public Internet" },
          { "name": "budget", "label": "Budget per user/mo?", "type": "select", "options": ["<$20", "$20-$40", "$40+"], "defaultValue": "$20-$40" }
        ]
      }
    ]
  },
  "Managed Security Services": {
    "title": "Managed Security (MSSP) Wizard",
    "description": "Enterprise-grade security management and 24/7 SOC operations.",
    "steps": [
      {
        "id": "ops",
        "title": "SOC Operations",
        "questions": [
          { "name": "coverage", "label": "Required coverage window?", "type": "radio-group", "options": ["Business Hours", "24/7/365 Follow-the-sun"], "defaultValue": "24/7/365 Follow-the-sun" },
          { "name": "siem", "label": "Manage existing SIEM?", "type": "select", "options": ["Yes (Splunk/Sentinel/etc)", "No (Use Provider SIEM)", "None currently"], "defaultValue": "No (Use Provider SIEM)" }
        ]
      },
      {
        "id": "scope",
        "title": "Defense Scope",
        "questions": [
          { "name": "assets", "label": "Assets to manage?", "type": "checkbox-group", "options": ["Firewalls/IPS", "Endpoints (EDR)", "Cloud (SaaS/IaaS)", "Email Gateway", "Network Devices"] },
          { "name": "vulnerability", "label": "Include vulnerability management?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "delivery",
        "title": "Service Delivery",
        "questions": [
          { "name": "compliance", "label": "Compliance reporting needed?", "type": "checkbox-group", "options": ["PCI DSS", "HIPAA", "SOC 2", "FFIEC"] },
          { "name": "hunting", "label": "Proactive threat hunting?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "ir", "label": "Incident Response (IR) Retainer?", "type": "select", "options": ["Included (Unlimited)", "Bucket of Hours", "None"], "defaultValue": "Bucket of Hours" },
          { "name": "timeline", "label": "Onboarding target?", "type": "select", "options": ["< 1 Month", "1-3 Months", "3+ Months"], "defaultValue": "1-3 Months" }
        ]
      }
    ]
  },
  "Mobile Development": {
    "title": "Mobile App Development Wizard",
    "description": "Scope your next high-performance iOS or Android application.",
    "steps": [
      {
        "id": "platform",
        "title": "Platform Strategy",
        "questions": [
          { "name": "platform", "label": "Target platforms?", "type": "select", "options": ["iOS Only", "Android Only", "Cross-Platform (iOS & Android)", "Web + Mobile Hybrid"], "defaultValue": "Cross-Platform (iOS & Android)" },
          { "name": "tech", "label": "Technology preference?", "type": "radio-group", "options": ["Native (Swift/Kotlin)", "React Native", "Flutter"], "defaultValue": "React Native" }
        ]
      },
      {
        "id": "design",
        "title": "UI/UX & Features",
        "questions": [
          { "name": "design", "label": "Design requirements?", "type": "select", "options": ["We provide Figma", "Agency-led Design", "Standard Components"], "defaultValue": "Agency-led Design" },
          { "name": "features", "label": "Core features?", "type": "checkbox-group", "options": ["User Authentication", "In-app Payments", "Push Notifications", "Geolocation/Maps", "Offline Mode"] }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Delivery",
        "questions": [
          { "name": "backend", "label": "Include backend development?", "type": "radio-group", "options": ["Yes (Full-stack)", "No (API Only)"], "defaultValue": "Yes (Full-stack)" },
          { "name": "stores", "label": "Handle App Store submissions?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "maintenance", "label": "Post-launch maintenance needed?", "type": "select", "options": ["Monthly Retainer", "Ad-hoc Support", "Internal Handoff"], "defaultValue": "Monthly Retainer" },
          { "name": "budget", "label": "Project budget range?", "type": "select", "options": ["$25k-$50k", "$50k-$150k", "$150k+"], "defaultValue": "$50k-$150k" }
        ]
      }
    ]
  },
  "Mobile Device": {
    "title": "Corporate Mobile Hardware Wizard",
    "description": "Equip your workforce with enterprise-grade smartphones and tablets.",
    "steps": [
      {
        "id": "scale",
        "title": "Hardware Scale",
        "questions": [
          { "name": "quantity", "label": "Number of devices?", "type": "slider", "min": 10, "max": 5000, "step": 10, "defaultValue": 100 },
          { "name": "type", "label": "Device category?", "type": "checkbox-group", "options": ["Smartphones", "Tablets", "Rugged Devices", "Laptops/Chromebooks"] }
        ]
      },
      {
        "id": "brand",
        "title": "Brand & Ecosystem",
        "questions": [
          { "name": "brand", "label": "Manufacturer preference?", "type": "select", "options": ["Apple", "Samsung", "Google", "Microsoft", "Mixed Fleet"], "defaultValue": "Apple" },
          { "name": "ownership", "label": "Ownership model?", "type": "radio-group", "options": ["Corporate Owned", "Device as a Service (DaaS)", "Employee Buy-in"], "defaultValue": "Corporate Owned" }
        ]
      },
      {
        "id": "ops",
        "title": "Logistics & Lifecycle",
        "questions": [
          { "name": "kitting", "label": "Custom kitting needed?", "type": "radio-group", "options": ["Yes (Case/Protector/etc)", "No"], "defaultValue": "Yes" },
          { "name": "mdm", "label": "Pre-enroll in MDM?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "buyback", "label": "Include end-of-life buyback?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Deployment target?", "type": "select", "options": ["< 1 Month", "1-3 Months", "Planning Only"], "defaultValue": "1-3 Months" }
        ]
      }
    ]
  },
  "Mobile Device Management": {
    "title": "MDM Solution Wizard",
    "description": "Secure and manage your mobile fleet from a single console.",
    "steps": [
      {
        "id": "fleet",
        "title": "Fleet Profile",
        "questions": [
          { "name": "deviceCount", "label": "Total devices to manage?", "type": "slider", "min": 25, "max": 10000, "step": 25, "defaultValue": 250 },
          { "name": "platforms", "label": "Platforms to support?", "type": "checkbox-group", "options": ["iOS / iPadOS", "Android", "macOS", "Windows 10/11"] }
        ]
      },
      {
        "id": "security",
        "title": "Security Policy",
        "questions": [
          { "name": "mtd", "label": "Mobile Threat Defense (MTD) needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "containers", "label": "Containerization (Work/Personal) needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "ops",
        "title": "Integration & Lifecycle",
        "questions": [
          { "name": "idp", "label": "Integrate with IdP?", "type": "select", "options": ["Okta", "Azure AD", "Google Workspace", "None"], "defaultValue": "Azure AD" },
          { "name": "apps", "label": "App store management needed?", "type": "radio-group", "options": ["Yes (Private Store)", "No"], "defaultValue": "Yes" },
          { "name": "enrollment", "label": "Automated enrollment required?", "type": "checkbox-group", "options": ["Apple DEP/ABM", "Samsung Knox Mobile", "Google Zero-Touch"] },
          { "name": "support", "label": "Admin support level?", "type": "select", "options": ["Self-managed", "Partner-managed", "Fully Managed Service"], "defaultValue": "Self-managed" }
        ]
      }
    ]
  },
  "Mobile Services": {
    "title": "Corporate Wireless Wizard",
    "description": "Source and optimize your business mobile plans and connectivity.",
    "steps": [
      {
        "id": "lines",
        "title": "User Scale",
        "questions": [
          { "name": "lineCount", "label": "Number of mobile lines?", "type": "slider", "min": 5, "max": 5000, "step": 5, "defaultValue": 50 },
          { "name": "usage", "label": "Average data per line?", "type": "select", "options": ["Low (< 5GB)", "Medium (5-20GB)", "High / Unlimited", "Pooled Data Plan"], "defaultValue": "High / Unlimited" }
        ]
      },
      {
        "id": "carrier",
        "title": "Network Strategy",
        "questions": [
          { "name": "carrier", "label": "Preferred primary carrier?", "type": "select", "options": ["Verizon", "AT&T", "T-Mobile", "Multi-Carrier / Hybrid"], "defaultValue": "Verizon" },
          { "name": "international", "label": "International roaming required?", "type": "radio-group", "options": ["Yes (Global)", "Yes (Mexico/Canada)", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Governance",
        "questions": [
          { "name": "tem", "label": "Expense Management (TEM) needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "priority", "label": "Network Priority (FirstNet/Frontline)?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "contract", "label": "Contract preference?", "type": "select", "options": ["24 Months", "Month-to-Month", "Equipment Installment Plan"], "defaultValue": "24 Months" },
          { "name": "iot", "label": "Include IoT/M2M lines?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "Neo Cloud Providers": {
    "title": "Developer Cloud Wizard",
    "description": "High-performance, predictable cloud hosting for modern dev teams.",
    "steps": [
      {
        "id": "compute",
        "title": "Compute Units",
        "questions": [
          { "name": "instances", "label": "Initial instance count?", "type": "slider", "min": 1, "max": 100, "step": 1, "defaultValue": 5 },
          { "name": "specs", "label": "Primary compute type?", "type": "select", "options": ["Shared CPU", "Dedicated CPU", "High Memory", "GPU Accelerated"], "defaultValue": "Dedicated CPU" }
        ]
      },
      {
        "id": "infra",
        "title": "Global Infrastructure",
        "questions": [
          { "name": "region", "label": "Primary deployment region?", "type": "select", "options": ["North America", "Europe", "Asia", "Global Edge"], "defaultValue": "North America" },
          { "name": "storage", "label": "Object storage needed?", "type": "radio-group", "options": ["Yes (S3 Compatible)", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "ops",
        "title": "Developer Ops",
        "questions": [
          { "name": "k8s", "label": "Managed Kubernetes needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "backup", "label": "Automatic backups required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "pricing", "label": "Pricing model preference?", "type": "select", "options": ["Hourly / Pay-as-go", "Fixed Monthly", "Reserved / Long-term"], "defaultValue": "Fixed Monthly" },
          { "name": "bandwidth", "label": "Bandwidth requirement?", "type": "select", "options": ["Standard (1-10TB)", "High Output", "Unmetered"], "defaultValue": "Standard (1-10TB)" }
        ]
      }
    ]
  },
  "Payroll and HR Services": {
    "title": "Payroll & HCM Wizard",
    "description": "Automate your global payroll and human capital management.",
    "steps": [
      {
        "id": "scale",
        "title": "Workforce Scale",
        "questions": [
          { "name": "employees", "label": "Total headcount?", "type": "slider", "min": 5, "max": 10000, "step": 5, "defaultValue": 100 },
          { "name": "geography", "label": "Workforce location?", "type": "select", "options": ["Single State (US)", "Multi-State (US)", "International / Global"], "defaultValue": "Multi-State (US)" }
        ]
      },
      {
        "id": "modules",
        "title": "Functional Modules",
        "questions": [
          { "name": "payroll", "label": "Core payroll features?", "type": "checkbox-group", "options": ["Automated Tax Filing", "Direct Deposit", "1099 Contractor Pay", "Global PEO / EOR"] },
          { "name": "hr", "label": "HR features needed?", "type": "checkbox-group", "options": ["Benefits Admin", "Time & Attendance", "Applicant Tracking", "Performance Reviews"] }
        ]
      },
      {
        "id": "ops",
        "title": "Implementation & Tech",
        "questions": [
          { "name": "erpSync", "label": "ERP/Accounting integration?", "type": "select", "options": ["NetSuite", "QuickBooks", "Sage", "None"], "defaultValue": "QuickBooks" },
          { "name": "onboarding", "label": "Employee self-onboarding?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "compliance", "label": "ACA / ERISA reporting needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Go-live target?", "type": "select", "options": ["Next Pay Cycle", "Next Quarter", "New Fiscal Year"], "defaultValue": "Next Quarter" }
        ]
      }
    ]
  },
  "Physical Security Integration": {
    "title": "Physical Security Wizard",
    "description": "Secure your facilities with AI-powered video and access control.",
    "steps": [
      {
        "id": "sites",
        "title": "Site Profile",
        "questions": [
          { "name": "siteCount", "label": "Total facilities?", "type": "slider", "min": 1, "max": 100, "step": 1, "defaultValue": 2 },
          { "name": "type", "label": "Facility type?", "type": "select", "options": ["Corporate Office", "Warehouse / Industrial", "Retail Store", "Data Center"], "defaultValue": "Corporate Office" }
        ]
      },
      {
        "id": "tech",
        "title": "Security Stack",
        "questions": [
          { "name": "video", "label": "Video Surveillance needed?", "type": "radio-group", "options": ["Yes (Cloud)", "Yes (On-prem/Hybrid)", "No"], "defaultValue": "Yes (Cloud)" },
          { "name": "access", "label": "Access Control needed?", "type": "radio-group", "options": ["Yes (Mobile/Badge)", "No"], "defaultValue": "Yes (Mobile/Badge)" }
        ]
      },
      {
        "id": "ops",
        "title": "Advanced Features",
        "questions": [
          { "name": "aiAnalytics", "label": "AI video analytics needed?", "type": "checkbox-group", "options": ["License Plate Recognition", "Face Match", "Crowd / Heat Mapping", "Intrusion Detection"] },
          { "name": "monitoring", "label": "Managed monitoring service?", "type": "radio-group", "options": ["Yes (24/7 Professional)", "No (Internal Only)"], "defaultValue": "No" },
          { "name": "retention", "label": "Cloud recording retention?", "type": "select", "options": ["30 Days", "90 Days", "Compliance (1yr+)"], "defaultValue": "30 Days" },
          { "name": "installation", "label": "Include installation?", "type": "radio-group", "options": ["Yes (Nationwide)", "No (Hardware Only)"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "POTS Solutions": {
    "title": "POTS Replacement Wizard",
    "description": "Future-proof your analog lines (Alarms, Elevators, Faxes) with modern LTE/5G conversion.",
    "steps": [
      {
        "id": "inventory",
        "title": "Line Inventory",
        "questions": [
          { "name": "lineCount", "label": "Total POTS lines to replace?", "type": "slider", "min": 1, "max": 500, "step": 1, "defaultValue": 10 },
          { "name": "useCase", "label": "Critical applications?", "type": "checkbox-group", "options": ["Fire Alarms", "Elevator Phones", "E911 Voice", "Fax Machines", "Point of Sale (POS)"] }
        ]
      },
      {
        "id": "compliance",
        "title": "Code Compliance",
        "questions": [
          { "name": "code", "label": "Local fire code requirement?", "type": "select", "options": ["NFPA 72", "UL 864", "ASME A17.1", "Standard Voice"], "defaultValue": "NFPA 72" },
          { "name": "battery", "label": "Battery backup required?", "type": "radio-group", "options": ["Yes (8+ hours)", "Yes (24+ hours)", "No"], "defaultValue": "Yes (24+ hours)" }
        ]
      },
      {
        "id": "ops",
        "title": "Network & Install",
        "questions": [
          { "name": "wan", "label": "Primary WAN for gateway?", "type": "select", "options": ["LTE/5G Only", "Dual LTE/5G (Multi-carrier)", "Ethernet + LTE Backup"], "defaultValue": "Dual LTE/5G (Multi-carrier)" },
          { "name": "install", "label": "Managed installation needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "monitoring", "label": "24/7 gateway health monitoring?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "budget", "label": "Target monthly savings?", "type": "select", "options": ["20-40%", "40-60%", "60%+"], "defaultValue": "40-60%" }
        ]
      }
    ]
  },
  "SD-WAN": {
    "title": "SD-WAN Strategy Wizard",
    "description": "Optimize your wide area network for performance and cost.",
    "steps": [
      {
        "id": "scale",
        "title": "Network Scale",
        "questions": [
          { "name": "sites", "label": "Total branch locations?", "type": "slider", "min": 2, "max": 1000, "step": 1, "defaultValue": 25 },
          { "name": "bandwidth", "label": "Average bandwidth per site?", "type": "select", "options": ["< 100 Mbps", "100-500 Mbps", "1 Gbps+"], "defaultValue": "100-500 Mbps" }
        ]
      },
      {
        "id": "tech",
        "title": "Technical Strategy",
        "questions": [
          { "name": "vendor", "label": "Preferred vendor?", "type": "select", "options": ["Cisco", "Fortinet", "Palo Alto", "VMware", "Versa", "No Preference"], "defaultValue": "No Preference" },
          { "name": "security", "label": "Integrated security level?", "type": "radio-group", "options": ["Basic Stateful", "Full SASE (ZTNA/SWG)", "Air-gapped / MPLS Only"], "defaultValue": "Full SASE (ZTNA/SWG)" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Model",
        "questions": [
          { "name": "mgmt", "label": "Management preference?", "type": "select", "options": ["Fully Managed", "Co-managed", "Self-managed"], "defaultValue": "Fully Managed" },
          { "name": "circuit", "label": "Include circuit procurement?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "ha", "label": "High availability (Dual Edge) required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Deployment window?", "type": "select", "options": ["1-3 Months", "3-6 Months", "6+ Months"], "defaultValue": "3-6 Months" }
        ]
      }
    ]
  },
  "Security Professional Services": {
    "title": "Security Advisory Wizard",
    "description": "Strategic security consulting, pentesting, and incident response retainers.",
    "steps": [
      {
        "id": "service",
        "title": "Engagement Type",
        "questions": [
          { "name": "primary", "label": "Primary requirement?", "type": "select", "options": ["Penetration Testing", "vCISO Advisory", "Compliance Gap Analysis", "Incident Response Retainer", "Security Architecture Design"], "defaultValue": "Penetration Testing" },
          { "name": "cadence", "label": "Engagement frequency?", "type": "radio-group", "options": ["One-time Project", "Recurring / Ongoing"], "defaultValue": "One-time Project" }
        ]
      },
      {
        "id": "scope",
        "title": "Technical Scope",
        "questions": [
          { "name": "targets", "label": "Target environment?", "type": "checkbox-group", "options": ["Web Application", "Network / Infrastructure", "Mobile App", "Cloud (AWS/Azure/GCP)"] },
          { "name": "clearance", "label": "Certified professionals needed?", "type": "checkbox-group", "options": ["CISSP", "OSCP (Pentesting)", "CISA (Audit)"] }
        ]
      },
      {
        "id": "ops",
        "title": "Governance & Budget",
        "questions": [
          { "name": "compliance", "label": "Target compliance standard?", "type": "select", "options": ["SOC 2", "HIPAA", "PCI DSS", "ISO 27001", "None"], "defaultValue": "SOC 2" },
          { "name": "remediation", "label": "Include remediation support?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "insurance", "label": "Cyber insurance requirement?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "budget", "label": "Project budget?", "type": "select", "options": ["<$10k", "$10k-$50k", "$50k-$100k", "$100k+"], "defaultValue": "$10k-$50k" }
        ]
      }
    ]
  },
  "Server Hardware": {
    "title": "Server Hardware Wizard",
    "description": "Configure high-performance server infrastructure for your data center.",
    "steps": [
      {
        "id": "workload",
        "title": "Primary Workload",
        "questions": [
          { "name": "app", "label": "Primary application?", "type": "select", "options": ["Virtualization (VMware/KVM)", "High Performance Database", "AI / Deep Learning", "Web Scale Architecture", "Hyperconverged (HCI)"], "defaultValue": "Virtualization (VMware/KVM)" },
          { "name": "form", "label": "Chassis form factor?", "type": "radio-group", "options": ["Rack Server (1U/2U/4U)", "Blade System", "Tower Server"], "defaultValue": "Rack Server (1U/2U/4U)" }
        ]
      },
      {
        "id": "specs",
        "title": "Core Specs",
        "questions": [
          { "name": "cpu", "label": "CPU architecture?", "type": "select", "options": ["Intel Xeon", "AMD EPYC", "No Preference"], "defaultValue": "Intel Xeon" },
          { "name": "ram", "label": "RAM per node?", "type": "select", "options": ["64GB", "128GB", "256GB", "512GB", "1TB+"], "defaultValue": "128GB" }
        ]
      },
      {
        "id": "storage",
        "title": "Storage & Support",
        "questions": [
          { "name": "disk", "label": "Primary storage type?", "type": "select", "options": ["NVMe Flash", "SAS SSD", "Hybrid / HDD"], "defaultValue": "NVMe Flash" },
          { "name": "networking", "label": "Onboard networking?", "type": "select", "options": ["10GbE SFP+", "25GbE", "100GbE QSFP", "1GbE Copper"], "defaultValue": "10GbE SFP+" },
          { "name": "support", "label": "Criticality level?", "type": "select", "options": ["Next Business Day", "4-Hour On-site", "Mission Critical (2hr)"], "defaultValue": "Next Business Day" },
          { "name": "finance", "label": "Finance preference?", "type": "select", "options": ["Cash/CapEx", "36mo Lease", "Consumption Model"], "defaultValue": "Cash/CapEx" }
        ]
      }
    ]
  },
  "Structured Cabling": {
    "title": "Structured Cabling Wizard",
    "description": "Design and quote your facility's physical network infrastructure.",
    "steps": [
      {
        "id": "project",
        "title": "Project Scope",
        "questions": [
          { "name": "type", "label": "Project type?", "type": "select", "options": ["New Office Build-out", "Expansion / Add-ons", "Data Center Cleanup", "Campus Fiber"], "defaultValue": "New Office Build-out" },
          { "name": "drops", "label": "Total network drops?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 50 }
        ]
      },
      {
        "id": "medium",
        "title": "Cabling Standard",
        "questions": [
          { "name": "copper", "label": "Copper standard?", "type": "select", "options": ["Cat 6", "Cat 6A (Recommended)", "Cat 7"], "defaultValue": "Cat 6A (Recommended)" },
          { "name": "fiber", "label": "Fiber optic needed?", "type": "checkbox-group", "options": ["Multi-mode (OM4)", "Single-mode (OS2)", "None"] }
        ]
      },
      {
        "id": "ops",
        "title": "Physical Environment",
        "questions": [
          { "name": "plenum", "label": "Plenum-rated cable required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "racks", "label": "Include racks & enclosures?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "testing", "label": "Certification testing needed?", "type": "radio-group", "options": ["Yes (Full Report)", "No"], "defaultValue": "Yes" },
          { "name": "timeline", "label": "Installation target?", "type": "select", "options": ["Immediate", "1 Month", "3 Months"], "defaultValue": "1 Month" }
        ]
      }
    ]
  },
  "Telecom Expense Management": {
    "title": "Telecom Expense (TEM) Wizard",
    "description": "Gain visibility and reduce costs across your global carrier invoices.",
    "steps": [
      {
        "id": "spend",
        "title": "Expense Profile",
        "questions": [
          { "name": "monthlySpend", "label": "Estimated monthly telecom spend?", "type": "select", "options": ["<$10k", "$10k-$50k", "$50k-$200k", "$200k+"], "defaultValue": "$10k-$50k" },
          { "name": "carriers", "label": "Number of unique carriers?", "type": "slider", "min": 1, "max": 50, "step": 1, "defaultValue": 5 }
        ]
      },
      {
        "id": "inventory",
        "title": "Inventory Scope",
        "questions": [
          { "name": "assets", "label": "Assets to manage?", "type": "checkbox-group", "options": ["Wireline (Internet/MPLS)", "Wireless (Mobile)", "Cloud Licenses (SaaS)", "IoT Connections"] },
          { "name": "audit", "label": "Initial historical audit needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Goals",
        "questions": [
          { "name": "billPay", "label": "Automated bill payment needed?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "sourcing", "label": "Include carrier sourcing?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "portal", "label": "Consolidated management portal?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "savings", "label": "Target annual ROI?", "type": "select", "options": ["10-15%", "15-25%", "Max Optimization"], "defaultValue": "15-25%" }
        ]
      }
    ]
  },
  "VoIP Solutions": {
    "title": "VoIP Solutions Wizard",
    "description": "Configure the perfect cloud phone system for your team.",
    "steps": [
      {
        "id": "users",
        "title": "User & Call Volume",
        "questions": [
            { "name": "userCount", "label": "How many users need a phone line?", "type": "slider", "min": 1, "max": 500, "step": 1, "defaultValue": 10 },
            { "name": "callVolume", "label": "What is your estimated monthly call volume?", "type": "select", "options": ["Low (Mainly internal)", "Medium (Regular customer calls)", "High (Sales/Support team)"], "defaultValue": "Medium (Regular customer calls)" }
        ]
      },
      {
        "id": "features",
        "title": "Key Features",
        "questions": [
            { "name": "mustHaveFeatures", "label": "What features are essential for your business?", "type": "checkbox-group", "options": ["Video Conferencing", "Team Messaging", "CRM Integration", "Call Recording", "Multi-level Auto-attendant", "Analytics Dashboard"] },
            { "name": "physicalPhones", "label": "Do you require physical desk phones?", "type": "radio-group", "options": ["Yes, for all users", "Yes, for some users", "No, we will use softphones"], "defaultValue": "Yes, for some users" }
        ]
      },
      {
        "id": "integrations",
        "title": "Integrations",
        "questions": [
            { "name": "crmIntegration", "label": "Which CRM do you need to integrate with?", "type": "select", "options": ["None", "Salesforce", "HubSpot", "Zendesk", "Microsoft Dynamics"], "defaultValue": "None" },
            { "name": "msTeams", "label": "Native Microsoft Teams integration?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
            { "name": "compliance", "label": "Compliance requirement?", "type": "select", "options": ["Standard", "HIPAA", "PCI", "FINRA"], "defaultValue": "Standard" },
            { "name": "support", "label": "Implementation level?", "type": "select", "options": ["Self-Service", "Standard Onboarding", "White-glove Managed"], "defaultValue": "Standard Onboarding" }
        ]
      }
    ]
  },
  "Computers": {
    "title": "Enterprise Computing Wizard",
    "description": "Source high-performance hardware and manage your global laptop fleet.",
    "steps": [
      {
        "id": "fleet",
        "title": "Fleet Profile",
        "questions": [
          { "name": "deviceCount", "label": "Initial hardware volume?", "type": "slider", "min": 5, "max": 5000, "step": 5, "defaultValue": 100 },
          { "name": "userType", "label": "Primary user profile?", "type": "select", "options": ["General Office", "Software Engineering", "Creative/Power User", "Mobile/Field Sales"], "defaultValue": "General Office" }
        ]
      },
      {
        "id": "tech",
        "title": "Technical Specs",
        "questions": [
          { "name": "os", "label": "Operating System?", "type": "radio-group", "options": ["Windows 11", "macOS", "ChromeOS"], "defaultValue": "Windows 11" },
          { "name": "formFactor", "label": "Form factor preference?", "type": "checkbox-group", "options": ["Ultralight Laptop", "Mobile Workstation", "Desktop Mini", "2-in-1 Tablet"] }
        ]
      },
      {
        "id": "ops",
        "title": "Lifecycle Management",
        "questions": [
          { "name": "imaging", "label": "Custom OS imaging required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "daas", "label": "Include Device as a Service (DaaS)?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "support", "label": "Support Requirement?", "type": "select", "options": ["Next-day On-site", "Depot Repair", "Premium Pro Support"], "defaultValue": "Next-day On-site" },
          { "name": "finance", "label": "Financing preference?", "type": "select", "options": ["Outright Purchase", "36mo Fair Market Value Lease", "$1 Buyout Lease"], "defaultValue": "Outright Purchase" }
        ]
      }
    ]
  },
  "Accounts Payable": {
    "title": "AP Automation Wizard",
    "description": "Streamline your financial workflows and global vendor payments.",
    "steps": [
      {
        "id": "scale",
        "title": "Financial Scale",
        "questions": [
          { "name": "invoiceVolume", "label": "Monthly invoice volume?", "type": "slider", "min": 50, "max": 10000, "step": 50, "defaultValue": 500 },
          { "name": "spend", "label": "Estimated monthly AP spend?", "type": "select", "options": ["<$100k", "$100k-$1M", "$1M-$10M", "$10M+"], "defaultValue": "$100k-$1M" }
        ]
      },
      {
        "id": "workflow",
        "title": "Workflow Complexity",
        "questions": [
          { "name": "approvals", "label": "Approval hierarchy depth?", "type": "select", "options": ["1-2 Levels", "3-5 Levels", "Complex/Matrix"], "defaultValue": "1-2 Levels" },
          { "name": "erp", "label": "Core ERP system?", "type": "select", "options": ["NetSuite", "Sage Intacct", "SAP", "Microsoft Dynamics", "QuickBooks Online"], "defaultValue": "NetSuite" }
        ]
      },
      {
        "id": "ops",
        "title": "Operational Goals",
        "questions": [
          { "name": "payments", "label": "Automate payments?", "type": "radio-group", "options": ["Yes (Domestic & Intl)", "Yes (Domestic Only)", "No (Approval Only)"], "defaultValue": "Yes (Domestic & Intl)" },
          { "name": "compliance", "label": "Include W-9/W-8 collection?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "audit", "label": "Audit readiness requirements?", "type": "checkbox-group", "options": ["Digital Image Retention", "Detailed Audit Trails", "SOC 1/2 Compliance"] },
          { "name": "timeline", "label": "Go-live target?", "type": "select", "options": ["Immediate", "Next Quarter", "Planning Phase"], "defaultValue": "Next Quarter" }
        ]
      }
    ]
  },
  "Cloud Storage": {
    "title": "Cloud Storage Strategy Wizard",
    "description": "Secure, scalable storage for your enterprise data and backups.",
    "steps": [
      {
        "id": "capacity",
        "title": "Storage Capacity",
        "questions": [
          { "name": "initialSize", "label": "Initial data volume?", "type": "select", "options": ["< 10 TB", "10-100 TB", "100 TB - 1 PB", "1 PB+"], "defaultValue": "10-100 TB" },
          { "name": "growth", "label": "Estimated annual growth?", "type": "radio-group", "options": ["< 10%", "10-50%", "High (50%+)"], "defaultValue": "10-50%" }
        ]
      },
      {
        "id": "usage",
        "title": "Usage & Performance",
        "questions": [
          { "name": "accessFrequency", "label": "Primary data tier?", "type": "select", "options": ["Hot (Active/Daily)", "Cool (Occasional)", "Cold/Archive (Rare)"], "defaultValue": "Hot (Active/Daily)" },
          { "name": "protocols", "label": "Access protocols needed?", "type": "checkbox-group", "options": ["S3 / Object", "NFS / File", "SMB / Windows", "Block Store"] }
        ]
      },
      {
        "id": "security",
        "title": "Compliance & Protection",
        "questions": [
          { "name": "immutability", "label": "WORM / Immutability required?", "type": "radio-group", "options": ["Yes (Ransomware Proof)", "No"], "defaultValue": "Yes (Ransomware Proof)" },
          { "name": "residency", "label": "Data residency requirement?", "type": "select", "options": ["US Only", "EU / GDPR Compliant", "Regional Specific", "No Restriction"], "defaultValue": "US Only" },
          { "name": "egress", "label": "Egress predictability priority?", "type": "radio-group", "options": ["High (Free Egress)", "Standard"], "defaultValue": "High (Free Egress)" },
          { "name": "backup", "label": "Include backup management software?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "UCaaS": {
    "title": "UCaaS Transformation Wizard",
    "description": "Unify your global communications with enterprise-grade voice and collaboration.",
    "steps": [
      {
        "id": "users",
        "title": "Collaboration Scale",
        "questions": [
          { "name": "seatCount", "label": "Total communication seats?", "type": "slider", "min": 10, "max": 10000, "step": 10, "defaultValue": 250 },
          { "name": "geo", "label": "Deployment footprint?", "type": "select", "options": ["Domestic (Single Country)", "Global (Multi-region)"], "defaultValue": "Domestic (Single Country)" }
        ]
      },
      {
        "id": "features",
        "title": "Required Capabilities",
        "questions": [
          { "name": "core", "label": "Primary features?", "type": "checkbox-group", "options": ["Cloud PBX / Voice", "Video Meetings", "Team Messaging", "SMS / MMS Business Messaging"] },
          { "name": "contactCenter", "label": "Include basic Contact Center?", "type": "radio-group", "options": ["Yes (Light CC)", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "integration",
        "title": "Ecosystem Sync",
        "questions": [
          { "name": "desktop", "label": "Primary desktop app?", "type": "select", "options": ["Microsoft Teams", "Vendor Native App", "Browser-only"], "defaultValue": "Microsoft Teams" },
          { "name": "crm", "label": "CRM sync requirement?", "type": "select", "options": ["Salesforce", "HubSpot", "Zendesk", "ServiceNow", "None"], "defaultValue": "Salesforce" },
          { "name": "devices", "label": "Source hardware?", "type": "radio-group", "options": ["Yes (Phones/Headsets)", "No (Bring Your Own)"], "defaultValue": "No" },
          { "name": "support", "label": "Implementation preference?", "type": "select", "options": ["Standard Remote", "White-glove Managed", "Project-based"], "defaultValue": "Standard Remote" }
        ]
      }
    ]
  }
}
