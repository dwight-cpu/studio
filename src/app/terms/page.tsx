import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BackButton />
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Terms of Service</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <h2>1. Introduction</h2>
          <p>Welcome to TechConnect Marketplace. These are the terms and conditions governing your access to and use of the website and its related sub-domains, sites, services, and tools. By accepting these terms and conditions, you represent that you agree to comply with these terms and conditions with TechConnect Marketplace in relation to your use of the site.</p>
          
          <h2>2. Your Account</h2>
          <p>To access certain services offered by the platform, we require that you create an account with us. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password. </p>

          <h2>3. Privacy</h2>
          <p>We do not sell or rent your personal information to third parties for their marketing purposes without your explicit consent. We use your information only as described in the TechConnect Marketplace Privacy Policy. We view protection of users' privacy as a very important community principle.</p>

          <h2>4. Disclaimers</h2>
          <p>The site is provided on an "as is" and "as available" basis without any representation or endorsement made and we make no warranties of any kind, whether express or implied, in relation to the site, or any transaction that may be conducted on or through the site including but not limited to, implied warranties of non-infringement, compatibility, security, accuracy, conditions of completeness, or any implied warranty arising from course of dealing or usage or trade.</p>
          
          <p className="mt-8 italic">This is a placeholder document. A complete Terms of Service document should be drafted by a legal professional to ensure it is comprehensive and legally binding for your specific operations.</p>
        </CardContent>
      </Card>
    </div>
  );
}
