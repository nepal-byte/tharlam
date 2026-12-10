import LegalPageLayout, { type LegalSection } from '../components/LegalPageLayout';
import { contactInfo } from '../contactInfo';

const sections: LegalSection[] = [
  {
    heading: 'Information you give us',
    content: (
      <>
        <p>We collect the details you choose to enter in the forms on this site:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, subject, and message.
          </li>
          <li>
            <strong>Admission form:</strong> the student&apos;s name, age, and grade, and the
            parent or guardian&apos;s name, email address, and phone number.
          </li>
          <li>
            <strong>Email:</strong> anything you send us at {contactInfo.email}.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: 'How the forms work',
    content: (
      <p>
        The contact and admission forms on this site save what you enter in your own
        browser&apos;s local storage so you can review or delete it on this device.
        The site does not transmit those form entries to a server. You can remove
        them at any time using the delete option shown with each entry, or by
        clearing this site&apos;s data in your browser settings. Please do not enter
        sensitive information in the forms.
      </p>
    ),
  },
  {
    heading: 'Information collected automatically',
    content: (
      <p>
        Our hosting provider may keep standard technical logs such as your IP
        address, browser type, and the pages you visit. We use this only to keep
        the site secure and working properly. We do not use advertising or
        cross-site tracking cookies. We also store your language preference in
        your browser so the site remembers your choice.
      </p>
    ),
  },
  {
    heading: 'How we use your information',
    content: (
      <ul>
        <li>To reply to questions and support requests</li>
        <li>To follow up on admission enquiries</li>
        <li>To maintain, improve, and secure the site</li>
        <li>To meet any legal obligations that apply to us</li>
      </ul>
    ),
  },
  {
    heading: 'Sharing your information',
    content: (
      <p>
        We do not sell your personal information. We share it only when the law
        requires it or when necessary to protect the rights and safety of our
        school community. Donations are made by direct bank transfer using the
        details shown on our website; this site does not collect card or payment
        details.
      </p>
    ),
  },
  {
    heading: 'Retention and your choices',
    content: (
      <p>
        Form entries stay on your device until you delete them or clear your
        browser data. You can ask us to access, correct, or delete information
        you have sent us by email at any time.
      </p>
    ),
  },
  {
    heading: 'Security',
    content: (
      <p>
        We take reasonable care to protect your information. No method of
        transmission or storage is completely secure, so we cannot guarantee
        absolute security.
      </p>
    ),
  },
  {
    heading: "Children's privacy",
    content: (
      <p>
        This site is not directed to children under 13, and we do not knowingly
        collect their personal information online. Admission enquiries for young
        students should be submitted by a parent or guardian.
      </p>
    ),
  },
  {
    heading: 'Changes to this policy',
    content: (
      <p>
        We may update this policy from time to time. When we do, we will change
        the &ldquo;Last updated&rdquo; date at the top of this page.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    content: (
      <p>
        Questions about this policy? Email us at{' '}
        <a href={contactInfo.emailHref}>{contactInfo.email}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      intro={`This Privacy Policy explains how Tharlam Manjushree Community School ("we", "us") handles information when you use this website.`}
      sections={sections}
      otherDocument={{ label: 'Terms of Service', to: '/terms' }}
    />
  );
}
