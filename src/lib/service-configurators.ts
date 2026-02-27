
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
          { "name": "securityFeatures", "label": "Which security features are most important?", "type": "checkbox-group", "options": ["VPN Support", "Intrusion Prevention System (IPS)", "Antivirus Gateway", "Application Control", "Web Filtering"] },
          { "name": "highAvailability", "label": "Do you require High Availability (HA) for failover?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "management",
        "title": "Management & Form Factor",
        "questions": [
          { "name": "managementPreference", "label": "What is your management preference?", "type": "radio-group", "options": ["Cloud-managed", "On-premise managed"], "defaultValue": "Cloud-managed" },
          { "name": "formFactor", "label": "What form factor do you need?", "type": "select", "options": ["Desktop Appliance", "Rack-mountable 1U"], "defaultValue": "Rack-mountable 1U" }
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
          { "name": "complianceNeeds", "label": "What compliance certifications do you require?", "type": "checkbox-group", "options": ["SOC 2", "HIPAA", "PCI DSS", "ISO 27001"] }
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
          { "name": "ddosMigation", "label": "Is DDoS mitigation a requirement?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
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
            { "name": "otherIntegrations", "label": "Any other critical integrations?", "type": "checkbox-group", "options": ["Microsoft 365 / Google Workspace", "Slack", "Industry-specific software"] }
        ]
      }
    ]
  },
  "Mobile Services": {
    "title": "Mobile Services Configuration Wizard",
    "description": "Find the best mobile plan for your business team.",
    "steps": [
      {
        "id": "lines",
        "title": "Lines & Data",
        "questions": [
          { "name": "lineCount", "label": "How many mobile lines do you need?", "type": "slider", "min": 1, "max": 200, "step": 1, "defaultValue": 5 },
          { "name": "dataPerLine", "label": "How much data per line do you anticipate needing?", "type": "select", "options": ["Low (Under 5GB)", "Medium (5-20GB)", "High (Unlimited)", "Pooled Data Plan"], "defaultValue": "Medium (5-20GB)" }
        ]
      },
      {
        "id": "usage",
        "title": "Usage Patterns",
        "questions": [
          { "name": "primaryUsage", "label": "What is the primary use case?", "type": "radio-group", "options": ["Mainly Talk & Text", "Heavy Data & App Usage", "Field Service & GPS"], "defaultValue": "Heavy Data & App Usage" },
          { "name": "hotspot", "label": "Is mobile hotspot functionality a requirement?", "type": "radio-group", "options": ["Yes, frequently", "Yes, occasionally", "No"], "defaultValue": "Yes, occasionally" }
        ]
      },
      {
        "id": "devices",
        "title": "Devices & Travel",
        "questions": [
          { "name": "deviceOwnership", "label": "Will employees bring their own devices (BYOD) or will the company provide them?", "type": "radio-group", "options": ["BYOD", "Company-provided", "Mixed"], "defaultValue": "Mixed" },
          { "name": "international", "label": "How often will users require international calling or data?", "type": "select", "options": ["Never", "Rarely", "Frequently"], "defaultValue": "Rarely" }
        ]
      }
    ]
  },
  "POTS Solutions": {
    "title": "POTS Line Replacement Wizard",
    "description": "Find a modern solution for your legacy analog phone lines.",
    "steps": [
      {
        "id": "lines",
        "title": "Line Inventory",
        "questions": [
          { "name": "lineCount", "label": "How many analog POTS lines do you need to replace?", "type": "slider", "min": 1, "max": 100, "step": 1, "defaultValue": 4 },
          { "name": "lineUsage", "label": "What are these lines used for?", "type": "checkbox-group", "options": ["Fire Alarm Panel", "Elevator Phone", "Fax Machine", "Voice Calls", "Security System", "Point of Sale (POS) Modem"] }
        ]
      },
      {
        "id": "site",
        "title": "Site Requirements",
        "questions": [
          { "name": "batteryBackup", "label": "Do you require battery backup for power outages?", "type": "radio-group", "options": ["Yes, essential", "No"], "defaultValue": "Yes, essential" },
          { "name": "siteConnectivity", "label": "What is the primary internet connectivity at the site?", "type": "select", "options": ["Fiber / Cable", "Cellular only", "Unreliable or None"], "defaultValue": "Fiber / Cable" }
        ]
      },
      {
        "id": "management",
        "title": "Management & Compliance",
        "questions": [
          { "name": "managementPreference", "label": "What is your management preference?", "type": "radio-group", "options": ["Fully managed solution", "I will manage the hardware/service"], "defaultValue": "Fully managed solution" },
          { "name": "compliance", "label": "Are there specific compliance needs?", "type": "checkbox-group", "options": ["UL 864 (Fire)", "NFPA 72 (Fire)", "ASME A17.1 (Elevator)", "HIPAA (Fax)"] }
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
          { "name": "wifiStandard", "label": "What is the desired Wi-Fi standard (for Access Points)?", "type": "select", "options": ["Wi-Fi 6 (802.11ax)", "Wi-Fi 6E", "Wi-Fi 7", "Not applicable"], "defaultValue": "Wi-Fi 6 (802.11ax)" }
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
          { "name": "endpointCount", "label": "How many endpoints (servers, workstations) need protection?", "type": "slider", "min": 50, "max": 5000, "step": 50, "defaultValue": 250 },
          { "name": "deploymentModel", "label": "What is your preferred deployment model?", "type": "radio-group", "options": ["Cloud-native (SaaS)", "Hybrid", "On-premise"], "defaultValue": "Cloud-native (SaaS)" }
        ]
      },
      {
        "id": "coverage",
        "title": "Security Coverage",
        "questions": [
          { "name": "dataSources", "label": "Which data sources do you need to integrate?", "type": "checkbox-group", "options": ["Cloud Workloads (AWS, Azure)", "Network Traffic", "Email Security Gateway", "Identity Provider (e.g., Okta)", "SaaS applications"] },
          { "name": "managedHunting", "label": "Do you need a managed threat hunting service included?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "integration",
        "title": "Integration & Data",
        "questions": [
          { "name": "retentionPeriod", "label": "What is the required data retention period?", "type": "select", "options": ["90 days", "180 days", "1 year", "Longer than 1 year"], "defaultValue": "180 days" },
          { "name": "keyIntegrations", "label": "Which downstream integrations are most important?", "type": "checkbox-group", "options": ["SIEM (e.g., Splunk)", "SOAR (e.g., Palo Alto XSOAR)", "ITSM (e.g., ServiceNow)"] }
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
                  { "name": "agentCount", "label": "How many agents will be using the system?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 25 },
                  { "name": "outboundDialer", "label": "Do you need an outbound dialer?", "type": "select", "options": ["No", "Yes, for preview/progressive dialing", "Yes, for predictive dialing"], "defaultValue": "No" }
              ]
          },
          {
              "id": "channels",
              "title": "Communication Channels",
              "questions": [
                  { "name": "channels", "label": "Which channels do you need to support?", "type": "checkbox-group", "options": ["Voice", "Email", "Web Chat", "SMS", "Social Media"] },
                  { "name": "crmIntegration", "label": "Which CRM do you need to integrate with?", "type": "select", "options": ["None", "Salesforce", "Zendesk", "HubSpot", "Microsoft Dynamics"], "defaultValue": "None" }
              ]
          },
          {
              "id": "advanced",
              "title": "Advanced Capabilities",
              "questions": [
                  { "name": "advancedFeatures", "label": "Which advanced capabilities are important to you?", "type": "checkbox-group", "options": ["AI-Powered Chatbots", "Workforce Management (WFM)", "Quality Management (QM)", "Advanced Analytics", "Voice Biometrics"] },
                  { "name": "reportingNeeds", "label": "What are your reporting needs?", "type": "radio-group", "options": ["Standard historical reports", "Real-time dashboards", "Customizable reports"], "defaultValue": "Real-time dashboards" }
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
                { "name": "reportingFrequency", "label": "How often do you need formal reports?", "type": "select", "options": ["Weekly", "Monthly", "Quarterly"], "defaultValue": "Monthly" }
            ]
          }
      ]
  },
  "Structured Cabling": {
    "title": "Structured Cabling Wizard",
    "description": "Define your infrastructure needs for professional cabling and rack management.",
    "steps": [
      {
        "id": "environment",
        "title": "Installation Environment",
        "questions": [
          { "name": "environmentType", "label": "What type of environment is this for?", "type": "radio-group", "options": ["Data Center", "Office / Commercial", "Industrial / Warehouse"], "defaultValue": "Office / Commercial" },
          { "name": "projectType", "label": "Is this a new build or a retrofit?", "type": "radio-group", "options": ["New Installation", "Retrofit / Upgrade", "Maintenance"], "defaultValue": "New Installation" }
        ]
      },
      {
        "id": "requirements",
        "title": "Cabling Requirements",
        "questions": [
          { "name": "dropCount", "label": "How many data drops (connections) are required?", "type": "slider", "min": 10, "max": 1000, "step": 10, "defaultValue": 50 },
          { "name": "cableType", "label": "What type of cabling do you primarily need?", "type": "select", "options": ["Cat6", "Cat6A", "Fiber Optic (Single-mode)", "Fiber Optic (Multi-mode)"], "defaultValue": "Cat6A" },
          { "name": "rackManagement", "label": "Do you require rack mounting and cable management services?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Data Certifications & Attestations": {
    "title": "Compliance & Certification Wizard",
    "description": "Find the right path to achieve your required security attestations and certifications.",
    "steps": [
      {
        "id": "framework",
        "title": "Framework Selection",
        "questions": [
          { "name": "primaryFramework", "label": "Which certification/attestation is your primary goal?", "type": "select", "options": ["SOC 2 Type II", "ISO 27001", "PCI DSS", "HIPAA", "NIST CSF"], "defaultValue": "SOC 2 Type II" }
        ]
      },
      {
        "id": "status",
        "title": "Current Status",
        "questions": [
          { "name": "readinessLevel", "label": "What is your current readiness level?", "type": "radio-group", "options": ["Greenfield (Starting from scratch)", "Self-assessed", "Previous audit exists", "Ready for final audit"], "defaultValue": "Greenfield (Starting from scratch)" },
          { "name": "timeline", "label": "What is your target timeline for certification?", "type": "select", "options": ["Under 3 months", "3-6 months", "6-12 months", "Not urgent"], "defaultValue": "3-6 months" }
        ]
      }
    ]
  }
}
