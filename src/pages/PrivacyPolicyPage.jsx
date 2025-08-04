export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Privacy Policy</h1>

      <p className="text-gray-700 mb-4">
        Effective Date: {new Date().toLocaleDateString('en-US')}
      </p>

      <p className="text-gray-700 mb-4">
        At <strong>VisaCheckr</strong>, we are committed to protecting your privacy and ensuring you have a secure experience using our platform. This Privacy Policy explains how we collect, use, and safeguard your information.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">1. Information We Collect</h2>
      <p className="text-gray-700 mb-4">
        We do not collect personally identifiable information unless you voluntarily provide it (e.g., via contact forms). Our service may collect non-personal usage data such as:
      </p>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Browser type and device information</li>
        <li>Pages visited and interaction data</li>
        <li>General location (country-level) for analytics</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">2. How We Use Your Information</h2>
      <p className="text-gray-700 mb-4">
        We use the collected data to:
      </p>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Improve our website functionality and user experience</li>
        <li>Understand how visitors use our platform</li>
        <li>Fix technical issues and ensure platform security</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">3. Cookies</h2>
      <p className="text-gray-700 mb-4">
        We use cookies and similar technologies to enhance your experience. You can disable cookies through your browser settings, though some features may not function correctly without them.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">4. Third-Party Services</h2>
      <p className="text-gray-700 mb-4">
        We may use third-party tools like Google Analytics for traffic insights. These services may collect and process data in accordance with their own privacy policies.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">5. Data Security</h2>
      <p className="text-gray-700 mb-4">
        We take reasonable precautions to protect your information from unauthorized access or disclosure, although no system can guarantee 100% security.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">6. Children’s Privacy</h2>
      <p className="text-gray-700 mb-4">
        VisaCheckr is not intended for children under 13. We do not knowingly collect personal information from children.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">7. Changes to This Policy</h2>
      <p className="text-gray-700 mb-4">
        We may update this Privacy Policy occasionally. Any changes will be posted on this page with a revised effective date.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2 text-gray-900">8. Contact Us</h2>
      <p className="text-gray-700 mb-4">
        If you have questions or concerns about this policy, please contact us at: <a href="mailto:support@visacheckr.com" className="text-blue-600 underline">support@visacheckr.com</a>
      </p>
    </div>
  );
}
