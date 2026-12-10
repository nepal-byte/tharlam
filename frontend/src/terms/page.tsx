import LegalPageLayout, { type LegalSection } from '../components/LegalPageLayout';
import { contactInfo } from '../contactInfo';

const sections: LegalSection[] = [
  {
    heading: 'Using the site',
    content: (
      <p>
        By accessing or using this website, you agree to these Terms of Service.
        If you do not agree, please do not use the site. You must be at least 13
        years old, or have the permission of a parent or guardian, to use it.
      </p>
    ),
  },
  {
    heading: 'Acceptable use',
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Break any law or violate anyone&apos;s rights</li>
          <li>
            Upload malware or try to disrupt or gain unauthorized access to the
            site
          </li>
          <li>
            Scrape, copy, or resell the site&apos;s content without permission
          </li>
          <li>Harass, abuse, or impersonate others</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Information you submit',
    content: (
      <p>
        When you contact us or submit an admission enquiry, you agree to provide
        accurate information. Form entries are stored in your own browser as
        described in our Privacy Policy. The website does not send those entries
        to us, so please also email {contactInfo.email} if you need a response.
      </p>
    ),
  },
  {
    heading: 'Our intellectual property',
    content: (
      <p>
        The site, including its design, text, images, and logos, belongs to
        Tharlam Manjushree Community School or its licensors and is protected by
        intellectual property laws. These Terms do not give you any right to use
        our branding without written permission.
      </p>
    ),
  },
  {
    heading: 'External links',
    content: (
      <p>
        The site may link to other websites, such as map or social media
        services. We do not control those sites and are not responsible for
        their content or practices.
      </p>
    ),
  },
  {
    heading: 'Disclaimer',
    content: (
      <p>
        The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;,
        without warranties of any kind. We do not guarantee that it will be
        uninterrupted, error-free, or secure.
      </p>
    ),
  },
  {
    heading: 'Limitation of liability',
    content: (
      <p>
        To the maximum extent permitted by law, Tharlam Manjushree Community
        School is not liable for any indirect, incidental, or consequential
        damages arising from your use of the site.
      </p>
    ),
  },
  {
    heading: 'Changes to these Terms',
    content: (
      <p>
        We may update these Terms from time to time. Continuing to use the site
        after changes means you accept the updated Terms.
      </p>
    ),
  },
  {
    heading: 'Governing law',
    content: (
      <p>
        These Terms are governed by the laws of Nepal, without regard to
        conflict of law rules.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    content: (
      <p>
        Questions? Email us at <a href={contactInfo.emailHref}>{contactInfo.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      intro="Welcome to Tharlam Manjushree Community School. These Terms of Service set out the rules for using this website."
      sections={sections}
      otherDocument={{ label: 'Privacy Policy', to: '/privacy' }}
    />
  );
}
