export default function Privacy() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-serif text-5xl font-bold text-luxury-charcoal mb-6">
          Privacy Policy
        </h1>
        <div className="w-24 h-1 bg-luxury-gold mb-8"></div>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-8">Last updated: September 30, 2025</p>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              UniStyleLiving (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your 
              information when you visit our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Information We Collect</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc ml-6 text-gray-700 space-y-2">
              <li>Name and contact information when you subscribe to our newsletter</li>
              <li>Email address and message content when you contact us</li>
              <li>Comments and feedback you provide</li>
              <li>Analytics data about how you use our website</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc ml-6 text-gray-700 space-y-2">
              <li>Send you newsletters and marketing communications</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Improve our website and services</li>
              <li>Analyze usage patterns and optimize user experience</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Cookies</h2>
            <p className="text-gray-700 leading-relaxed">
              We use cookies and similar tracking technologies to track activity on our website 
              and store certain information. You can instruct your browser to refuse all cookies 
              or to indicate when a cookie is being sent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Your Rights</h2>
            <p className="text-gray-700 leading-relaxed">
              You have the right to access, update, or delete your personal information at any time. 
              To exercise these rights, please contact us at privacy@unistyleliving.com.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@unistyleliving.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

