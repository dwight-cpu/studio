
'use client';

import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, PlusCircle, Link as LinkIcon } from 'lucide-react';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ContractDialog } from "./components/contract-dialog";
import { useToast } from "@/hooks/use-toast";

// Mock data for cart items
const initialCartItems: CartItem[] = [];

type CartItem = {
    id: string;
    name: string;
    provider: string;
    price: number;
    quantity: number;
    imageUrl: string;
    imageHint: string;
}

type ToastInfo = {
    title: string;
    description: string;
};

// Gartner Magic Quadrant Inspired Mock Data
const highestRatedProviders = [
    {
        categoryName: "SD-WAN",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', price: 150, imageUrl: 'https://picsum.photos/seed/cisco/100/100', imageHint: 'network router' },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', price: 130, imageUrl: 'https://picsum.photos/seed/fortinet/100/100', imageHint: 'firewall security' },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', price: 160, imageUrl: 'https://picsum.photos/seed/paloalto/100/100', imageHint: 'network security' },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', price: 145, imageUrl: 'https://picsum.photos/seed/vmware/100/100', imageHint: 'cloud networking' },
            { id: 'sdwan-versa', name: 'Versa Networks', url: 'https://versa-networks.com/', price: 140, imageUrl: 'https://picsum.photos/seed/versa/100/100', imageHint: 'secure network' },
            { id: 'sdwan-hpe', name: 'HPE (Aruba)', url: 'https://www.arubanetworks.com/solutions/sd-wan/', price: 155, imageUrl: 'https://picsum.photos/seed/hpe/100/100', imageHint: 'enterprise networking' },
            { id: 'sdwan-aryaka', name: 'Aryaka', url: 'https://www.aryaka.com/', price: 165, imageUrl: 'https://picsum.photos/seed/aryaka/100/100', imageHint: 'global sdwan' },
            { id: 'sdwan-juniper', name: 'Juniper Networks', url: 'https://www.juniper.net/us/en/solutions/sd-wan.html', price: 152, imageUrl: 'https://picsum.photos/seed/juniper/100/100', imageHint: 'ai networking' },
            { id: 'sdwan-citrix', name: 'Citrix', url: 'https://www.citrix.com/products/citrix-sd-wan/', price: 148, imageUrl: 'https://picsum.photos/seed/citrix/100/100', imageHint: 'application delivery' },
            { id: 'sdwan-riverbed', name: 'Riverbed', url: 'https://www.riverbed.com/products/steelconnect-sd-wan/', price: 158, imageUrl: 'https://picsum.photos/seed/riverbed/100/100', imageHint: 'network performance' },
            { id: 'sdwan-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/product/next-generation-firewall/sd-wan', price: 154, imageUrl: 'https://picsum.photos/seed/forcepoint-sdwan/100/100', imageHint: 'data-first security' },
            { id: 'sdwan-barracuda', name: 'Barracuda', url: 'https://www.barracuda.com/products/cloudgenfirewall', price: 125, imageUrl: 'https://picsum.photos/seed/barracuda-sdwan/100/100', imageHint: 'email security' },
            { id: 'sdwan-peplink', name: 'Peplink', url: 'https://www.peplink.com/technology/speedfusion-sd-wan/', price: 135, imageUrl: 'https://picsum.photos/seed/peplink-sdwan/100/100', imageHint: 'unbreakable connectivity' },
            { id: 'sdwan-cradlepoint', name: 'Cradlepoint', url: 'https://cradlepoint.com/products/sd-wan/', price: 142, imageUrl: 'https://picsum.photos/seed/cradlepoint/100/100', imageHint: 'wireless wan' },
            { id: 'sdwan-open-systems', name: 'Open Systems', url: 'https://www.open-systems.com/sase/sd-wan/', price: 148, imageUrl: 'https://picsum.photos/seed/opensystems/100/100', imageHint: 'secure sase' },
            { id: 'sdwan-masergy', name: 'Masergy', url: 'https://www.masergy.com/sd-wan/', price: 162, imageUrl: 'https://picsum.photos/seed/masergy/100/100', imageHint: 'managed sdwan' },
            { id: 'sdwan-comcast-business-activecore', name: 'Comcast Business ActiveCore', url: 'https://business.comcast.com/enterprise/products-services/activecore-sddc-platform/sd-wan', price: 140, imageUrl: 'https://picsum.photos/seed/comcast-activecore/100/100', imageHint: 'enterprise network' },
            { id: 'sdwan-spectrum-enterprise-unified', name: 'Spectrum Enterprise Unified Communications', url: 'https://enterprise.spectrum.com/services/voice/unified-communications.html', price: 138, imageUrl: 'https://picsum.photos/seed/spectrum-uc/100/100', imageHint: 'business communication' },
            { id: 'sdwan-gtt', name: 'GTT', url: 'https://www.gtt.net/us-en/services/wide-area-networking/sd-wan', price: 145, imageUrl: 'https://picsum.photos/seed/gtt-sdwan/100/100', imageHint: 'global networking' },
        ]
    },
    {
        categoryName: "Data Center Services",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', price: 5000, imageUrl: 'https://picsum.photos/seed/equinix/100/100', imageHint: 'server racks' },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', price: 4800, imageUrl: 'https://picsum.photos/seed/digitalrealty/100/100', imageHint: 'data center' },
            { id: 'dc-ntt', name: 'NTT', url: 'https://services.global.ntt/en-us/services-and-products/data-center-services', price: 5200, imageUrl: 'https://picsum.photos/seed/ntt/100/100', imageHint: 'global network' },
            { id: 'dc-cyxtera', name: 'Cyxtera', url: 'https://www.cyxtera.com/', price: 4900, imageUrl: 'https://picsum.photos/seed/cyxtera/100/100', imageHint: 'colocation services' },
            { id: 'dc-cyrusone', name: 'CyrusOne', url: 'https://cyrusone.com/', price: 5100, imageUrl: 'https://picsum.photos/seed/cyrusone/100/100', imageHint: 'hybrid cloud' },
            { id: 'dc-coresite', name: 'Coresite', url: 'https://www.coresite.com/', price: 5150, imageUrl: 'https://picsum.photos/seed/coresite/100/100', imageHint: 'interconnection' },
            { id: 'dc-qts', name: 'QTS', url: 'https://www.qtsdatacenters.com/', price: 5050, imageUrl: 'https://picsum.photos/seed/qts/100/100', imageHint: 'mega data' },
            { id: 'dc-flexential', name: 'Flexential', url: 'https://www.flexential.com/', price: 4950, imageUrl: 'https://picsum.photos/seed/flexential/100/100', imageHint: 'flexible data' },
            { id: 'dc-iron-mountain', name: 'Iron Mountain', url: 'https://www.ironmountain.com/data-centers', price: 5250, imageUrl: 'https://picsum.photos/seed/ironmountain/100/100', imageHint: 'secure data' },
            { id: 'dc-switch', name: 'Switch', url: 'https://www.switch.com/', price: 5300, imageUrl: 'https://picsum.photos/seed/switch-dc/100/100', imageHint: 'exascale data' },
            { id: 'dc-cologix', name: 'Cologix', url: 'https://www.cologix.com/', price: 4980, imageUrl: 'https://picsum.photos/seed/cologix-dc/100/100', imageHint: 'network-neutral' },
            { id: 'dc-vantage', name: 'Vantage Data Centers', url: 'https://vantage-dc.com/', price: 5120, imageUrl: 'https://picsum.photos/seed/vantage-dc/100/100', imageHint: 'sustainable data' },
            { id: 'dc-global-switch', name: 'Global Switch', url: 'https://www.globalswitch.com/', price: 5180, imageUrl: 'https://picsum.photos/seed/globalswitch/100/100', imageHint: 'carrier-neutral' },
            { id: 'dc-edgeconnex', name: 'EdgeConneX', url: 'https://www.edgeconnex.com/', price: 5220, imageUrl: 'https://picsum.photos/seed/edgeconnex/100/100', imageHint: 'edge data' },
            { id: 'dc-data-foundry', name: 'Data Foundry', url: 'https://www.datafoundry.com/', price: 5080, imageUrl: 'https://picsum.photos/seed/datafoundry/100/100', imageHint: 'custom data' },
            { id: 'dc-tierpoint', name: 'TierPoint', url: 'https://www.tierpoint.com/', price: 5020, imageUrl: 'https://picsum.photos/seed/tierpoint/100/100', imageHint: 'hybrid it' },
            { id: 'dc-sungard', name: 'Sungard AS', url: 'https://www.sungardas.com/', price: 5280, imageUrl: 'https://picsum.photos/seed/sungard/100/100', imageHint: 'disaster recovery' },
            { id: 'dc-rackspace', name: 'Rackspace', url: 'https://www.rackspace.com/', price: 5350, imageUrl: 'https://picsum.photos/seed/rackspace/100/100', imageHint: 'managed hosting' },
            { id: 'dc-phoenixnap', name: 'PhoenixNAP', url: 'https://phoenixnap.com/', price: 4850, imageUrl: 'https://picsum.photos/seed/phoenixnap/100/100', imageHint: 'cloud infrastructure' },
            { id: 'dc-internap', name: 'Internap', url: 'https://www.inap.com/data-center-services/', price: 4920, imageUrl: 'https://picsum.photos/seed/internap/100/100', imageHint: 'bare metal' },
            { id: 'dc-he', name: 'Hurricane Electric', url: 'https://he.net/data_centers.html', price: 4750, imageUrl: 'https://picsum.photos/seed/he-dc/100/100', imageHint: 'ipv6 network' },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', price: 1000, imageUrl: 'https://picsum.photos/seed/aws/100/100', imageHint: 'cloud infrastructure' },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', price: 1100, imageUrl: 'https://picsum.photos/seed/azure/100/100', imageHint: 'cloud platform' },
            { id: 'cloud-gcp', name: 'Google Cloud', url: 'https://cloud.google.com/', price: 1050, imageUrl: 'https://picsum.photos/seed/gcp/100/100', imageHint: 'cloud services' },
            { id: 'cloud-oracle', name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud/', price: 950, imageUrl: 'https://picsum.photos/seed/oracle/100/100', imageHint: 'cloud database' },
            { id: 'cloud-ibm', name: 'IBM Cloud', url: 'https://www.ibm.com/cloud', price: 980, imageUrl: 'https://picsum.photos/seed/ibm/100/100', imageHint: 'enterprise cloud' },
            { id: 'cloud-alibaba', name: 'Alibaba Cloud', url: 'https://www.alibabacloud.com/', price: 900, imageUrl: 'https://picsum.photos/seed/alibaba/100/100', imageHint: 'asia cloud' },
            { id: 'cloud-digitalocean', name: 'DigitalOcean', url: 'https://www.digitalocean.com/', price: 880, imageUrl: 'https://picsum.photos/seed/digitalocean/100/100', imageHint: 'developer cloud' },
            { id: 'cloud-linode', name: 'Linode', url: 'https://www.linode.com/', price: 890, imageUrl: 'https://picsum.photos/seed/linode/100/100', imageHint: 'simple cloud' },
            { id: 'cloud-vultr', name: 'Vultr', url: 'https://www.vultr.com/', price: 870, imageUrl: 'https://picsum.photos/seed/vultr/100/100', imageHint: 'performance cloud' },
            { id: 'cloud-tencent', name: 'Tencent Cloud', url: 'https://www.tencentcloud.com/intl', price: 910, imageUrl: 'https://picsum.photos/seed/tencent-cloud/100/100', imageHint: 'china cloud' },
            { id: 'cloud-ovh', name: 'OVHcloud', url: 'https://www.ovhcloud.com/en/', price: 850, imageUrl: 'https://picsum.photos/seed/ovh-cloud/100/100', imageHint: 'european cloud' },
            { id: 'cloud-hetzner', name: 'Hetzner', url: 'https://www.hetzner.com/cloud', price: 860, imageUrl: 'https://picsum.photos/seed/hetzner-cloud/100/100', imageHint: 'affordable cloud' },
            { id: 'cloud-upcloud', name: 'UpCloud', url: 'https://upcloud.com/', price: 875, imageUrl: 'https://picsum.photos/seed/upcloud/100/100', imageHint: 'fastest cloud' },
            { id: 'cloud-kamatera', name: 'Kamatera', url: 'https://www.kamatera.com/', price: 865, imageUrl: 'https://picsum.photos/seed/kamatera/100/100', imageHint: 'flexible cloud' },
            { id: 'cloud-hostwinds', name: 'Hostwinds', url: 'https://www.hostwinds.com/cloud', price: 855, imageUrl: 'https://picsum.photos/seed/hostwinds/100/100', imageHint: 'managed cloud' },
            { id: 'cloud-scaleway', name: 'Scaleway', url: 'https://www.scaleway.com/en/', price: 840, imageUrl: 'https://picsum.photos/seed/scaleway/100/100', imageHint: 'multi-cloud' },
            { id: 'cloud-interoute', name: 'Interoute', url: 'https://www.interoute.com/', price: 1150, imageUrl: 'https://picsum.photos/seed/interoute/100/100', imageHint: 'global cloud' },
            { id: 'cloud-rackspace-cloud', name: 'Rackspace', url: 'https://www.rackspace.com/cloud', price: 1200, imageUrl: 'https://picsum.photos/seed/rackspacecloud/100/100', imageHint: 'managed cloud' },
            { id: 'cloud-heroku', name: 'Heroku', url: 'https://www.heroku.com/', price: 7, imageUrl: 'https://picsum.photos/seed/heroku/100/100', imageHint: 'paas platform' },
            { id: 'cloud-platformsh', name: 'Platform.sh', url: 'https://platform.sh/', price: 10, imageUrl: 'https://picsum.photos/seed/platformsh/100/100', imageHint: 'devops platform' },
            { id: 'cloud-render', name: 'Render', url: 'https://render.com/', price: 0, imageUrl: 'https://picsum.photos/seed/render/100/100', imageHint: 'cloud hosting' },
        ]
    },
    {
        categoryName: "Dedicated Internet Access",
        providers: [
            { id: 'dia-att', name: 'AT&T', url: 'https://www.business.att.com/products/att-dedicated-internet.html', price: 600, imageUrl: 'https://picsum.photos/seed/att/100/100', imageHint: 'internet connection' },
            { id: 'dia-verizon', name: 'Verizon', url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', price: 650, imageUrl: 'https://picsum.photos/seed/verizon/100/100', imageHint: 'fiber optic' },
            { id: 'dia-lumen', name: 'Lumen', url: 'https://www.lumen.com/en-us/internet/dedicated-internet-access.html', price: 580, imageUrl: 'https://picsum.photos/seed/lumen/100/100', imageHint: 'business internet' },
            { id: 'dia-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet/dedicated-internet', price: 590, imageUrl: 'https://picsum.photos/seed/comcastdia/100/100', imageHint: 'enterprise internet' },
            { id: 'dia-cox', name: 'Cox Business', url: 'https://www.cox.com/business/internet/dedicated-internet.html', price: 570, imageUrl: 'https://picsum.photos/seed/cox/100/100', imageHint: 'fiber internet' },
            { id: 'dia-zayo', name: 'Zayo', url: 'https://www.zayo.com/products/dedicated-internet-access/', price: 620, imageUrl: 'https://picsum.photos/seed/zayo/100/100', imageHint: 'dark fiber' },
            { id: 'dia-crown-castle', name: 'Crown Castle', url: 'https://www.crowncastle.com/fiber-services/dedicated-internet-access', price: 630, imageUrl: 'https://picsum.photos/seed/crowncastle/100/100', imageHint: 'fiber infrastructure' },
            { id: 'dia-altice', name: 'Altice Business', url: 'https://www.alticebusiness.com/products/business-fiber-internet', price: 560, imageUrl: 'https://picsum.photos/seed/altice/100/100', imageHint: 'business solutions' },
            { id: 'dia-cogent', name: 'Cogent', url: 'https://www.cogentco.com/en/services/internet-access', price: 550, imageUrl: 'https://picsum.photos/seed/cogent/100/100', imageHint: 'global isp' },
            { id: 'dia-spectrum', name: 'Spectrum Enterprise', url: 'https://enterprise.spectrum.com/services/internet-access/fiber-internet-access.html', price: 595, imageUrl: 'https://picsum.photos/seed/spectrum-dia/100/100', imageHint: 'enterprise fiber' },
            { id: 'dia-windstream', name: 'Windstream Enterprise', url: 'https://www.windstreamenterprise.com/products/dedicated-internet-access/', price: 585, imageUrl: 'https://picsum.photos/seed/windstream-dia/100/100', imageHint: 'managed network' },
            { id: 'dia-gtt', name: 'GTT', url: 'https://www.gtt.net/us-en/services/internet/dedicated-internet-access', price: 610, imageUrl: 'https://picsum.photos/seed/gtt-dia/100/100', imageHint: 'cloud networking' },
            { id: 'dia-frontier', name: 'Frontier', url: 'https://business.frontier.com/products-services/internet-services/dedicated-internet', price: 575, imageUrl: 'https://picsum.photos/seed/frontier-dia/100/100', imageHint: 'dedicated fiber' },
            { id: 'dia-consolidated', name: 'Consolidated Communications', url: 'https://www.consolidated.com/business/internet/dedicated-internet-access', price: 588, imageUrl: 'https://picsum.photos/seed/consolidated/100/100', imageHint: 'business fiber' },
            { id: 'dia-firstlight', name: 'FirstLight', url: 'https://www.firstlight.net/products/internet/dedicated-internet-access/', price: 605, imageUrl: 'https://picsum.photos/seed/firstlight/100/100', imageHint: 'northeast fiber' },
            { id: 'dia-telia', name: 'Telia Carrier', url: 'https://www.teliacarrier.com/our-services/internet-services/dedicated-internet-access.html', price: 640, imageUrl: 'https://picsum.photos/seed/teliacarrier/100/100', imageHint: 'global backbone' },
            { id: 'dia-seaborn', name: 'Seaborn Networks', url: 'https://seabornnetworks.com/services/ip-services/', price: 615, imageUrl: 'https://picsum.photos/seed/seaborn/100/100', imageHint: 'subsea cable' },
            { id: 'dia-colt', name: 'Colt', url: 'https://www.colt.net/product/ip-access/', price: 625, imageUrl: 'https://picsum.photos/seed/colt/100/100', imageHint: 'high bandwidth' },
            { id: 'dia-he', name: 'Hurricane Electric', url: 'https://he.net/', price: 540, imageUrl: 'https://picsum.photos/seed/he-dia/100/100', imageHint: 'ipv6 internet' },
            { id: 'dia-pccw', name: 'PCCW Global', url: 'https://www.pccwglobal.com/internet-services/dedicated-internet-access', price: 660, imageUrl: 'https://picsum.photos/seed/pccw-dia/100/100', imageHint: 'global connectivity' },
            { id: 'dia-telstra', name: 'Telstra', url: 'https://www.telstra.com.au/business-enterprise/internet/dedicated-internet', price: 655, imageUrl: 'https://picsum.photos/seed/telstra-dia/100/100', imageHint: 'australian internet' },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', price: 100, imageUrl: 'https://picsum.photos/seed/comcast/100/100', imageHint: 'broadband modem' },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', price: 50, imageUrl: 'https://picsum.photos/seed/tmobile/100/100', imageHint: '5g tower' },
            { id: 'bband-verizon', name: 'Verizon Business', url: 'https://www.verizon.com/business/products/networks/internet/', price: 90, imageUrl: 'https://picsum.photos/seed/verizonbiz/100/100', imageHint: 'fios internet' },
            { id: 'bband-att', name: 'AT&T Business', url: 'https://www.business.att.com/products/internet.html', price: 95, imageUrl: 'https://picsum.photos/seed/attbiz/100/100', imageHint: 'business fiber' },
            { id: 'bband-spectrum', name: 'Spectrum Business', url: 'https://www.spectrum.com/business/internet', price: 85, imageUrl: 'https://picsum.photos/seed/spectrum/100/100', imageHint: 'cable internet' },
            { id: 'bband-cox', name: 'Cox Business', url: 'https://www.cox.com/business/internet.html', price: 88, imageUrl: 'https://picsum.photos/seed/cox-bband/100/100', imageHint: 'fast internet' },
            { id: 'fwa-uscellular', name: 'UScellular Business', url: 'https://www.uscellular.com/business/solutions/internet-services/fixed-wireless-internet', price: 55, imageUrl: 'https://picsum.photos/seed/uscellular/100/100', imageHint: 'wireless network' },
            { id: 'bband-frontier', name: 'Frontier Business', url: 'https://business.frontier.com/internet', price: 92, imageUrl: 'https://picsum.photos/seed/frontier/100/100', imageHint: 'fiber connection' },
            { id: 'bband-google', name: 'Google Fiber', url: 'https://fiber.google.com/business/', price: 100, imageUrl: 'https://picsum.photos/seed/google-fiber/100/100', imageHint: 'gigabit internet' },
            { id: 'fwa-starlink', name: 'Starlink Business', url: 'https://www.starlink.com/business', price: 250, imageUrl: 'https://picsum.photos/seed/starlink-biz/100/100', imageHint: 'satellite internet' },
            { id: 'bband-centurylink', name: 'CenturyLink Business', url: 'https://www.centurylink.com/business/internet.html', price: 80, imageUrl: 'https://picsum.photos/seed/centurylink-biz/100/100', imageHint: 'dsl internet' },
            { id: 'bband-optimum', name: 'Optimum Business', url: 'https://www.optimum.com/business/internet', price: 89, imageUrl: 'https://picsum.photos/seed/optimum-biz/100/100', imageHint: 'fiber business' },
            { id: 'bband-viasat', name: 'Viasat Business', url: 'https://www.viasat.com/business/', price: 175, imageUrl: 'https://picsum.photos/seed/viasat-biz/100/100', imageHint: 'satellite isp' },
            { id: 'fwa-metronet', name: 'Metronet Business', url: 'https://www.metronet.com/business-home', price: 99, imageUrl: 'https://picsum.photos/seed/metronet-biz/100/100', imageHint: '100% fiber' },
            { id: 'fwa-rise', name: 'Rise Broadband', url: 'https://www.risebroadband.com/business/', price: 65, imageUrl: 'https://picsum.photos/seed/risebroadband/100/100', imageHint: 'rural internet' },
            { id: 'fwa-hughesnet', name: 'HughesNet Business', url: 'https://business.hughesnet.com/', price: 150, imageUrl: 'https://picsum.photos/seed/hughesnet/100/100', imageHint: 'satellite solutions' },
            { id: 'bband-wow', name: 'WOW! Business', url: 'https://www.wowforbusiness.com/internet', price: 75, imageUrl: 'https://picsum.photos/seed/wowbusiness/100/100', imageHint: 'wide open west' },
            { id: 'fwa-att-wireless', name: 'AT&T Wireless Broadband', url: 'https://www.business.att.com/products/wireless-broadband.html', price: 60, imageUrl: 'https://picsum.photos/seed/att-fwa/100/100', imageHint: '5g business' },
            { id: 'bband-suddenlink', name: 'Suddenlink Business', url: 'https://www.suddenlinkbusiness.com/internet', price: 82, imageUrl: 'https://picsum.photos/seed/suddenlink/100/100', imageHint: 'business internet' },
            { id: 'fwa-verizon-lte', name: 'Verizon LTE Business', url: 'https://www.verizon.com/business/products/networks/internet/lte-business-internet/', price: 70, imageUrl: 'https://picsum.photos/seed/verizon-lte/100/100', imageHint: 'lte internet' },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', price: 25, imageUrl: 'https://picsum.photos/seed/ringcentral/100/100', imageHint: 'office phone' },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', price: 15, imageUrl: 'https://picsum.photos/seed/msteams/100/100', imageHint: 'video conference' },
            { id: 'voip-zoom', name: 'Zoom', url: 'https://zoom.us/phonet', price: 20, imageUrl: 'https://picsum.photos/seed/zoom/100/100', imageHint: 'team collaboration' },
            { id: 'voip-cisco', name: 'Cisco Webex', url: 'https://www.webex.com/calling.html', price: 18, imageUrl: 'https://picsum.photos/seed/webex/100/100', imageHint: 'business communication' },
            { id: 'voip-8x8', name: '8x8', url: 'https://www.8x8.com/', price: 24, imageUrl: 'https://picsum.photos/seed/8x8/100/100', imageHint: 'cloud communications' },
            { id: 'voip-goto', name: 'GoTo Connect', url: 'https://www.goto.com/connect', price: 22, imageUrl: 'https://picsum.photos/seed/goto/100/100', imageHint: 'unified communications' },
            { id: 'voip-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/', price: 20, imageUrl: 'https://picsum.photos/seed/dialpad/100/100', imageHint: 'ai phone' },
            { id: 'voip-vonage', name: 'Vonage', url: 'https://www.vonage.com/unified-communications/', price: 23, imageUrl: 'https://picsum.photos/seed/vonage/100/100', imageHint: 'business voip' },
            { id: 'voip-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/', price: 21, imageUrl: 'https://picsum.photos/seed/nextiva/100/100', imageHint: 'customer platform' },
            { id: 'voip-ooma', name: 'Ooma', url: 'https://www.ooma.com/business/', price: 19, imageUrl: 'https://picsum.photos/seed/ooma/100/100', imageHint: 'small business' },
            { id: 'voip-intermedia', name: 'Intermedia', url: 'https://www.intermedia.com/products/unite', price: 26, imageUrl: 'https://picsum.photos/seed/intermedia-voip/100/100', imageHint: 'cloud voice' },
            { id: 'voip-mitel', name: 'Mitel', url: 'https://www.mitel.com/products/micloud-connect', price: 27, imageUrl: 'https://picsum.photos/seed/mitel-voip/100/100', imageHint: 'business phones' },
            { id: 'voip-sangoma', name: 'Sangoma', url: 'https://www.sangoma.com/business-phone-systems/', price: 22, imageUrl: 'https://picsum.photos/seed/sangoma-voip/100/100', imageHint: 'asterisk phone' },
            { id: 'voip-grasshopper', name: 'Grasshopper', url: 'https://grasshopper.com/', price: 28, imageUrl: 'https://picsum.photos/seed/grasshopper/100/100', imageHint: 'virtual phone' },
            { id: 'voip-aircall', name: 'Aircall', url: 'https://aircall.io/', price: 30, imageUrl: 'https://picsum.photos/seed/aircall/100/100', imageHint: 'cloud call' },
            { id: 'voip-justcall', name: 'JustCall', url: 'https://justcall.io/', price: 29, imageUrl: 'https://picsum.photos/seed/justcall/100/100', imageHint: 'phone system' },
            { id: 'voip-avaya', name: 'Avaya Cloud Office', url: 'https://www.avaya.com/en/products/ucaas/cloud-office/', price: 25, imageUrl: 'https://picsum.photos/seed/avaya/100/100', imageHint: 'contact center' },
            { id: 'voip-u-contact', name: 'U-Contact', url: 'https://www.ucontact.com/', price: 18, imageUrl: 'https://picsum.photos/seed/ucontact/100/100', imageHint: 'call center' },
            { id: 'voip-crexendo', name: 'Crexendo', url: 'https://www.crexendo.com/', price: 20, imageUrl: 'https://picsum.photos/seed/crexendo/100/100', imageHint: 'vip platform' },
            { id: 'voip-google-voice', name: 'Google Voice', url: 'https://voice.google.com/', price: 10, imageUrl: 'https://picsum.photos/seed/google-voice/100/100', imageHint: 'smart voice' },
            { id: 'voip-openphone', name: 'OpenPhone', url: 'https://www.openphone.com/', price: 13, imageUrl: 'https://picsum.photos/seed/openphone/100/100', imageHint: 'business phone' },
            { id: 'voip-3cx', name: '3CX', url: 'https://www.3cx.com/', price: 0, imageUrl: 'https://picsum.photos/seed/3cx/100/100', imageHint: 'ip pbx' },
        ]
    },
     {
        categoryName: "Contact Center",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', price: 100, imageUrl: 'https://picsum.photos/seed/nice/100/100', imageHint: 'customer service' },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', price: 95, imageUrl: 'https://picsum.photos/seed/genesys/100/100', imageHint: 'call center' },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', price: 90, imageUrl: 'https://picsum.photos/seed/talkdesk/100/100', imageHint: 'headset support' },
            { id: 'cc-five9', name: 'Five9', url: 'https://www.five9.com/', price: 110, imageUrl: 'https://picsum.photos/seed/five9/100/100', imageHint: 'cloud contact' },
            { id: 'cc-uipath', name: 'UiPath', url: 'https://www.uipath.com/solutions/contact-center', price: 105, imageUrl: 'https://picsum.photos/seed/uipath/100/100', imageHint: 'automation robot' },
            { id: 'cc-amazon', name: 'Amazon Connect', url: 'https://aws.amazon.com/connect/', price: 80, imageUrl: 'https://picsum.photos/seed/amazonconnect/100/100', imageHint: 'aws service' },
            { id: 'cc-cisco', name: 'Cisco Contact Center', url: 'https://www.cisco.com/c/en/us/products/contact-center/index.html', price: 115, imageUrl: 'https://picsum.photos/seed/ciscocc/100/100', imageHint: 'enterprise contact' },
            { id: 'cc-8x8', name: '8x8 Contact Center', url: 'https://www.8x8.com/products/contact-center', price: 98, imageUrl: 'https://picsum.photos/seed/8x8cc/100/100', imageHint: 'customer engagement' },
            { id: 'cc-ringcentral', name: 'RingCentral Contact Center', url: 'https://www.ringcentral.com/contact-center/overview.html', price: 102, imageUrl: 'https://picsum.photos/seed/ringcentralcc/100/100', imageHint: 'omnichannel' },
            { id: 'cc-vonage', name: 'Vonage Contact Center', url: 'https://www.vonage.com/contact-centers/', price: 99, imageUrl: 'https://picsum.photos/seed/vonage-cc/100/100', imageHint: 'salesforce integration' },
            { id: 'cc-twilio', name: 'Twilio Flex', url: 'https://www.twilio.com/flex', price: 1, imageUrl: 'https://picsum.photos/seed/twilio-cc/100/100', imageHint: 'programmable contact' },
            { id: 'cc-zendesk', name: 'Zendesk Suite', url: 'https://www.zendesk.com/service/', price: 92, imageUrl: 'https://picsum.photos/seed/zendesk-cc/100/100', imageHint: 'support suite' },
            { id: 'cc-liveagent', name: 'LiveAgent', url: 'https://www.liveagent.com/', price: 88, imageUrl: 'https://picsum.photos/seed/liveagent/100/100', imageHint: 'help desk' },
            { id: 'cc-freshdesk', name: 'Freshdesk', url: 'https://freshdesk.com/contact-center-software', price: 85, imageUrl: 'https://picsum.photos/seed/freshdesk/100/100', imageHint: 'customer support' },
            { id: 'cc-sprinklr', name: 'Sprinklr Service', url: 'https://www.sprinklr.com/modern-care/', price: 120, imageUrl: 'https://picsum.photos/seed/sprinklr/100/100', imageHint: 'social media' },
            { id: 'cc-verint', name: 'Verint', url: 'https://www.verint.com/engagement/solutions/contact-center/', price: 112, imageUrl: 'https://picsum.photos/seed/verint/100/100', imageHint: 'workforce management' },
            { id: 'cc-content-guru', name: 'Content Guru', url: 'https://www.contentguru.com/', price: 108, imageUrl: 'https://picsum.photos/seed/contentguru/100/100', imageHint: 'storm platform' },
            { id: 'cc-aspect', name: 'Aspect', url: 'https://www.aspect.com/solutions/contact-center', price: 106, imageUrl: 'https://picsum.photos/seed/aspect/100/100', imageHint: 'cx platform' },
            { id: 'cc-aircall', name: 'Aircall', url: 'https://aircall.io/', price: 91, imageUrl: 'https://picsum.photos/seed/aircall-cc/100/100', imageHint: 'cloud call center' },
            { id: 'cc-dialpad', name: 'Dialpad', url: 'https://www.dialpad.com/contact-center/', price: 93, imageUrl: 'https://picsum.photos/seed/dialpad-cc/100/100', imageHint: 'ai contact center' },
            { id: 'cc-nextiva', name: 'Nextiva', url: 'https://www.nextiva.com/products/contact-center-software.html', price: 89, imageUrl: 'https://picsum.photos/seed/nextiva-cc/100/100', imageHint: 'contact center' },
        ]
    },
     {
        categoryName: "Cloud Security Services (SSE)",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', price: 50, imageUrl: 'https://picsum.photos/seed/zscaler/100/100', imageHint: 'cloud protection' },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', price: 55, imageUrl: 'https://picsum.photos/seed/paloaltocloud/100/100', imageHint: 'cloud firewall' },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/platform/security-service-edge', price: 48, imageUrl: 'https://picsum.photos/seed/netskope/100/100', imageHint: 'network security' },
            { id: 'cloudsec-mcafee', name: 'McAfee', url: 'https://www.mcafee.com/enterprise/en-us/products/unified-cloud-edge.html', price: 45, imageUrl: 'https://picsum.photos/seed/mcafee/100/100', imageHint: 'antivirus shield' },
            { id: 'cloudsec-cisco-umbrella', name: 'Cisco Umbrella', url: 'https://umbrella.cisco.com/', price: 52, imageUrl: 'https://picsum.photos/seed/cisco-umbrella/100/100', imageHint: 'security umbrella' },
            { id: 'cloudsec-forcepoint', name: 'Forcepoint', url: 'https://www.forcepoint.com/product/cloud-security-gateway', price: 49, imageUrl: 'https://picsum.photos/seed/forcepoint/100/100', imageHint: 'data protection' },
            { id: 'cloudsec-skyhigh', name: 'Skyhigh Security', url: 'https://www.skyhighsecurity.com/', price: 51, imageUrl: 'https://picsum.photos/seed/skyhigh/100/100', imageHint: 'cloud native' },
            { id: 'cloudsec-iboss', name: 'iboss', url: 'https://www.iboss.com/', price: 47, imageUrl: 'https://picsum.photos/seed/iboss/100/100', imageHint: 'zero trust' },
            { id: 'cloudsec-fortinet-sase', name: 'Fortinet SASE', url: 'https://www.fortinet.com/products/sase', price: 53, imageUrl: 'https://picsum.photos/seed/fortisase/100/100', imageHint: 'secure access' },
            { id: 'cloudsec-cloudflare', name: 'Cloudflare One', url: 'https://www.cloudflare.com/one/', price: 46, imageUrl: 'https://picsum.photos/seed/cloudflare-sse/100/100', imageHint: 'global network' },
            { id: 'cloudsec-proofpoint', name: 'Proofpoint', url: 'https://www.proofpoint.com/us/products/cloud-security', price: 54, imageUrl: 'https://picsum.photos/seed/proofpoint-sse/100/100', imageHint: 'people-centric security' },
            { id: 'cloudsec-broadcom', name: 'Broadcom (Symantec)', url: 'https://www.broadcom.com/products/cyber-security/network/security-service-edge', price: 56, imageUrl: 'https://picsum.photos/seed/symantec-sse/100/100', imageHint: 'endpoint security' },
            { id: 'cloudsec-lookout', name: 'Lookout', url: 'https://www.lookout.com/products/secure-service-edge', price: 50, imageUrl: 'https://picsum.photos/seed/lookout-sse/100/100', imageHint: 'mobile security' },
            { id: 'cloudsec-perimeter81', name: 'Perimeter 81', url: 'https://www.perimeter81.com/security-service-edge', price: 48, imageUrl: 'https://picsum.photos/seed/perimeter81/100/100', imageHint: 'secure network' },
            { id: 'cloudsec-wandera', name: 'Wandera', url: 'https://www.wandera.com/', price: 52, imageUrl: 'https://picsum.photos/seed/wandera/100/100', imageHint: 'cloud security' },
            { id: 'cloudsec-versa-sse', name: 'Versa SASE', url: 'https://versa-networks.com/products/sase/', price: 57, imageUrl: 'https://picsum.photos/seed/versasase/100/100', imageHint: 'converged sase' },
            { id: 'cloudsec-cato', name: 'Cato Networks', url: 'https://www.catonetworks.com/sase/', price: 58, imageUrl: 'https://picsum.photos/seed/catonetworks/100/100', imageHint: 'sase platform' },
            { id: 'cloudsec-menlo', name: 'Menlo Security', url: 'https://www.menlosecurity.com/', price: 53, imageUrl: 'https://picsum.photos/seed/menlo/100/100', imageHint: 'isolation security' },
            { id: 'cloudsec-bitglass', name: 'Bitglass', url: 'https://www.bitglass.com/', price: 49, imageUrl: 'https://picsum.photos/seed/bitglass/100/100', imageHint: 'casb security' },
            { id: 'cloudsec-encryptitan', name: 'Encryptitan', url: 'https://www.encryptitan.com/', price: 44, imageUrl: 'https://picsum.photos/seed/encryptitan/100/100', imageHint: 'data encryption' },
            { id: 'cloudsec-zohocorp', name: 'Zoho Corporation', url: 'https://www.manageengine.com/cloud-security.html', price: 42, imageUrl: 'https://picsum.photos/seed/zohocorp/100/100', imageHint: 'it management' },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        providers: [
            { id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', price: 25, imageUrl: 'https://picsum.photos/seed/crowdstrike/100/100', imageHint: 'threat detection' },
            { id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', price: 30, imageUrl: 'https://picsum.photos/seed/redcanary/100/100', imageHint: 'security monitoring' },
            { id: 'mdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/services/vigilance-mdr/', price: 28, imageUrl: 'https://picsum.photos/seed/s1-mdr/100/100', imageHint: 'endpoint security' },
            { id: 'mdr-rapid7', name: 'Rapid7', url: 'https://www.rapid7.com/services/managed-detection-and-response/', price: 32, imageUrl: 'https://picsum.photos/seed/rapid7/100/100', imageHint: 'insight platform' },
            { id: 'mdr-sophos', name: 'Sophos', url: 'https://www.sophos.com/en-us/products/managed-detection-and-response', price: 27, imageUrl: 'https://picsum.photos/seed/sophos/100/100', imageHint: 'cybersecurity' },
            { id: 'mdr-arcticwolf', name: 'Arctic Wolf', url: 'https://arcticwolf.com/solutions/managed-detection-and-response/', price: 35, imageUrl: 'https://picsum.photos/seed/arcticwolf/100/100', imageHint: 'security operations' },
            { id: 'mdr-secureworks', name: 'Secureworks', url: 'https://www.secureworks.com/products/taegis/managedxdr', price: 33, imageUrl: 'https://picsum.photos/seed/secureworks/100/100', imageHint: 'threat intelligence' },
            { id: 'mdr-bitdefender', name: 'Bitdefender', url: 'https://www.bitdefender.com/business/enterprise-products/managed-detection-response-service.html', price: 29, imageUrl: 'https://picsum.photos/seed/bitdefender/100/100', imageHint: 'endpoint protection' },
            { id: 'mdr-eset', name: 'ESET', url: 'https://www.eset.com/us/business/services/managed-detection-response/', price: 26, imageUrl: 'https://picsum.photos/seed/eset/100/100', imageHint: 'digital security' },
            { id: 'mdr-huntress', name: 'Huntress', url: 'https://www.huntress.com/managed-security-platform', price: 24, imageUrl: 'https://picsum.photos/seed/huntress-mdr/100/100', imageHint: 'threat hunting' },
            { id: 'mdr-expel', name: 'Expel', url: 'https://expel.com/what-we-do/managed-detection-and-response-mdr/', price: 34, imageUrl: 'https://picsum.photos/seed/expel-mdr/100/100', imageHint: 'transparent security' },
            { id: 'mdr-dell', name: 'Dell Technologies', url: 'https://www.dell.com/en-us/dt/services/managed-detection-and-response.htm', price: 31, imageUrl: 'https://picsum.photos/seed/dell-mdr/100/100', imageHint: 'enterprise security' },
            { id: 'mdr-cybereason-mdr', name: 'Cybereason', url: 'https://www.cybereason.com/platform/mdr', price: 31, imageUrl: 'https://picsum.photos/seed/cybereason-mdr/100/100', imageHint: 'defense platform' },
            { id: 'mdr-fireeye', name: 'FireEye', url: 'https://www.fireeye.com/solutions/managed-defense.html', price: 36, imageUrl: 'https://picsum.photos/seed/fireeye-mdr/100/100', imageHint: 'mandiant' },
            { id: 'mdr-carbonblack', name: 'VMware Carbon Black', url: 'https://www.vmware.com/products/managed-detection-and-response.html', price: 33, imageUrl: 'https://picsum.photos/seed/carbonblack/100/100', imageHint: 'cloud native' },
            { id: 'mdr-deepwatch', name: 'Deepwatch', url: 'https://www.deepwatch.com/managed-detection-response/', price: 37, imageUrl: 'https://picsum.photos/seed/deepwatch/100/100', imageHint: 'security platform' },
            { id: 'mdr-binary-defense', name: 'Binary Defense', url: 'https://www.binarydefense.com/services/managed-detection-and-response/', price: 28, imageUrl: 'https://picsum.photos/seed/binarydefense/100/100', imageHint: 'threat response' },
            { id: 'mdr-bluevoyant', name: 'BlueVoyant', url: 'https://www.bluevoyant.com/solutions/managed-detection-and-response', price: 39, imageUrl: 'https://picsum.photos/seed/bluevoyant/100/100', imageHint: 'cyber defense' },
            { id: 'mdr-alert-logic', name: 'Alert Logic', url: 'https://www.alertlogic.com/managed-detection-response-mdr/', price: 36, imageUrl: 'https://picsum.photos/seed/alertlogic/100/100', imageHint: 'threat management' },
            { id: 'mdr-criticalstart', name: 'Critical Start', url: 'https://www.criticalstart.com/our-services/managed-detection-and-response/', price: 35, imageUrl: 'https://picsum.photos/seed/criticalstart/100/100', imageHint: 'mobile soc' },
            { id: 'mdr-proficio', name: 'Proficio', url: 'https://proficio.com/managed-detection-and-response/', price: 34, imageUrl: 'https://picsum.photos/seed/proficio/100/100', imageHint: 'cybersecurity services' },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        providers: [
            { id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', price: 40, imageUrl: 'https://picsum.photos/seed/paloalto-xdr/100/100', imageHint: 'cyber defense' },
            { id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', price: 45, imageUrl: 'https://picsum.photos/seed/crowdstrike-xdr/100/100', imageHint: 'security platform' },
            { id: 'xdr-trendmicro', name: 'Trend Micro', url: 'https://www.trendmicro.com/en_us/business/products/detection-response/xdr.html', price: 38, imageUrl: 'https://picsum.photos/seed/trendmicro/100/100', imageHint: 'network analysis' },
            { id: 'xdr-microsoft', name: 'Microsoft Defender XDR', url: 'https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-defender-xdr', price: 42, imageUrl: 'https://picsum.photos/seed/ms-xdr/100/100', imageHint: 'defender shield' },
            { id: 'xdr-cisco', name: 'Cisco XDR', url: 'https://www.cisco.com/c/en/us/products/security/xdr.html', price: 48, imageUrl: 'https://picsum.photos/seed/cisco-xdr/100/100', imageHint: 'secure endpoint' },
            { id: 'xdr-fortinet', name: 'FortiXDR', url: 'https://www.fortinet.com/products/fortixdr', price: 39, imageUrl: 'https://picsum.photos/seed/fortixdr/100/100', imageHint: 'ai detection' },
            { id: 'xdr-sentinelone', name: 'SentinelOne Singularity XDR', url: 'https://www.sentinelone.com/platform/singularity-xdr/', price: 43, imageUrl: 'https://picsum.photos/seed/s1-xdr/100/100', imageHint: 'autonomous platform' },
            { id: 'xdr-cybereason', name: 'Cybereason', url: 'https://www.cybereason.com/platform/xdr', price: 41, imageUrl: 'https://picsum.photos/seed/cybereason/100/100', imageHint: 'defense platform' },
            { id: 'xdr-trellix', name: 'Trellix', url: 'https://www.trellix.com/en-us/platform/xdr.html', price: 44, imageUrl: 'https://picsum.photos/seed/trellix/100/100', imageHint: 'living security' },
            { id: 'xdr-elastic', name: 'Elastic Security', url: 'https://www.elastic.co/security/xdr', price: 37, imageUrl: 'https://picsum.photos/seed/elastic-xdr/100/100', imageHint: 'siem security' },
            { id: 'xdr-sophos', name: 'Sophos XDR', url: 'https://www.sophos.com/en-us/products/sophos-xdr', price: 41, imageUrl: 'https://picsum.photos/seed/sophos-xdr/100/100', imageHint: 'cybersecurity xdr' },
            { id: 'xdr-juniper', name: 'Juniper Connected Security', url: 'https://www.juniper.net/us/en/solutions/security/connected-security.html', price: 46, imageUrl: 'https://picsum.photos/seed/juniper-xdr/100/100', imageHint: 'threat intelligence' },
            { id: 'xdr-splunk', name: 'Splunk', url: 'https://www.splunk.com/en_us/products/splunk-enterprise-security.html', price: 49, imageUrl: 'https://picsum.photos/seed/splunk-xdr/100/100', imageHint: 'data platform' },
            { id: 'xdr-ibm-qradar', name: 'IBM QRadar XDR', url: 'https://www.ibm.com/products/qradar-xdr', price: 50, imageUrl: 'https://picsum.photos/seed/ibm-xdr/100/100', imageHint: 'security intelligence' },
            { id: 'xdr-logrhythm', name: 'LogRhythm', url: 'https://logrhythm.com/products/logrhythm-axion/', price: 47, imageUrl: 'https://picsum.photos/seed/logrhythm-xdr/100/100', imageHint: 'siem platform' },
            { id: 'xdr-exabeam', name: 'Exabeam', url: 'https://www.exabeam.com/siem/xdr/', price: 51, imageUrl: 'https://picsum.photos/seed/exabeam/100/100', imageHint: 'threat detection' },
            { id: 'xdr-devo', name: 'Devo', url: 'https://www.devo.com/platform/xdr/', price: 52, imageUrl: 'https://picsum.photos/seed/devo/100/100', imageHint: 'security data' },
            { id: 'xdr-stellar-cyber', name: 'Stellar Cyber', url: 'https://stellarcyber.ai/', price: 49, imageUrl: 'https://picsum.photos/seed/stellarcyber/100/100', imageHint: 'open xdr' },
            { id: 'xdr-reliaquest', name: 'ReliaQuest', url: 'https://www.reliaquest.com/platform/grey-matter/', price: 53, imageUrl: 'https://picsum.photos/seed/reliaquest/100/100', imageHint: 'security operations' },
            { id: 'xdr-netskope', name: 'Netskope', url: 'https://www.netskope.com/platform/newedge-xdr', price: 51, imageUrl: 'https://picsum.photos/seed/netskope-xdr/100/100', imageHint: 'cloud xdr' },
            { id: 'xdr-varonis', name: 'Varonis', url: 'https://www.varonis.com/products/data-security-platform/', price: 55, imageUrl: 'https://picsum.photos/seed/varonis/100/100', imageHint: 'data security' },
        ]
    },
];

function CommercePageContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [toastInfo, setToastInfo] = useState<ToastInfo | null>(null);
  
  useEffect(() => {
    if (toastInfo) {
      toast({
        title: toastInfo.title,
        description: toastInfo.description,
      });
      setToastInfo(null);
    }
  }, [toastInfo, toast]);

  useEffect(() => {
    const addItem = searchParams.get('addItem');
    const id = searchParams.get('id');
    const name = searchParams.get('name');
    const provider = searchParams.get('provider');
    const price = searchParams.get('price');
    const quantity = searchParams.get('quantity');

    if (addItem === 'true' && id && name && provider && price && quantity) {
        const newItem: CartItem = {
            id,
            name,
            provider,
            price: parseFloat(price),
            quantity: parseInt(quantity, 10),
            imageUrl: `https://picsum.photos/seed/${id}/100/100`,
            imageHint: 'custom service'
        };

        setCartItems(prevItems => {
            if (prevItems.find(item => item.id === newItem.id)) {
                return prevItems;
            }
             setToastInfo({
                title: "Service Added",
                description: `${newItem.name} by ${newItem.provider} has been added to your cart.`,
            });
            return [...prevItems, newItem];
        });
        
        router.replace('/commerce', {scroll: false});
    }
  }, [searchParams, router]);


  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleQuantityChange = (providerId: string, quantity: number) => {
    setQuantities(prev => ({...prev, [providerId]: quantity}));
  }

  const handleCartQuantityChange = (itemId: string, newQuantity: number) => {
    const quantity = Math.max(1, newQuantity);
    setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const handleAddToCart = (category: any, provider: any) => {
    const quantity = quantities[provider.id] || 1;
    if (quantity <= 0) return;

    const newItem = {
        id: provider.id,
        name: category.categoryName,
        provider: provider.name,
        price: provider.price || 0,
        quantity: quantity,
        imageUrl: provider.imageUrl,
        imageHint: provider.imageHint,
    };
    
    if (cartItems.find(item => item.id === newItem.id)) {
      toast({
        variant: "destructive",
        title: "Item already in cart",
        description: `${newItem.name} by ${newItem.provider} is already in your cart.`,
      })
      return;
    }
    
    setCartItems([...cartItems, newItem]);
     toast({
        title: "Service Added",
        description: `${newItem.name} by ${newItem.provider} has been added to your cart.`,
    })
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  const handleRequestSent = () => {
    setIsContractDialogOpen(false);
    toast({
        title: "Request Sent",
        description: "Your contract request has been sent to the provider(s).",
    })
  }

  return (
    <>
    <div className="flex flex-col gap-8">
       <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-lg border">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <ShoppingCart className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Commerce Space</h1>
                    <p className="text-muted-foreground mt-1">
                        Review your selected services, manage your cart, and initiate contracts with providers.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            <Image 
                src="https://picsum.photos/seed/online-shopping/800/600" 
                alt="Commerce" 
                fill 
                className="object-cover" 
                data-ai-hint="online shopping"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
                <CardTitle>Highest Rated Technology Providers</CardTitle>
                <CardDescription>Select from Gartner Magic Quadrant leaders.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {highestRatedProviders.map(category => (
                        <AccordionItem value={category.categoryName} key={category.categoryName}>
                            <AccordionTrigger className="text-lg font-medium">{category.categoryName}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4 pt-2">
                                {category.providers.map(provider => (
                                    <ProviderCard 
                                        key={provider.id} 
                                        provider={provider} 
                                        category={category}
                                        onAddToCart={handleAddToCart}
                                        quantity={quantities[provider.id] || 1}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
          </Card>
        
          <Card>
            <CardHeader>
              <CardTitle>Shopping Cart</CardTitle>
              <CardDescription>
                You have {cartItems.length} items in your cart.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Product</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead className="w-[120px]">Quantity</TableHead>
                    <TableHead className="text-right">Unit Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="rounded-md object-cover"
                          data-ai-hint={item.imageHint}
                        />
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Provider: {item.provider}</p>
                      </TableCell>
                      <TableCell>
                        <Input 
                            type="number" 
                            min="1"
                            value={item.quantity} 
                            className="w-24" 
                            onChange={(e) => handleCartQuantityChange(item.id, parseInt(e.target.value, 10))}
                        />
                      </TableCell>
                      <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                      <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveFromCart(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={() => setIsContractDialogOpen(true)} disabled={cartItems.length === 0}>Initiate Contract Documents</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
    <ContractDialog 
        isOpen={isContractDialogOpen}
        onClose={() => setIsContractDialogOpen(false)}
        cartItems={cartItems.map(ci => ({...ci}))}
        total={total}
        onSendRequest={handleRequestSent}
    />
    </>
  );
}

function ProviderCard({ provider, category, onAddToCart, quantity, onQuantityChange }: { provider: any, category: any, onAddToCart: Function, quantity: number, onQuantityChange: (id: string, q: number) => void }) {
    return (
        <Card className="flex items-center p-4 gap-4">
             <Image
                src={provider.imageUrl}
                alt={provider.name}
                width={50}
                height={50}
                className="rounded-md"
                data-ai-hint={provider.imageHint}
              />
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{provider.name}</h4>
                    <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                        <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                    </Link>
                </div>
                 {provider.price && <p className="text-sm text-muted-foreground">${provider.price}/user</p>}
            </div>
            <div className="flex items-center gap-2">
                <Input 
                    type="number" 
                    min="1" 
                    value={quantity} 
                    onChange={(e) => onQuantityChange(provider.id, parseInt(e.target.value, 10))} 
                    placeholder="Qty" 
                    className="w-20"
                />
                <Button size="icon" variant="ghost" onClick={() => onAddToCart(category, provider)}>
                    <PlusCircle className="h-5 w-5 text-primary" />
                </Button>
            </div>
        </Card>
    );
}

export default function CommerceSpacePage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CommercePageContent />
        </React.Suspense>
    )
}
    

    

    





    

    
