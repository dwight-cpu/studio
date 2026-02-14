
export const configuratorData = {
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
          { "name": "securityFeatures", "label": "Which security features are most important?", "type": "checkbox-group", "options": ["VPN Support", "Intrusion Prevention System (IPS)", "Antivirus Gateway", "Application Control", "Web Filtering"] }
        ]
      },
      {
        "id": "performance",
        "title": "Performance Needs",
        "questions": [
          { "name": "throughput", "label": "What is the minimum firewall throughput you require?", "type": "radio-group", "options": ["1 Gbps", "5 Gbps", "10 Gbps", "20+ Gbps"], "defaultValue": "1 Gbps" }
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
          { "name": "powerDensity", "label": "What is the estimated power density per rack?", "type": "select", "options": ["Low (< 5 kW)", "Medium (5-10 kW)", "High (10-15 kW)", "Very High (15+ kW)"], "defaultValue": "Medium (5-10 kW)" }
        ]
      },
      {
        "id": "connectivity",
        "title": "Connectivity",
        "questions": [
          { "name": "crossConnects", "label": "Do you require cross-connects to specific carriers?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "cloudOnRamp", "label": "Do you need direct cloud on-ramps (e.g., to AWS, Azure)?", "type": "checkbox-group", "options": ["AWS Direct Connect", "Azure ExpressRoute", "Google Cloud Interconnect"] }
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
        "title": "Bandwidth Needs",
        "questions": [
          { "name": "connectionSpeed", "label": "What symmetrical internet speed do you require?", "type": "select", "options": ["100 Mbps", "500 Mbps", "1 Gbps", "2 Gbps", "10 Gbps"], "defaultValue": "1 Gbps" }
        ]
      },
      {
        "id": "reliability",
        "title": "Reliability and Features",
        "questions": [
          { "name": "sla", "label": "What is your uptime Service Level Agreement (SLA) requirement?", "type": "radio-group", "options": ["99.9%", "99.99%", "99.999%"], "defaultValue": "99.99%" },
          { "name": "staticIps", "label": "How many static IP addresses do you need?", "type": "slider", "min": 0, "max": 29, "step": 1, "defaultValue": 5 }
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
            "title": "User Count",
            "questions": [
                { "name": "userCount", "label": "How many users need a phone line?", "type": "slider", "min": 1, "max": 500, "step": 1, "defaultValue": 10 }
            ]
        },
        {
            "id": "features",
            "title": "Key Features",
            "questions": [
                { "name": "mustHaveFeatures", "label": "What features are essential for your business?", "type": "checkbox-group", "options": ["Video Conferencing", "Team Messaging", "CRM Integration (e.g., Salesforce)", "Call Recording", "Multi-level Auto-attendant"] }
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
                { "name": "deviceType", "label": "What type of equipment do you need?", "type": "radio-group", "options": ["Router", "Switch", "Firewall", "Access Point"], "defaultValue": "Router" }
            ]
        },
        {
            "id": "performance",
            "title": "Performance Needs",
            "questions": [
                { "name": "userCount", "label": "How many users will this device support?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 },
                { "name": "portCount", "label": "How many wired device connections (ports) do you need?", "type": "select", "options": ["8 Ports", "16 Ports", "24 Ports", "48 Ports"], "defaultValue": "24 Ports" }
            ]
        }
    ]
  },
  "Extended Detection and Response (XDR)": {
    "title": "XDR Service Wizard",
    "description": "Configure your requirements for an advanced threat detection and response solution.",
    "steps": [
        {
            "id": "endpoints",
            "title": "Environment Size",
            "questions": [
                { "name": "endpointCount", "label": "How many endpoints (servers, workstations) need protection?", "type": "slider", "min": 50, "max": 5000, "step": 50, "defaultValue": 250 }
            ]
        },
        {
            "id": "coverage",
            "title": "Security Coverage",
            "questions": [
                { "name": "dataSources", "label": "Which data sources do you need to integrate?", "type": "checkbox-group", "options": ["Cloud Workloads (AWS, Azure)", "Network Traffic", "Email Security Gateway", "Identity Provider (e.g., Okta)"] }
            ]
        }
    ]
  },
  "Contact Center": {
      "title": "Contact Center Configuration Wizard",
      "description": "Build a contact center solution that meets your customer service needs.",
      "steps": [
          {
              "id": "agents",
              "title": "Team Size",
              "questions": [
                  { "name": "agentCount", "label": "How many agents will be using the system?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 25 }
              ]
          },
          {
              "id": "channels",
              "title": "Communication Channels",
              "questions": [
                  { "name": "channels", "label": "Which channels do you need to support?", "type": "checkbox-group", "options": ["Voice", "Email", "Web Chat", "SMS", "Social Media"] }
              ]
          },
          {
              "id": "advanced",
              "title": "Advanced Capabilities",
              "questions": [
                  { "name": "advancedFeatures", "label": "Which advanced capabilities are important to you?", "type": "checkbox-group", "options": ["AI-Powered Chatbots", "Workforce Management (WFM)", "Quality Management (QM)", "Advanced Analytics"] }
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
                  { "name": "endpointCount", "label": "How many endpoints (desktops, laptops, servers) do you need to protect?", "type": "slider", "min": 50, "max": 5000, "step": 50, "defaultValue": 250 }
              ]
          },
          {
              "id": "compliance",
              "title": "Compliance & Monitoring",
              "questions": [
                  { "name": "monitoringLevel", "label": "What level of monitoring do you require?", "type": "radio-group", "options": ["24/7 Monitoring", "Business Hours Only"], "defaultValue": "24/7 Monitoring" },
                  { "name": "complianceNeeds", "label": "Do you have specific compliance requirements?", "type": "checkbox-group", "options": ["PCI DSS", "HIPAA", "SOC 2", "GDPR"] }
              ]
          }
      ]
  },
  "Cloud Hosting Services (IaaS & PaaS)": {
    "title": "Cloud Hosting Configuration Wizard",
    "description": "Find the best cloud platform for your application or workload.",
    "steps": [
      {
        "id": "workload",
        "title": "Workload Type",
        "questions": [
          { "name": "workloadType", "label": "What best describes your primary workload?", "type": "radio-group", "options": ["General Web Hosting", "High-Performance Computing", "Large Database", "AI/Machine Learning"], "defaultValue": "General Web Hosting" }
        ]
      },
      {
        "id": "management",
        "title": "Management & Expertise",
        "questions": [
          { "name": "managementPreference", "label": "What is your management preference?", "type": "radio-group", "options": ["Fully Managed", "Self-managed with support", "Completely self-managed"], "defaultValue": "Self-managed with support" },
          { "name": "developerCentric", "label": "How important are developer-friendly tools and APIs?", "type": "select", "options": ["Very Important", "Somewhat Important", "Not Important"], "defaultValue": "Very Important" }
        ]
      }
    ]
  },
    "SD-WAN": {
    "title": "SD-WAN Configuration Wizard",
    "description": "Design a software-defined WAN that meets your performance and security needs.",
    "steps": [
      {
        "id": "sites",
        "title": "Site Information",
        "questions": [
          { "name": "siteCount", "label": "How many sites do you need to connect?", "type": "slider", "min": 2, "max": 500, "step": 1, "defaultValue": 10 },
          { "name": "criticalApps", "label": "What are your most critical applications?", "type": "checkbox-group", "options": ["VoIP/UCaaS", "Video Conferencing", "SaaS (Office 365, Salesforce)", "Custom Cloud Apps"] }
        ]
      },
      {
        "id": "security",
        "title": "Security Requirements",
        "questions": [
          { "name": "securityNeeds", "label": "What level of integrated security do you need?", "type": "radio-group", "options": ["Basic Stateful Firewall", "Next-Gen Firewall (NGFW)", "Full SASE (ZTNA, SWG)"], "defaultValue": "Next-Gen Firewall (NGFW)" }
        ]
      }
    ]
  },
  "Broadband & Fixed Wireless Access": {
    "title": "Broadband & FWA Wizard",
    "description": "Find the best internet service for your business location.",
    "steps": [
      {
        "id": "location",
        "title": "Location & Use Case",
        "questions": [
          { "name": "locationType", "label": "What is the location type?", "type": "radio-group", "options": ["Urban", "Suburban", "Rural"], "defaultValue": "Suburban" },
          { "name": "useCase", "label": "Is this for primary internet or failover?", "type": "radio-group", "options": ["Primary", "Failover"], "defaultValue": "Primary" }
        ]
      },
      {
        "id": "users",
        "title": "Usage Requirements",
        "questions": [
           { "name": "userCount", "label": "How many users will be using this connection?", "type": "slider", "min": 1, "max": 200, "step": 1, "defaultValue": 25 },
           { "name": "requiredBandwidth", "label": "What is the minimum download speed you need?", "type": "select", "options": ["25 Mbps", "50 Mbps", "100 Mbps", "300+ Mbps"], "defaultValue": "100 Mbps" }
        ]
      }
    ]
  },
  "Security Professional Services": {
    "title": "Security Services Wizard",
    "description": "Define the scope for your required security assessment or service.",
    "steps": [
      {
        "id": "service",
        "title": "Service Type",
        "questions": [
          { "name": "serviceType", "label": "What type of security service do you need?", "type": "radio-group", "options": ["Penetration Test", "Compliance Audit", "vCISO Advisory", "Incident Response Retainer"], "defaultValue": "Penetration Test" }
        ]
      },
      {
        "id": "scope",
        "title": "Project Scope",
        "questions": [
          { "name": "assetType", "label": "What is the primary target of the assessment?", "type": "select", "options": ["Web Application", "Mobile Application", "External Network", "Internal Network", "Cloud Environment (AWS, Azure)"], "defaultValue": "Web Application" },
          { "name": "complianceFramework", "label": "Do you have specific compliance needs?", "type": "checkbox-group", "options": ["PCI DSS", "HIPAA", "SOC 2", "None"] }
        ]
      }
    ]
  },
   "Data Analytics": {
    "title": "Data Analytics Platform Wizard",
    "description": "Find the right business intelligence and analytics tool for your organization.",
    "steps": [
      {
        "id": "users",
        "title": "User Personas",
        "questions": [
          { "name": "userType", "label": "Who are the primary users of this tool?", "type": "radio-group", "options": ["Business Users (Self-Service)", "Data Analysts", "Executives (Dashboards)"], "defaultValue": "Business Users (Self-Service)" },
           { "name": "userCount", "label": "How many total users do you anticipate?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 }
        ]
      },
      {
        "id": "data",
        "title": "Data & Integration",
        "questions": [
           { "name": "dataSources", "label": "What are your primary data sources?", "type": "checkbox-group", "options": ["Cloud Databases (Snowflake, BigQuery)", "On-Premise SQL Databases", "SaaS Apps (Salesforce, Google Analytics)", "Spreadsheets/CSV files"] },
           { "name": "deploymentModel", "label": "What is your preferred deployment model?", "type": "radio-group", "options": ["Cloud (SaaS)", "On-Premise / Private Cloud"], "defaultValue": "Cloud (SaaS)" }
        ]
      }
    ]
  },
  "IT Support": {
    "title": "IT Support Services Wizard",
    "description": "Configure a managed IT support plan that fits your business.",
    "steps": [
       {
        "id": "scope",
        "title": "Support Scope",
        "questions": [
          { "name": "deviceCount", "label": "How many devices (desktops/laptops) need support?", "type": "slider", "min": 10, "max": 500, "step": 10, "defaultValue": 50 },
          { "name": "serverCount", "label": "How many servers need management?", "type": "slider", "min": 0, "max": 50, "step": 1, "defaultValue": 5 }
        ]
      },
      {
        "id": "level",
        "title": "Service Level",
        "questions": [
          { "name": "supportHours", "label": "What are your required support hours?", "type": "radio-group", "options": ["Business Hours (9-5)", "24/7"], "defaultValue": "Business Hours (9-5)" },
          { "name": "onSiteSupport", "label": "Do you require on-site support?", "type": "radio-group", "options": ["Yes, regularly", "Yes, on-demand", "No, remote only"], "defaultValue": "No, remote only" }
        ]
      }
    ]
  },
  "Mobile Device Management": {
    "title": "MDM Configuration Wizard",
    "description": "Find the right solution to manage and secure your mobile fleet.",
    "steps": [
       {
        "id": "devices",
        "title": "Device Fleet",
        "questions": [
          { "name": "devicePlatforms", "label": "Which device platforms do you need to manage?", "type": "checkbox-group", "options": ["iOS (iPhones/iPads)", "Android", "macOS", "Windows"] },
          { "name": "deviceCount", "label": "How many devices do you need to manage?", "type": "slider", "min": 10, "max": 2000, "step": 10, "defaultValue": 100 }
        ]
      },
      {
        "id": "ownership",
        "title": "Ownership and Security",
        "questions": [
          { "name": "ownershipModel", "label": "What is your primary device ownership model?", "type": "radio-group", "options": ["Corporate-Owned", "Bring Your Own Device (BYOD)", "Mixed"], "defaultValue": "Corporate-Owned" },
          { "name": "securityNeeds", "label": "What are your key security requirements?", "type": "checkbox-group", "options": ["Application Management", "Secure Content Distribution", "Mobile Threat Defense", "Compliance Enforcement"] }
        ]
      }
    ]
  },
  "Server Hardware": {
    "title": "Server Hardware Wizard",
    "description": "Configure the right server for your data center or office.",
    "steps": [
       {
        "id": "formFactor",
        "title": "Form Factor & Workload",
        "questions": [
          { "name": "formFactor", "label": "What server form factor do you need?", "type": "radio-group", "options": ["Rack Server", "Tower Server", "Blade Server"], "defaultValue": "Rack Server" },
          { "name": "primaryWorkload", "label": "What is the primary workload for this server?", "type": "select", "options": ["Virtualization", "Database", "Web Hosting", "High-Performance Computing (HPC)", "File & Storage"], "defaultValue": "Virtualization" }
        ]
      },
      {
        "id": "specs",
        "title": "Key Specifications",
        "questions": [
          { "name": "cpuPreference", "label": "Do you have a CPU preference?", "type": "radio-group", "options": ["Intel Xeon", "AMD EPYC", "No Preference"], "defaultValue": "No Preference" },
          { "name": "ramAmount", "label": "How much RAM do you require?", "type": "select", "options": ["64 GB", "128 GB", "256 GB", "512+ GB"], "defaultValue": "128 GB" }
        ]
      }
    ]
  },
  "CRM": {
    "title": "CRM Configuration Wizard",
    "description": "Find the best Customer Relationship Management tool for your team.",
    "steps": [
      {
        "id": "team",
        "title": "Team Size & Focus",
        "questions": [
          { "name": "teamSize", "label": "How many users will need access to the CRM?", "type": "slider", "min": 1, "max": 500, "step": 1, "defaultValue": 10 },
          { "name": "primaryFocus", "label": "What is the primary focus of your team?", "type": "radio-group", "options": ["Sales", "Marketing", "Customer Service", "All-in-one"], "defaultValue": "Sales" }
        ]
      },
      {
        "id": "integrations",
        "title": "Key Integrations",
        "questions": [
           { "name": "integrations", "label": "Which integrations are most important to you?", "type": "checkbox-group", "options": ["Email (Gmail/Outlook)", "Marketing Automation (e.g., Mailchimp)", "Accounting (e.g., QuickBooks)", "Phone System/VoIP"] }
        ]
      }
    ]
  },
  "ERP": {
    "title": "ERP Configuration Wizard",
    "description": "Discover the right Enterprise Resource Planning system for your business.",
    "steps": [
       {
        "id": "industry",
        "title": "Industry & Size",
        "questions": [
          { "name": "industry", "label": "What is your primary industry?", "type": "select", "options": ["Manufacturing", "Distribution", "Retail", "Professional Services", "Software/Tech"], "defaultValue": "Software/Tech" },
          { "name": "companySize", "label": "What is the size of your company (employees)?", "type": "select", "options": ["1-50", "51-200", "201-1000", "1000+"], "defaultValue": "51-200" }
        ]
      },
      {
        "id": "modules",
        "title": "Required Modules",
        "questions": [
          { "name": "modules", "label": "Which ERP modules are essential for your business?", "type": "checkbox-group", "options": ["Financials/Accounting", "Inventory Management", "Supply Chain Management (SCM)", "Manufacturing", "Human Resources (HR)"] }
        ]
      }
    ]
  },
  "Audio Visual": {
    "title": "Audio Visual Solution Wizard",
    "description": "Design the perfect AV setup for your meeting rooms or spaces.",
    "steps": [
       {
        "id": "space",
        "title": "Space Type & Size",
        "questions": [
          { "name": "roomType", "label": "What type of space are you outfitting?", "type": "radio-group", "options": ["Huddle Room", "Conference Room", "Boardroom", "Auditorium/Event Space"], "defaultValue": "Conference Room" },
          { "name": "roomCapacity", "label": "What is the typical capacity of the room?", "type": "select", "options": ["1-4 people", "5-10 people", "11-20 people", "20+ people"], "defaultValue": "5-10 people" }
        ]
      },
      {
        "id": "needs",
        "title": "Key Requirements",
        "questions": [
           { "name": "primaryUse", "label": "What is the primary use case?", "type": "checkbox-group", "options": ["Video Conferencing", "Presentations", "Digital Signage", "Live Events"] },
           { "name": "controlSystem", "label": "Do you need a centralized room control system (e.g., for lights, shades, AV)?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Managed PBX": {
    "title": "Managed PBX Wizard",
    "description": "Find a reliable managed phone system for your business.",
    "steps": [
       {
        "id": "users",
        "title": "User & Call Volume",
        "questions": [
          { "name": "userCount", "label": "How many phone users do you have?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 25 },
          { "name": "callVolume", "label": "What is your approximate monthly call volume?", "type": "radio-group", "options": ["Low", "Medium", "High"], "defaultValue": "Medium" }
        ]
      },
      {
        "id": "features",
        "title": "Required Features",
        "questions": [
          { "name": "features", "label": "What features are most important to you?", "type": "checkbox-group", "options": ["Auto-attendant", "Call Recording", "CRM Integration", "Video Conferencing"] }
        ]
      }
    ]
  }
}
