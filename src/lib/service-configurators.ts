/**
 * Exhaustive Technical Configuration Registry.
 * Provides deep, multi-step wizards for core technology domains.
 * Expanded to ~15 questions per core category to ensure maximum matching precision.
 * Includes mandatory Geospatial Anchor (Physical Business Address) in every initial step.
 */

export const configuratorData = {
  "SD-WAN": {
    "title": "SD-WAN Architectural Strategy Wizard",
    "description": "Define high-precision requirements for wide area network optimization, security, and global cloud access.",
    "steps": [
      {
        "id": "geospatial",
        "title": "1. Geospatial & Scale Anchor",
        "questions": [
          { "name": "addressStreet", "label": "Physical Street Address?", "type": "text" },
          { "name": "addressCity", "label": "City?", "type": "text" },
          { "name": "addressState", "label": "State?", "type": "text" },
          { "name": "addressZip", "label": "Zip Code?", "type": "text" },
          { "name": "sites", "label": "Total estimated branch locations for this deployment phase?", "type": "slider", "min": 2, "max": 1000, "step": 1, "defaultValue": 25 },
          { "name": "globalPresence", "label": "Do you require international PoP (Point of Presence) optimization?", "type": "radio-group", "options": ["Domestic Only", "Regional / Continental", "Global Multilateral"], "defaultValue": "Domestic Only" }
        ]
      },
      {
        "id": "architecture",
        "title": "2. Network Architecture",
        "questions": [
          { "name": "topology", "label": "Preferred network topology?", "type": "select", "options": ["Hub-and-Spoke", "Full Mesh", "Partial Mesh / Regional Hubs", "Cloud-Native (SASE)"], "defaultValue": "Hub-and-Spoke" },
          { "name": "mplsStrategy", "label": "Target for existing MPLS circuits?", "type": "radio-group", "options": ["Full Decommission", "Hybrid (MPLS + Internet)", "Keep as Primary", "None (Greenfield)"], "defaultValue": "Hybrid (MPLS + Internet)" },
          { "name": "bandwidthTier", "label": "Highest bandwidth requirement at core sites?", "type": "select", "options": ["100-500 Mbps", "1 Gbps", "10 Gbps+", "Burstable"], "defaultValue": "1 Gbps" }
        ]
      },
      {
        "id": "security-integration",
        "title": "3. Security & Cloud Edge",
        "questions": [
          { "name": "securityPosture", "label": "Integrated security requirement?", "type": "checkbox-group", "options": ["Stateful Firewall", "NGFW (Next-Gen)", "Integrated ZTNA", "DDoS Mitigation", "SWG (Web Gateway)"] },
          { "name": "cloudOnRamp", "label": "Direct cloud connectivity required?", "type": "checkbox-group", "options": ["AWS Direct Connect", "Azure ExpressRoute", "Google Cloud Interconnect", "SaaS Optimization (O365/Salesforce)"] },
          { "name": "encryptionLevel", "label": "Tunnel encryption standard?", "type": "radio-group", "options": ["AES-256", "IPsec Standard", "Proprietary Proprietary High-Velocity"], "defaultValue": "AES-256" }
        ]
      },
      {
        "id": "operations",
        "title": "4. Operational Lifecycle",
        "questions": [
          { "name": "managementModel", "label": "Preferred management model?", "type": "radio-group", "options": ["Do-It-Yourself (DIY)", "Co-Managed", "Fully Managed (MSP)", "Carrier-Managed"], "defaultValue": "Co-Managed" },
          { "name": "provisioning", "label": "Is Zero-Touch Provisioning (ZTP) a hard requirement?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "analyticsLevel", "label": "Required depth of traffic analytics?", "type": "select", "options": ["Basic Up/Down", "Application-Level (Layer 7)", "AI-Driven Predictive", "Raw Packet Capture"], "defaultValue": "Application-Level (Layer 7)" }
        ]
      },
      {
        "id": "commercial",
        "title": "5. Commercial Parameters",
        "questions": [
          { "name": "procurementModel", "label": "Desired financial model?", "type": "radio-group", "options": ["CapEx (Hardware Purchase)", "OpEx (Subscription/SaaS)", "Hybrid / Leasing"], "defaultValue": "OpEx (Subscription/SaaS)" },
          { "name": "timeline", "label": "Target deployment window?", "type": "select", "options": ["Immediate (ASAP)", "1-3 Months", "Next Quarter", "Planning / Discovery Phase"], "defaultValue": "1-3 Months" },
          { "name": "supportTier", "label": "Required Support SLA?", "type": "select", "options": ["Standard Business Hours", "24/7 Global", "Dedicated TAM (Technical Account Manager)", "4-Hour On-Site Hardware Replacement"], "defaultValue": "24/7 Global" }
        ]
      }
    ]
  },
  "Cloud Security Services (SSE)": {
    "title": "Zero Trust (SASE/SSE) Configuration Wizard",
    "description": "Analyze your distributed security posture to find the perfect Cloud-Native Secure Service Edge solution.",
    "steps": [
      {
        "id": "geospatial",
        "title": "1. Geospatial & User Anchor",
        "questions": [
          { "name": "addressStreet", "label": "Physical Street Address?", "type": "text" },
          { "name": "addressCity", "label": "City?", "type": "text" },
          { "name": "addressState", "label": "State?", "type": "text" },
          { "name": "addressZip", "label": "Zip Code?", "type": "text" },
          { "name": "userScale", "label": "Total estimated protected user identities?", "type": "slider", "min": 10, "max": 5000, "step": 10, "defaultValue": 250 },
          { "name": "remoteWork", "label": "Percentage of workforce working remotely?", "type": "slider", "min": 0, "max": 100, "step": 5, "defaultValue": 50 }
        ]
      },
      {
        "id": "capabilities",
        "title": "2. Core SSE Capabilities",
        "questions": [
          { "name": "mustHaveFeatures", "label": "Mandatory security vectors?", "type": "checkbox-group", "options": ["ZTNA (Zero Trust)", "SWG (Secure Web Gateway)", "CASB (Cloud Broker)", "DLP (Data Loss Prevention)", "FWaaS (Firewall-as-a-Service)"] },
          { "name": "inspectEncrypted", "label": "Do you require SSL/TLS deep packet inspection?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "borderSecurity", "label": "Is Remote Browser Isolation (RBI) required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "identity",
        "title": "3. Identity & Integration",
        "questions": [
          { "name": "idpSource", "label": "Primary Identity Provider (IdP)?", "type": "select", "options": ["Azure AD / Entra ID", "Okta", "Ping Identity", "Google Workspace", "On-Prem AD / LDAP"], "defaultValue": "Azure AD / Entra ID" },
          { "name": "siemIntegration", "label": "Target for log export / SIEM integration?", "type": "select", "options": ["None", "Splunk", "Microsoft Sentinel", "Sumo Logic", "Datadog"], "defaultValue": "None" },
          { "name": "endpointAgent", "label": "Are you willing to deploy a new lightweight endpoint agent?", "type": "radio-group", "options": ["Yes", "No (Agentless only)", "Mixed Deployment"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "compliance",
        "title": "4. Compliance & Policy",
        "questions": [
          { "name": "complianceFramework", "label": "Mandatory compliance frameworks?", "type": "checkbox-group", "options": ["SOC 2 Type II", "HIPAA", "PCI DSS", "GDPR / Sovereignty", "FedRAMP"] },
          { "name": "dataResidency", "label": "Specific data residency requirements?", "type": "radio-group", "options": ["Strictly Domestic", "Regional (EU/US)", "Global Distributed"], "defaultValue": "Regional (EU/US)" },
          { "name": "policyGranularity", "label": "Desired depth of policy control?", "type": "select", "options": ["Basic Content Filter", "Application-Level Granularity", "Identity-Context Aware", "AI-Risk Adjusted"], "defaultValue": "Identity-Context Aware" }
        ]
      },
      {
        "id": "operations",
        "title": "5. Lifecycle & Ops",
        "questions": [
          { "name": "implementationTimeline", "label": "Implementation target?", "type": "select", "options": ["Immediate", "30-60 Days", "Next Quarter", "Planning"], "defaultValue": "30-60 Days" },
          { "name": "adminExperience", "label": "Internal security team expertise level?", "type": "select", "options": ["General IT", "Specialized SecOps", "Outsourced Support"], "defaultValue": "Specialized SecOps" },
          { "name": "mobileFocus", "label": "Is mobile device security (iOS/Android) a top priority?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      }
    ]
  },
  "Data Center Services": {
    "title": "Colocation & Infrastructure Discovery Wizard",
    "description": "Establish precise specifications for rack space, power, and interconnection in world-class facilities.",
    "steps": [
      {
        "id": "geospatial",
        "title": "1. Geospatial Anchor",
        "questions": [
          { "name": "addressStreet", "label": "Physical Street Address?", "type": "text" },
          { "name": "addressCity", "label": "City?", "type": "text" },
          { "name": "addressState", "label": "State?", "type": "text" },
          { "name": "addressZip", "label": "Zip Code?", "type": "text" },
          { "name": "edgeRequirement", "label": "Is this a core hub or an edge deployment?", "type": "radio-group", "options": ["Core Data Center", "Edge Site", "Disaster Recovery Node"], "defaultValue": "Core Data Center" }
        ]
      },
      {
        "id": "space-power",
        "title": "2. Space & Power Scale",
        "questions": [
          { "name": "rackUnits", "label": "Estimated total rack units (U) or cabinets?", "type": "slider", "min": 1, "max": 42, "step": 1, "defaultValue": 10 },
          { "name": "powerDensity", "label": "Total power requirement per cabinet (kW)?", "type": "select", "options": ["< 5 kW (Standard)", "5-10 kW (Medium)", "10-15 kW (High)", "15+ kW (Ultra High/HPC)"], "defaultValue": "5-10 kW (Medium)" },
          { "name": "voltage", "label": "Required power phase/voltage?", "type": "radio-group", "options": ["120V Single Phase", "208V Single Phase", "208V 3-Phase", "Custom / High Voltage"], "defaultValue": "208V Single Phase" }
        ]
      },
      {
        "id": "reliability",
        "title": "3. Resilience & Redundancy",
        "questions": [
          { "name": "redundancyLevel", "label": "Power/Cooling redundancy target?", "type": "select", "options": ["N+1", "2N (Fully Redundant)", "2N+1", "None / Basic"], "defaultValue": "N+1" },
          { "name": "slaUptime", "label": "Guaranteed uptime SLA?", "type": "select", "options": ["99.9%", "99.99%", "99.999% (Five Nines)", "100% Guaranteed"], "defaultValue": "99.99%" },
          { "name": "generators", "label": "Is dedicated backup generator fuel testing priority?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "interconnection",
        "title": "4. Interconnection & Ecosystem",
        "questions": [
          { "name": "crossConnects", "label": "Initial estimated fiber cross-connects?", "type": "slider", "min": 0, "max": 50, "step": 1, "defaultValue": 5 },
          { "name": "carrierNeutrality", "label": "Carrier neutral facility required?", "type": "radio-group", "options": ["Yes (Recommended)", "No (Single Carrier Preferred)"], "defaultValue": "Yes (Recommended)" },
          { "name": "publicCloudAccess", "label": "Requirement for Cloud On-Ramps?", "type": "checkbox-group", "options": ["AWS Direct Connect", "Azure ExpressRoute", "GCP Interconnect", "Oracle FastConnect"] }
        ]
      },
      {
        "id": "security-ops",
        "title": "5. Security & Logistics",
        "questions": [
          { "name": "physicalSecurity", "label": "Minimum physical security standard?", "type": "checkbox-group", "options": ["Biometric Access", "24/7 On-Site Guarding", "CCTV Monitoring", "Tailgate Detection"] },
          { "name": "remoteHands", "label": "Estimated monthly remote-hands hours needed?", "type": "slider", "min": 0, "max": 20, "step": 1, "defaultValue": 2 },
          { "name": "complianceCert", "label": "Mandatory facility certifications?", "type": "checkbox-group", "options": ["SOC 2 Type II", "HIPAA", "PCI DSS", "ISO 27001", "FISMA"] },
          { "name": "accessWindow", "label": "When do you need to be racked and stacked?", "type": "select", "options": ["< 30 Days", "30-90 Days", "6 Months+", "Discovery Only"], "defaultValue": "30-90 Days" }
        ]
      }
    ]
  },
  "Internet Access": {
    "title": "Dedicated Internet (DIA) Configuration Wizard",
    "description": "Configure high-reliability, business-grade internet access with enterprise SLAs.",
    "steps": [
      {
        "id": "geospatial",
        "title": "1. Geospatial Anchor",
        "questions": [
          { "name": "addressStreet", "label": "Physical Street Address?", "type": "text" },
          { "name": "addressCity", "label": "City?", "type": "text" },
          { "name": "addressState", "label": "State?", "type": "text" },
          { "name": "addressZip", "label": "Zip Code?", "type": "text" },
          { "name": "siteType", "label": "Is this for a commercial office or a data center?", "type": "radio-group", "options": ["Commercial Office", "Data Center / Carrier Hotel", "Retail / Distributed"], "defaultValue": "Commercial Office" }
        ]
      },
      {
        "id": "performance",
        "title": "2. Performance & Bandwidth",
        "questions": [
          { "name": "bandwidth", "label": "Symmetrical bandwidth requirement?", "type": "select", "options": ["100 Mbps", "500 Mbps", "1 Gbps", "2 Gbps", "10 Gbps", "Burstable"], "defaultValue": "1 Gbps" },
          { "name": "latencyRequirement", "label": "Is low-latency routing (for HFT or VOIP) a priority?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "bgpRouting", "label": "Do you require BGP peering / own your IP space?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "reliability",
        "title": "3. Reliability & IP",
        "questions": [
          { "name": "staticIps", "label": "Total usable static IPv4 addresses needed?", "type": "select", "options": ["/29 (5 IPs)", "/28 (13 IPs)", "/27 (29 IPs)", "Custom"], "defaultValue": "/29 (5 IPs)" },
          { "name": "ipv6Support", "label": "Native IPv6 support required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "slaUptime", "label": "Required availability SLA?", "type": "select", "options": ["99.9%", "99.99%", "99.999%"], "defaultValue": "99.99%" }
        ]
      },
      {
        "id": "backup",
        "title": "4. Resilience & DDoS",
        "questions": [
          { "name": "failover", "label": "Backup connectivity strategy?", "type": "select", "options": ["None", "4G/5G LTE Failover", "Broadband Secondary", "Diverse Fiber Circuit"], "defaultValue": "None" },
          { "name": "ddosProtection", "label": "Carrier-level DDoS mitigation required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" },
          { "name": "managedRouter", "label": "Do you need a provider-managed router?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "commercials",
        "title": "5. Operational Logistics",
        "questions": [
          { "name": "contractTerm", "label": "Desired contract term?", "type": "select", "options": ["12 Months", "36 Months (Better Pricing)", "60 Months", "Month-to-Month"], "defaultValue": "36 Months (Better Pricing)" },
          { "name": "installTimeline", "label": "Target go-live date?", "type": "select", "options": ["< 30 Days (Rush)", "30-60 Days", "90 Days+", "Planning"], "defaultValue": "30-60 Days" },
          { "name": "insideWiring", "label": "Inside wiring/extensions needed from the DMARC?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "billingEntity", "label": "Is this for a single entity or consolidated global billing?", "type": "radio-group", "options": ["Single Entity", "Consolidated Global"], "defaultValue": "Single Entity" }
        ]
      }
    ]
  },
  "VoIP Solutions": {
    "title": "Enterprise UCaaS Discovery Wizard",
    "description": "Establish high-fidelity requirements for unified communications, collaboration, and voice services.",
    "steps": [
      {
        "id": "geospatial",
        "title": "1. Geospatial & Presence Anchor",
        "questions": [
          { "name": "addressStreet", "label": "Physical Street Address?", "type": "text" },
          { "name": "addressCity", "label": "City?", "type": "text" },
          { "name": "addressState", "label": "State?", "type": "text" },
          { "name": "addressZip", "label": "Zip Code?", "type": "text" },
          { "name": "userCount", "label": "Total anticipated phone users / seats?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 100 },
          { "name": "localNumbers", "label": "Do you require local numbers in multiple countries?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "features",
        "title": "2. Capabilities & Collaboration",
        "questions": [
          { "name": "mustHaveFeatures", "label": "Required platform vectors?", "type": "checkbox-group", "options": ["HD Video Conferencing", "Team Messaging", "Auto-Attendant / IVR", "Call Recording", "Transcription / AI Summaries"] },
          { "name": "mobileStrategy", "label": "Primary user interface?", "type": "radio-group", "options": ["Desktop/Mobile App focus", "Physical Desk Phones", "Softphones Only"], "defaultValue": "Desktop/Mobile App focus" },
          { "name": "smsMms", "label": "Business SMS/MMS capability required?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "integration",
        "title": "3. Ecosystem Synchronization",
        "questions": [
          { "name": "crmIntegration", "label": "Primary CRM for screen-pop and activity logging?", "type": "select", "options": ["None", "Salesforce", "HubSpot", "Zendesk", "Microsoft Dynamics", "Oracle"], "defaultValue": "None" },
          { "name": "teamsIntegration", "label": "Microsoft Teams direct routing / integration?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "apiAccess", "label": "Requirement for custom API/SDK access?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" }
        ]
      },
      {
        "id": "reliability",
        "title": "4. Resilience & Call Quality",
        "questions": [
          { "name": "redundancyNeeds", "label": "High availability requirement?", "type": "select", "options": ["Standard Cloud SLA", "Geo-Redundant", "Local Survivable Gateway"], "defaultValue": "Standard Cloud SLA" },
          { "name": "callCenterNeed", "label": "Do you require advanced Contact Center (CCaaS) features?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "e911", "label": "Do you need dynamic E911 for nomadic workers?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "Yes" }
        ]
      },
      {
        "id": "commercials",
        "title": "5. Lifecycle & Management",
        "questions": [
          { "name": "adminExperience", "label": "Desired level of administrative control?", "type": "select", "options": ["Simple Portal", "Advanced CLI / API", "Partner Managed"], "defaultValue": "Simple Portal" },
          { "name": "provisioningSpeed", "label": "Go-live timeline for first users?", "type": "select", "options": ["< 14 Days", "30-60 Days", "Planning Stage"], "defaultValue": "30-60 Days" },
          { "name": "trainingNeed", "label": "Require formal end-user training sessions?", "type": "radio-group", "options": ["Yes", "No"], "defaultValue": "No" },
          { "name": "billingPreference", "label": "Preferred invoicing frequency?", "type": "radio-group", "options": ["Monthly", "Annual Pre-pay (Discounted)"], "defaultValue": "Monthly" }
        ]
      }
    ]
  }
};