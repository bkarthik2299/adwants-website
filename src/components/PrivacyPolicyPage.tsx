import React, { useEffect } from "react";
import { motion } from "motion/react";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-adwants-white min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-20 relative overflow-hidden select-none">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 bg-[#fafafa]">
        <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-adwants-red/5 to-transparent blur-[120px] opacity-60" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-adwants-black/5 to-transparent blur-[150px] opacity-40" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        
        {/* Hero Section - Matching Work/About UI */}
        <header className="mb-10 sm:mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tighter leading-[0.9] text-adwants-black">
              Privacy <span className="font-serif italic font-light text-adwants-red normal-case tracking-normal">Policy.</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-adwants-black/60 uppercase tracking-[0.2em] text-[10px] sm:text-[11px] font-black md:max-w-xs md:text-right leading-relaxed"
          >
            Our commitment to protecting your data and respecting your privacy. Human-first, always.
          </motion.p>
        </header>

        {/* Basic & Simple Content Layout */}
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-12 sm:space-y-16"
          >
            {/* Intro */}
            <div className="text-lg sm:text-xl text-adwants-black/70 leading-relaxed font-light">
              <p>
                At Adwants, we are committed to protecting and respecting your privacy. This policy, along with our website's terms and conditions, outlines how we handle any personal data collected from you or provided by you. Please read it carefully to understand our views and practices regarding your personal data and how we manage it.
              </p>
            </div>

            {/* Sections */}
            <div className="grid grid-cols-1 gap-12 sm:gap-16">
              
              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Information We May Collect from You</h2>
                <div className="text-adwants-black/60 space-y-4 leading-relaxed">
                  <p>When you use our website, we may request certain personal information that can be used to contact or identify you. This may include your name, email address, and contact details (“Personal Information”).</p>
                  <p>If you are simply browsing our website without engaging in any services or inquiries, we do not collect any personal information from you. However, if you choose to inquire about or use specific services mentioned on the website, you may be required to fill out a “Contact Us” form, providing essential contact details such as your name, email address, and phone number.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Email Information</h2>
                <div className="text-adwants-black/60 space-y-4 leading-relaxed">
                  <p>If you communicate with us via email, we may retain the content of your messages along with your email address.</p>
                  <p>Any information you provide through the “Contact Us” form on our website is solely owned by us and will not be shared with unauthorized third parties without your prior consent. We do not sell, share, or rent your information to any third party beyond what is stated in this policy.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Direct Mailings</h2>
                <p className="text-adwants-black/60 leading-relaxed">We may use your personal information to send you newsletters, promotional materials, emails, and updates about our services and business developments.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Where We Store Your Personal Data</h2>
                <p className="text-adwants-black/60 leading-relaxed">All data you provide to us is securely stored on our servers. While we take extensive measures to protect your personal information, please be aware that transmitting data over the internet is not entirely secure. Any data transmission is at your own risk. Once we receive your information, we apply strict procedures and security measures to prevent unauthorized access.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Updating/Removing Personal Information</h2>
                <p className="text-adwants-black/60 leading-relaxed">It is your responsibility to inform us of any necessary changes to your personal details. If you no longer wish to receive our communications or services, please notify us, and we will update, correct, or remove your personal data from our records. However, an archived copy of your data may be retained for record-keeping and audit purposes.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">How We Use Your Information</h2>
                <div className="text-adwants-black/60 space-y-4 leading-relaxed">
                  <p>We use the personal data collected from you for the following purposes:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>To ensure that website content is presented in the most effective manner.</li>
                    <li>To provide you with information, products, or services you request or may be interested in.</li>
                    <li>To fulfill any contractual obligations between you and us.</li>
                    <li>To inform you about changes to our services.</li>
                    <li>To offer additional services that may be relevant to you.</li>
                  </ul>
                  <p>We do not disclose personally identifiable information to our affiliate advertisers, but we may provide them with aggregated user data.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">GDPR Data Protection Rights</h2>
                <div className="text-adwants-black/60 space-y-4 leading-relaxed">
                  <p>We respect your data protection rights and want you to be fully aware of them. You have the right to access, rectification, erasure, restrict processing, object to processing, and data portability.</p>
                  <p className="italic text-sm">If you wish to exercise any of these rights, please contact us. We will respond within one month.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Disclosure of Your Information</h2>
                <p className="text-adwants-black/60 leading-relaxed">We do not sell or misuse your personal information. Your data will not be shared with any third party without your consent. However, in the event of a business sale or acquisition, we may disclose personal data to prospective buyers or sellers as necessary.</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-adwants-black">Your Consent</h2>
                <p className="text-adwants-black/60 leading-relaxed">By submitting your personal information, you consent to its use as described in this policy. Any updates to our privacy policy will be posted on this page, and we may provide additional notifications on the website. Continued use of our website signifies your acceptance of any changes.</p>
              </section>

              <section className="pt-12 border-t border-adwants-black/5">
                <p className="text-adwants-black/60">
                  If you have any questions, contact us at <a href="mailto:hello@adwants.in" className="text-adwants-red font-bold hover:underline">hello@adwants.in</a>
                </p>
              </section>

            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
