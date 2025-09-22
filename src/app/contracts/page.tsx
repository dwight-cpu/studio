import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

// Mock data for contracts
const contracts = [
  {
    id: 'contract-001',
    service: 'Cloud Infrastructure Setup',
    provider: 'Jane Doe',
    status: 'Active',
    startDate: '2023-11-01',
    amount: 1500,
  },
  {
    id: 'contract-002',
    service: 'Custom Software Development',
    provider: 'Jane Doe',
    status: 'Pending Signature',
    startDate: '2023-12-01',
    amount: 8000,
  },
  {
    id: 'contract-003',
    service: 'Cybersecurity Audit',
    provider: 'John Smith',
    status: 'Completed',
    startDate: '2023-09-01',
    amount: 2500,
  },
  {
    id: 'contract-004',
    service: '24/7 IT Support & Helpdesk',
    provider: 'John Smith',
    status: 'Expired',
    startDate: '2022-10-01',
    amount: 500,
  },
];

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
  'Active': 'default',
  'Pending Signature': 'secondary',
  'Completed': 'outline',
  'Expired': 'destructive',
};

export default function ContractsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <FileText className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Contracts</h1>
          <p className="text-muted-foreground mt-1">
            Manage your service agreements and track their status.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Contracts</CardTitle>
          <CardDescription>
            A list of all your current and past service contracts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Contract ID</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-medium">{contract.id}</TableCell>
                  <TableCell>{contract.service}</TableCell>
                  <TableCell>{contract.provider}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[contract.status] || 'default'}>
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{contract.startDate}</TableCell>
                  <TableCell className="text-right">${contract.amount.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
