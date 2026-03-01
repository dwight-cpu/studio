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
          { "name": "dataScope", "label": "What types of sensitive data are in scope?", "type": "checkbox-group", "options": ["PII (Personally Identifiable)", "PHI (Healthcare Data)", "PCI (Payment Data)", "Intellectual Property"] }
        ]
      },
      {
        "id": "delivery",
        "title": "Delivery Model",
        "questions": [
          { "name": "supportRequirement", "label": "What level of professional support do you need?", "type": "radio-group", "options": ["Platform Only (Self-Service)", "Platform + Advisory", "Fully Managed Service"], "defaultValue": "Platform + Advisory" },
          { "name": "budgetRange", "label": "What is your approximate annual budget for compliance?", "type": "select", "options": ["Under $10k", "$10k - $25k", "$25k - $50k", "$50k+"], "defaultValue": "$10k - $25k" }
        ]
      }
    ]
  }
}
