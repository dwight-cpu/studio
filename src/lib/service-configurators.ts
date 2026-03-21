
/**
 * Exhaustive Technical Configuration Registry.
 * Provides multi-step wizards for all core technology domains.
 * Includes geographic pinpointing via Deployment Address fields.
 */

export const configuratorData = {
  "SD-WAN": {
    "title": "SD-WAN Strategy Wizard",
    "description": "Optimize your wide area network for performance, security, and cost.",
    "steps": [
      {
        "id": "scale",
        "title": "Network Scale & Location",
        "questions": [
          { "name": "deploymentAddress", "label": "Primary Headquarters or Hub Address?", "type": "select", "options": ["North America", "EMEA", "APAC", "LATAM"], "defaultValue": "North America" },
          { "name": "sites", "label": "Total branch locations?", "type": "slider", "min": 2, "max": 1000, "step": 1, "defaultValue": 25 },
          { "name": "bandwidth", "label": "Average bandwidth per site?", "type": "select", "options": ["< 100 Mbps", "100-500 Mbps", "500 Mbps - 1 Gbps", "1 Gbps+"], "defaultValue": "100-500 Mbps" }
        ]
      },
      {
        "id": "connectivity",
        "title": "Connectivity Profile",
        "questions": [
          { "name": "primaryCircuit", "label": "Primary circuit type?", "type": "radio-group", "options": ["Dedicated Fiber", "Broadband", "LTE/5G", "MPLS"], "defaultValue": "Dedicated Fiber" },
          { "name": "redundancyLevel", "label": "Redundancy requirements?", "type": "select", "options": ["None", "Active-Passive", "Active-Active", "Triple-Path"], "defaultValue": "Active-Passive" }
        ]
      },
      {
        "id": "security",
        "title": "Security & Intelligence",
        "questions": [
          { "name": "integratedSecurity", "label": "Security posture?", "type": "checkbox-group", "options": ["Stateful Firewall", "NGFW / UTM", "ZTNA / SASE", "DDoS Protection"] },
          { "name": "applicationPriority", "label": "Top traffic priority?", "type": "select", "options": ["Voice/VoIP", "Cloud SaaS (Office 365)", "Data Backup", "General Web"], "defaultValue": "Voice/VoIP" },
          { "name": "cloudOnRamp", "label": "Direct cloud on-ramp needed?", "type": "radio-group", "options": ["Yes (AWS/Azure)", "No"], "defaultValue": "No" }
        ]
      }
    ]
  },
  "Cloud Security Services (SSE)": {
    "title": "Zero Trust Security Wizard",
    "description": "Secure your distributed workforce with cloud-native SASE/SSE infrastructure.",
    "steps": [
      {
        "id": "security",
        "title": "Security Priorities",
        "questions": [
          { "name": "priorities", "label": "Required SSE capabilities?", "type": "checkbox-group", "options": ["Zero Trust (ZTNA)", "Secure Web Gateway (SWG)", "Cloud Access Broker (CASB)", "Data Loss Prevention (DLP)"] },
          { "name": "deploymentAddress", "label": "Primary Region for Data Ingress?", "type": "select", "options": ["US East/West", "Europe Central", "Southeast Asia", "South America"], "defaultValue": "US East/West" },
          { "name": "userScale", "label": "Estimated protected users?", "type": "slider", "min": 10, "max": 5000, "step": 10, "defaultValue": 250 }
        ]
      },
      {
        "id": "compliance",
        "title": "Compliance & Data",
        "questions": [
          { "name": "complianceNeeds", "label": "Target certifications?", "type": "checkbox-group", "options": ["SOC 2", "HIPAA", "GDPR", "PCI DSS"] },
          { "name": "dataResidency", "label": "Data residency requirement?", "type": "select", "options": ["Domestic Only", "Regional", "Global / Any"], "defaultValue": "Domestic Only" }
        ]
      },
      {
        "id": "management",
        "title": "Operational Management",
        "questions": [
          { "name": "adminModel", "label": "Management preference?", "type": "radio-group", "options": ["Self-Managed", "Co-Managed", "Fully Managed"], "defaultValue": "Fully Managed" },
          { "name": "siemIntegration", "label": "SIEM/SOAR Integration required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Data Center Services": {
    "title": "Colocation Discovery Wizard",
    "description": "Define colocation requirements for mission-critical infrastructure.",
    "steps": [
      {
        "id": "space",
        "title": "Space, Power & Location",
        "questions": [
          { "name": "deploymentAddress", "label": "Target City/Market for Colocation?", "type": "select", "options": ["New York / NJ", "London", "Tokyo", "Sao Paulo", "Ashburn (NoVA)"], "defaultValue": "Ashburn (NoVA)" },
          { "name": "rackUnits", "label": "How many rack units (U) do you need?", "type": "slider", "min": 1, "max": 42, "step": 1, "defaultValue": 10 },
          { "name": "power", "label": "Power density per rack?", "type": "select", "options": ["< 5 kW", "5-10 kW", "10-15 kW", "15+ kW"], "defaultValue": "5-10 kW" }
        ]
      },
      {
        "id": "redundancy",
        "title": "Resilience & Uptime",
        "questions": [
          { "name": "redundancyLevel", "label": "Target redundancy?", "type": "radio-group", "options": ["N+1", "2N", "2N+1"], "defaultValue": "N+1" },
          { "name": "uptimeSla", "label": "Required uptime SLA?", "type": "select", "options": ["99.9%", "99.99%", "99.999%"], "defaultValue": "99.99%" }
        ]
      },
      {
        "id": "network",
        "title": "Interconnection",
        "questions": [
          { "name": "crossConnects", "label": "Estimated cross-connects?", "type": "slider", "min": 0, "max": 20, "step": 1, "defaultValue": 2 },
          { "name": "carrierMix", "label": "Carrier neutrality requirement?", "type": "radio-group", "options": ["Neutral", "Specific Carrier"], "defaultValue": "Neutral" }
        ]
      }
    ]
  },
  "VoIP Solutions": {
    "title": "Cloud Voice Wizard",
    "description": "Modernize your business telephony with unified communications.",
    "steps": [
      {
        "id": "users",
        "title": "User Scale & Presence",
        "questions": [
          { "name": "deploymentAddress", "label": "Primary Country for Number Porting?", "type": "select", "options": ["United States", "United Kingdom", "Canada", "Germany", "Japan"], "defaultValue": "United States" },
          { "name": "seatCount", "label": "Total phone users?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 50 },
          { "name": "mobileUsers", "label": "Percentage of mobile users?", "type": "slider", "min": 0, "max": 100, "step": 5, "defaultValue": 30 }
        ]
      },
      {
        "id": "integration",
        "title": "Ecosystem Sync",
        "questions": [
          { "name": "crmSync", "label": "Target CRM for integration?", "type": "select", "options": ["None", "Salesforce", "HubSpot", "Zendesk", "Other"], "defaultValue": "None" },
          { "name": "teamsCalling", "label": "Microsoft Teams integration?", "type": "radio-group", "options": ["Required", "Not Required"], "defaultValue": "Not Required" }
        ]
      },
      {
        "id": "hardware",
        "title": "Endpoints",
        "questions": [
          { "name": "physicalPhones", "label": "Physical desk phones needed?", "type": "radio-group", "options": ["Yes", "No (Softphones only)"], "defaultValue": "No (Softphones only)" },
          { "name": "videoNeeds", "label": "HD Video conferencing required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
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
        "title": "Fleet Profile & Logistics",
        "questions": [
          { "name": "deploymentAddress", "label": "Primary Shipping Region?", "type": "select", "options": ["North America", "European Union", "Asia Pacific", "Global"], "defaultValue": "North America" },
          { "name": "deviceCount", "label": "Initial hardware volume?", "type": "slider", "min": 5, "max": 5000, "step": 5, "defaultValue": 100 },
          { "name": "userType", "label": "Primary user profile?", "type": "select", "options": ["General Office", "Software Engineering", "Creative/Power User", "Mobile/Field Sales"], "defaultValue": "General Office" }
        ]
      },
      {
        "id": "tech",
        "title": "Technical Specs",
        "questions": [
          { "name": "os", "label": "Operating System?", "type": "radio-group", "options": ["Windows 11", "macOS", "ChromeOS"], "defaultValue": "Windows 11" },
          { "name": "ramRequirement", "label": "Minimum RAM per device?", "type": "select", "options": ["8 GB", "16 GB", "32 GB", "64 GB+"], "defaultValue": "16 GB" }
        ]
      },
      {
        "id": "lifecycle",
        "title": "Lifecycle Management",
        "questions": [
          { "name": "procurementModel", "label": "Acquisition model?", "type": "radio-group", "options": ["Purchase", "Lease", "Device as a Service (DaaS)"], "defaultValue": "Purchase" },
          { "name": "imagingSvc", "label": "Custom OS imaging required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      }
    ]
  }
};
