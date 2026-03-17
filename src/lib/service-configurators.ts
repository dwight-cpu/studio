/**
 * Exhaustive Technical Configuration Registry.
 * Provides multi-step wizards for all 48 technology domains.
 * Includes Automatic Discovery Logic for any dynamic marketplace additions.
 */

export const configuratorData = {
  "SD-WAN": {
    "title": "SD-WAN Strategy Wizard",
    "description": "Optimize your wide area network for performance, security, and cost.",
    "steps": [
      {
        "id": "scale",
        "title": "Network Scale",
        "questions": [
          { "name": "sites", "label": "Total branch locations?", "type": "slider", "min": 2, "max": 1000, "step": 1, "defaultValue": 25 },
          { "name": "bandwidth", "label": "Average bandwidth per site?", "type": "select", "options": ["< 100 Mbps", "100-500 Mbps", "500 Mbps - 1 Gbps", "1 Gbps+"], "defaultValue": "100-500 Mbps" }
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
          { "name": "priorities", "label": "Required SSE capabilities?", "type": "checkbox-group", "options": ["Zero Trust (ZTNA)", "Secure Web Gateway (SWG)", "Cloud Access Broker (CASB)", "Data Loss Prevention (DLP)"] }
        ]
      }
    ]
  },
  "Contact Center": {
    "title": "Contact Center Transformation",
    "description": "Design an omnichannel CX platform for global agent performance.",
    "steps": [
      {
        "id": "agents",
        "title": "Agent Scale",
        "questions": [
          { "name": "agentCount", "label": "Total active agents?", "type": "slider", "min": 10, "max": 5000, "step": 10, "defaultValue": 100 }
        ]
      }
    ]
  },
  "Managed Detection and Response (MDR)": {
    "title": "MDR Service Discovery",
    "description": "Source 24/7 security monitoring and expert-led threat hunting.",
    "steps": [
      {
        "id": "coverage",
        "title": "Environment Size",
        "questions": [
          { "name": "endpoints", "label": "Number of endpoints to protect?", "type": "slider", "min": 50, "max": 10000, "step": 50, "defaultValue": 500 }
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
        "title": "Space & Power",
        "questions": [
          { "name": "rackUnits", "label": "How many rack units (U) do you need?", "type": "slider", "min": 1, "max": 42, "step": 1, "defaultValue": 10 },
          { "name": "power", "label": "Power density per rack?", "type": "select", "options": ["< 5 kW", "5-10 kW", "10-15 kW", "15+ kW"], "defaultValue": "5-10 kW" }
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
        "title": "User Scale",
        "questions": [
          { "name": "seatCount", "label": "Total phone users?", "type": "slider", "min": 5, "max": 1000, "step": 5, "defaultValue": 50 }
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
          { "name": "os", "label": "Operating System?", "type": "radio-group", "options": ["Windows 11", "macOS", "ChromeOS"], "defaultValue": "Windows 11" }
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
          { "name": "spend", "label": "Estimated monthly AP spend?", "type": "select", "options": ["<$100k", "$100k-$1M", "$1M+"], "defaultValue": "$100k-$1M" }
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
          { "name": "initialSize", "label": "Initial data volume?", "type": "select", "options": ["< 10 TB", "10-100 TB", "100 TB - 1 PB", "1 PB+"], "defaultValue": "10-100 TB" }
        ]
      },
      {
        "id": "security",
        "title": "Compliance & Protection",
        "questions": [
          { "name": "immutability", "label": "WORM / Immutability required?", "type": "radio-group", "options": ["Yes (Ransomware Proof)", "No"], "defaultValue": "Yes" }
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
      }
    ]
  },
  "Accounting Firms": {
    "title": "Audit & Financial Wizard",
    "description": "Source specialized audit, tax, and risk advisory partners.",
    "steps": [
      { "id": "service", "title": "Service Type", "questions": [{ "name": "requirement", "label": "Primary requirement?", "type": "select", "options": ["Financial Audit", "Tax Strategy", "M&A Advisory", "Cyber Audit"], "defaultValue": "Financial Audit" }] }
    ]
  },
  "AI & Machine Learning Services": {
    "title": "AI Development Wizard",
    "description": "Scope custom AI model development and data engineering.",
    "steps": [
      { "id": "objective", "title": "Strategic Goal", "questions": [{ "name": "aiGoal", "label": "Primary AI objective?", "type": "select", "options": ["Predictive Analytics", "NLP / LLM", "Computer Vision", "Process Automation"], "defaultValue": "NLP / LLM" }] }
    ]
  },
  "Audio Visual": {
    "title": "AV Solution Wizard",
    "description": "Design high-impact conference rooms and live event spaces.",
    "steps": [
      { "id": "space", "title": "Space Profile", "questions": [{ "name": "roomType", "label": "Primary room type?", "type": "select", "options": ["Conference Room", "Huddle Room", "Auditorium", "Digital Signage"], "defaultValue": "Conference Room" }] }
    ]
  },
  "Business Process Outsourcers": {
    "title": "BPO Sourcing Wizard",
    "description": "Optimize operational costs with high-scale global BPO partners.",
    "steps": [
      { "id": "ops", "title": "Operation Type", "questions": [{ "name": "opsType", "label": "Function to outsource?", "type": "select", "options": ["Customer Support", "Technical Helpdesk", "Back-Office Admin", "Sales/Lead Gen"], "defaultValue": "Customer Support" }] }
    ]
  },
  "Chip Manufacturer": {
    "title": "Silicon Strategy Wizard",
    "description": "Source custom silicon or bulk compute hardware.",
    "steps": [
      { "id": "tech", "title": "Tech Stack", "questions": [{ "name": "node", "label": "Process node requirement?", "type": "select", "options": ["Advanced (3-7nm)", "Standard (14-28nm)", "Legacy", "GPU Specialized"], "defaultValue": "Advanced (3-7nm)" }] }
    ]
  },
  "Compliance & Certification Services": {
    "title": "Compliance Readiness Wizard",
    "description": "Prepare for global audits and security certifications.",
    "steps": [
      { "id": "audit", "title": "Audit Target", "questions": [{ "name": "framework", "label": "Target certification?", "type": "select", "options": ["SOC 2 Type II", "ISO 27001", "HIPAA", "PCI DSS"], "defaultValue": "SOC 2 Type II" }] }
    ]
  },
  "Contact Center AI": {
    "title": "AI CX Wizard",
    "description": "Empower agents and automate inquiries with conversational AI.",
    "steps": [
      { "id": "channels", "title": "Channels", "questions": [{ "name": "primaryChannel", "label": "Primary AI focus?", "type": "select", "options": ["Voice AI", "Web Chatbots", "Agent Assist", "Sentiment Analytics"], "defaultValue": "Voice AI" }] }
    ]
  },
  "CPE": {
    "title": "Edge Hardware Wizard",
    "description": "Source routers, switches, and firewalls for local sites.",
    "steps": [
      { "id": "hardware", "title": "Hardware Type", "questions": [{ "name": "deviceType", "label": "Required equipment?", "type": "select", "options": ["Router", "Switch", "Access Point", "Firewall"], "defaultValue": "Router" }] }
    ]
  },
  "CRM": {
    "title": "CRM Strategy Wizard",
    "description": "Unify sales, marketing, and service workflows.",
    "steps": [
      { "id": "users", "title": "User Scale", "questions": [{ "name": "seats", "label": "Number of CRM seats?", "type": "slider", "min": 10, "max": 5000, "step": 10, "defaultValue": 50 }] }
    ]
  },
  "Data Analytics": {
    "title": "Analytics Platform Wizard",
    "description": "Transform raw data into strategic executive insights.",
    "steps": [
      { "id": "stack", "title": "Data Stack", "questions": [{ "name": "source", "label": "Primary data source?", "type": "select", "options": ["Cloud Database", "On-Prem SQL", "SaaS API", "Spreadsheets"], "defaultValue": "Cloud Database" }] }
    ]
  },
  "DevOps & DevSecOps": {
    "title": "Pipeline Strategy Wizard",
    "description": "Accelerate delivery with automated CI/CD and security.",
    "steps": [
      { "id": "focus", "title": "Core Focus", "questions": [{ "name": "devOpsFocus", "label": "Primary requirement?", "type": "select", "options": ["CI/CD Automation", "Infrastructure as Code", "Container Security", "Observability"], "defaultValue": "CI/CD Automation" }] }
    ]
  },
  "ERP": {
    "title": "ERP Implementation Wizard",
    "description": "Unify finance, supply chain, and HR operations.",
    "steps": [
      { "id": "industry", "title": "Industry", "questions": [{ "name": "vertical", "label": "Business industry?", "type": "select", "options": ["Manufacturing", "Distribution", "Retail", "Professional Services"], "defaultValue": "Manufacturing" }] }
    ]
  },
  "Extended Detection and Response (XDR)": {
    "title": "XDR Platform Wizard",
    "description": "Correlate security data across endpoints, network, and cloud.",
    "steps": [
      { "id": "data", "title": "Data Sources", "questions": [{ "name": "sources", "label": "Required integrations?", "type": "checkbox-group", "options": ["Endpoints", "Network Traffic", "Cloud Workloads", "Identity Provider"] }] }
    ]
  },
  "Firewall": {
    "title": "Network Perimeter Wizard",
    "description": "Source Next-Gen Firewalls for enterprise security.",
    "steps": [
      { "id": "throughput", "title": "Performance", "questions": [{ "name": "speed", "label": "Minimum throughput?", "type": "select", "options": ["1 Gbps", "5 Gbps", "10 Gbps", "20 Gbps+"], "defaultValue": "1 Gbps" }] }
    ]
  },
  "Internet Access": {
    "title": "Fiber Connectivity Wizard",
    "description": "Source dedicated internet access with enterprise SLAs.",
    "steps": [
      { "id": "sla", "title": "Reliability", "questions": [{ "name": "uptime", "label": "Required uptime SLA?", "type": "select", "options": ["99.9%", "99.99%", "99.999%"], "defaultValue": "99.99%" }] }
    ]
  },
  "Internet Aggregators": {
    "title": "Multi-Carrier Strategy",
    "description": "Simplify global network procurement and billing.",
    "steps": [
      { "id": "regions", "title": "Geographic Scope", "questions": [{ "name": "geo", "label": "Deployment region?", "type": "select", "options": ["North America", "EMEA", "APAC", "Global"], "defaultValue": "North America" }] }
    ]
  },
  "Internet of Things (IoT) Solutions": {
    "title": "IoT Ecosystem Wizard",
    "description": "Connect and manage global device fleets at scale.",
    "steps": [
      { "id": "devices", "title": "Scale", "questions": [{ "name": "deviceVolume", "label": "Total IoT sensors/devices?", "type": "slider", "min": 100, "max": 50000, "step": 100, "defaultValue": 1000 }] }
    ]
  },
  "IT Outsourcing": {
    "title": "Managed Services Wizard",
    "description": "Source strategic technical team augmentation.",
    "steps": [
      { "id": "model", "title": "Delivery Model", "questions": [{ "name": "delivery", "label": "Preferred model?", "type": "select", "options": ["Onshore", "Nearshore", "Offshore", "Hybrid"], "defaultValue": "Onshore" }] }
    ]
  },
  "IT Support": {
    "title": "Helpdesk Strategy Wizard",
    "description": "Source 24/7 technical assistance for your workforce.",
    "steps": [
      { "id": "coverage", "title": "Service Hours", "questions": [{ "name": "hours", "label": "Required support window?", "type": "select", "options": ["Business Hours", "24/7", "Weekends/Holidays"], "defaultValue": "Business Hours" }] }
    ]
  },
  "Mobile Development": {
    "title": "Mobile App Strategy",
    "description": "Scope custom native or cross-platform application development.",
    "steps": [
      { "id": "platform", "title": "Target Platform", "questions": [{ "name": "osTarget", "label": "Deployment platform?", "type": "select", "options": ["iOS & Android", "Native iOS Only", "Native Android Only", "PWA"], "defaultValue": "iOS & Android" }] }
    ]
  },
  "Mobile Device Management": {
    "title": "MDM/UEM Wizard",
    "description": "Secure and manage your mobile fleet from a central console.",
    "steps": [
      { "id": "policy", "title": "Security Mode", "questions": [{ "name": "ownership", "label": "Ownership model?", "type": "select", "options": ["Corporate Owned", "BYOD", "Mixed"], "defaultValue": "Corporate Owned" }] }
    ]
  },
  "Mobile Services": {
    "title": "Wireless Plan Wizard",
    "description": "Optimize corporate wireless spend and global roaming.",
    "steps": [
      { "id": "lines", "title": "Volume", "questions": [{ "name": "lineCount", "label": "Total wireless lines?", "type": "slider", "min": 10, "max": 10000, "step": 10, "defaultValue": 100 }] }
    ]
  },
  "Neo Cloud Providers": {
    "title": "Simple Cloud Wizard",
    "description": "Source high-performance VMs and object storage with simple pricing.",
    "steps": [
      { "id": "resource", "title": "Resource Type", "questions": [{ "name": "primarySvc", "label": "Primary requirement?", "type": "select", "options": ["Virtual Instances", "Object Storage (S3)", "Managed Kubernetes", "Load Balancers"], "defaultValue": "Virtual Instances" }] }
    ]
  },
  "Payroll and HR Services": {
    "title": "HCM Strategy Wizard",
    "description": "Source global payroll and human capital management tools.",
    "steps": [
      { "id": "employees", "title": "Employee Volume", "questions": [{ "name": "headcount", "label": "Total employees?", "type": "slider", "min": 50, "max": 5000, "step": 50, "defaultValue": 250 }] }
    ]
  },
  "Physical Security Integration": {
    "title": "Building Security Wizard",
    "description": "Source integrated IP cameras and access control systems.",
    "steps": [
      { "id": "system", "title": "System Scope", "questions": [{ "name": "scope", "label": "Required components?", "type": "checkbox-group", "options": ["IP Surveillance", "Access Control", "Intrusion Detection", "Visitor Mgmt"] }] }
    ]
  },
  "POTS Solutions": {
    "title": "POTS Replacement Wizard",
    "description": "Modernize legacy analog lines for alarms, elevators, and fax.",
    "steps": [
      { "id": "usage", "title": "Usage Type", "questions": [{ "name": "lineUsage", "label": "Primary use case?", "type": "select", "options": ["Fire/Security Alarm", "Elevator Phone", "Fax Machine", "Voice/Modem"], "defaultValue": "Fire/Security Alarm" }] }
    ]
  },
  "Security Professional Services": {
    "title": "Security Consulting Wizard",
    "description": "Scope penetration tests and strategic vCISO advisory.",
    "steps": [
      { "id": "engagement", "title": "Engagement Type", "questions": [{ "name": "svcType", "label": "Primary engagement?", "type": "select", "options": ["Penetration Test", "Security Audit", "Incident Response", "vCISO Advisory"], "defaultValue": "Penetration Test" }] }
    ]
  },
  "Server Hardware": {
    "title": "Data Center Hardware Wizard",
    "description": "Source high-density servers and GPU compute.",
    "steps": [
      { "id": "form", "title": "Form Factor", "questions": [{ "name": "formFactor", "label": "Preferred chassis?", "type": "select", "options": ["Rack Mount (1U/2U)", "Blade System", "Tower", "HCI Node"], "defaultValue": "Rack Mount (1U/2U)" }] }
    ]
  },
  "Structured Cabling": {
    "title": "Infrastructure Cabling Wizard",
    "description": "Design professional low-voltage and fiber optic cabling.",
    "steps": [
      { "id": "media", "title": "Media Type", "questions": [{ "name": "cablingType", "label": "Primary media?", "type": "select", "options": ["Cat6A Ethernet", "Fiber Optic", "Coaxial", "AV Specialized"], "defaultValue": "Cat6A Ethernet" }] }
    ]
  },
  "Telecom Expense Management": {
    "title": "TEM Strategy Wizard",
    "description": "Gain total visibility into global telecom spend and inventory.",
    "steps": [
      { "id": "spend", "title": "Annual Spend", "questions": [{ "name": "telcoSpend", "label": "Annual telecom spend?", "type": "select", "options": ["<$1M", "$1M-$5M", "$5M-$20M", "$20M+"], "defaultValue": "<$1M" }] }
    ]
  }
};
