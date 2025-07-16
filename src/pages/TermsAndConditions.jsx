import React from 'react';

const TermsAndConditions = () => {
  return (
    <div
      className="min-h-screen p-8"
      style={{ backgroundColor: 'var(--color-base-200)', color: 'var(--color-neutral)' }}
    >
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md"
        style={{ borderColor: 'var(--color-primary)', borderWidth: '1px' }}
      >
        <h1
          className="text-4xl font-bold mb-6"
          style={{ color: 'var(--color-primary)' }}
        >
          Terms and Conditions
        </h1>

        <p className="mb-4">
          Welcome to ScholarNestX! By using our website and services, you agree to comply with and be bound by the following terms and conditions. Please read them carefully.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">1. Use of Service</h2>
        <p className="mb-4">
          ScholarNestX provides a platform for students to explore, apply for scholarships, and manage their applications. You agree to use the service only for lawful purposes and not to misuse or interfere with the platform.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">2. User Accounts</h2>
        <p className="mb-4">
          You are responsible for maintaining the confidentiality of your login credentials. You agree to notify us immediately of any unauthorized use of your account.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">3. Payment and Application Fees</h2>
        <p className="mb-4">
          Some scholarships may require application fees processed securely through third-party payment gateways. ScholarNestX is not responsible for payment processing failures or disputes; please contact the payment provider directly.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">4. Intellectual Property</h2>
        <p className="mb-4">
          All content on this website, including text, images, logos, and software, is the property of ScholarNestX or its licensors and protected by intellectual property laws. Unauthorized use is prohibited.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">5. User Content and Reviews</h2>
        <p className="mb-4">
          Users may submit reviews and comments related to scholarships. You agree not to post harmful, offensive, or false content. ScholarNestX reserves the right to remove inappropriate content.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">6. Limitation of Liability</h2>
        <p className="mb-4">
          ScholarNestX does not guarantee the availability, eligibility, or success of any scholarship applications. We are not liable for any damages arising from your use of the platform.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">7. Privacy</h2>
        <p className="mb-4">
          Your use of ScholarNestX is also governed by our Privacy Policy, which explains how we collect and handle your data.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">8. Changes to Terms</h2>
        <p className="mb-4">
          We reserve the right to update these Terms and Conditions at any time. Continued use of the service after changes signifies your acceptance.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">9. Governing Law</h2>
        <p className="mb-4">
          These terms are governed by the laws applicable in the jurisdiction where ScholarNestX operates.
        </p>

        <p className="mt-10 text-sm text-gray-500">
          Last updated: July 2025
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;