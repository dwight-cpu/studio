/**
 * Exhaustive Technical Configuration Registry.
 * Provides multi-step wizards for all 44+ technology domains.
 */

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
          { "name": "objective", "label": "Primary AI objective?", "type": "select", "options": ["Predictive Analytics", "Natural Language Processing (NLP)", "Generative AI / LLM", "Process Automation"], "defaultValue": "Generative AI / LLM" }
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
  "SD-WAN": {
    "title": "SD-WAN Strategy Wizard",
    "description": "Optimize your wide area network for performance and cost.",
    "steps": [
      {
        "id": "scale",
        "title": "Network Scale",
        "questions": [
          { "name": "sites", "label": "Total branch locations?", "type": "slider", "min": 2, "max": 1000, "step": 1, "defaultValue": 25 }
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
          { "name": "rackUnits", "label": "How many rack units (U) do you need?", "type": "slider", "min": 1, "max": 42, "step": 1, "defaultValue": 10 }
        ]
      }
    ]
  }
};
