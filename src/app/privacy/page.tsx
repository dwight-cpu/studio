import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BackButton />
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us. For example, we collect information when you create an account, participate in any interactive features of the services, fill out a form, request customer support, or otherwise communicate with us. The types of information we may collect include your name, email address, postal address, phone number, and any other information you choose to provide.</p>
          
          <h2>2. How We Use Information</h2>
          <p>We use the information we collect to:
            <ul>
              <li>Provide, maintain, and improve our services;</li>
              <li>Provide and deliver the products and services you request, process transactions, and send you related information, including confirmations and invoices;</li>
              <li>Send you technical notices, updates, security alerts, and support and administrative messages;</li>
              <li>Respond to your comments, questions, and requests and provide customer service;</li>
              <li>Monitor and analyze trends, usage, and activities in connection with our services.</li>
            </ul>
          </p>

          <h2>3. Sharing of Information</h2>
          <p>We may share information about you as follows or as otherwise described in this Privacy Policy:
            <ul>
              <li>With vendors, consultants, and other service providers who need access to such information to carry out work on our behalf;</li>
              <li>In response to a request for information if we believe disclosure is in accordance with, or required by, any applicable law, regulation, or legal process;</li>
              <li>If we believe your actions are inconsistent with our user agreements or policies, or to protect the rights, property, and safety of the Company or others.</li>
            </ul>
          </p>
          
          <p className="mt-8 italic">This is a placeholder document. A complete Privacy Policy should be drafted by a legal professional to ensure it complies with all relevant laws (like GDPR, CCPA, etc.) and accurately reflects your data handling practices.</p>
        </CardContent>
      </Card>
    </div>
  );
}
