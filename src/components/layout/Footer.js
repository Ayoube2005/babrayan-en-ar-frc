"use client";

import Image from "next/image"; // Changed to Next.js Image component
import { Modal } from 'antd';
import { usePrivacyPolicy } from '@/hooks/usePrivacyPolicy';
import { useIntl, FormattedMessage } from "react-intl"; // Added for i18n
import Link from "next/link"; // Added for proper internal navigation

export default function Footer() {
  const intl = useIntl(); // Initialize useIntl hook

  const {
    isPrivacyModalOpen,
    openPrivacyModal,
    closePrivacyModal,
    privacyPolicyText,
    setIsPrivacyModalOpen
  } = usePrivacyPolicy();

  // Determine current year for copyright
  const currentYear = new Date().getFullYear();

  return (
      <footer className="bg-[#000000] text-white py-10 px-5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Section */}
            <div className="space-y-4">
              {/* Using Next.js Image component for optimization and alt text translation */}
              <Image
                  src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/Logo.png?alt=media&token=e5f5173e-6170-4f2f-9037-955c7c199481"
                  alt={intl.formatMessage({ id: "footer.logoAlt", defaultMessage: "Logo" })} // Translated alt text
                  width={128} // Required for next/image, please adjust to actual logo width
                  height={128} // Required for next/image, please adjust to actual logo height
                  className="mb-3 w-32"
                  priority
              />
              <p className="text-gray-400">
                <FormattedMessage id="footer.addressLine1" defaultMessage="4 Rue Bayt Lahm," /> <br />
                <FormattedMessage id="footer.addressLine2" defaultMessage="Quartier Palmier" /> <br />
                <FormattedMessage id="footer.addressLine3" defaultMessage="20100 Casablanca" /><br />
                <FormattedMessage id="footer.addressLine4" defaultMessage="Maroc" />
              </p>
              <hr className="border-t-0.5 border-white w-500 my-4" /> {/* Original style retained */}
              <p>
              <span className="text-gray-400">
                <FormattedMessage id="footer.phoneLabel" defaultMessage="Tél:" />:
              </span>
                <a href="tel:+212 610 023 555">
                  +212 610 023 555
                </a>
              </p>
              <hr className="border-t-0.5 border-white w-500 my-2" /> {/* Original style retained */}
              <p>
              <span className="text-gray-400">
                <FormattedMessage id="footer.emailLabel" defaultMessage="Email:" />:
              </span>{" "}
                <a
                    href="mailto:contact@babrayan.ma"
                    className="text-white hover:underline"
                >
                  contact@babrayan.ma
                </a>
              </p>
            </div>

            {/* Discover Section */}
            <div className="space-y-4">
              <h4 className="uppercase font-bold text-white mb-4">
                <FormattedMessage id="footer.discoverTitle" defaultMessage="Découvrir" />
              </h4>
              {[
                { key: "missionsValues", default: "Missions & Valeurs", url: "/about" },
                { key: "governance", default: "Gouvernance", url: "/gouvernance" },
                { key: "ourPartners", default: "Nos Partenaires", url: "/partenaires" },
                { key: "contactUs", default: "Nous Contacter", url: "/contact_us" },
              ].map((item, index) => (
                  <p
                      key={index}
                      className="text-gray-400 border-b border-transparent hover:text-white transition-colors cursor-pointer"
                  >
                    {/* Using Link for internal navigation, onClick logic adapted */}
                    <Link href={item.url}>
                    <span className="hover:border-white border-b border-transparent">
                      <FormattedMessage id={`footer.${item.key}`} defaultMessage={item.default} />
                    </span>
                    </Link>
                  </p>
              ))}
            </div>

            {/* Support Section */}
            <div className="space-y-4">
              <h4 className="uppercase font-bold text-white mb-4">
                <FormattedMessage id="footer.supportTitle" defaultMessage="Soutenir" />
              </h4>
              {[
                { key: "makeDonation", default: "Faire un don", url: "/donation" },
                { key: "sponsorChild", default: "Parrainer un enfant", url: "/parrainage" },
                { key: "partnership", default: "Partenariat", url: "/devenir_partenaire" },
                { key: "volunteering", default: "Bénévolat", url: "/benevole" },
              ].map((item, index) => (
                  <p
                      key={index}
                      className="text-gray-400 border-b border-transparent hover:text-white transition-colors cursor-pointer"
                  >
                    {/* Using Link for internal navigation, onClick logic adapted */}
                    <Link href={item.url}>
                    <span className="hover:border-white border-b border-transparent">
                      <FormattedMessage id={`footer.${item.key}`} defaultMessage={item.default} />
                    </span>
                    </Link>
                  </p>
              ))}
            </div>

            {/* Follow Section */}
            <div className="space-y-4">
              <h4 className="uppercase font-bold text-white mb-4">
                <FormattedMessage id="footer.followTitle" defaultMessage="Suivre" />
              </h4>
              {[
                { key: "news", default: "Actualités", url: "/blog", external: false },
                { key: "facebook", default: "Facebook", url: "https://www.facebook.com/babrayan", external: true },
                { key: "instagram", default: "Instagram", url: "https://www.instagram.com/association_babrayan", external: true },
                { key: "linkedIn", default: "LinkedIn", url: "https://www.linkedin.com/company/associationbabrayan/", external: true },
              ].map(
                  (item, index) => (
                      <p
                          key={index}
                          className="text-gray-400 border-b border-transparent hover:text-white transition-colors cursor-pointer"
                      >
                        {/* Original onClick logic translated to Link/a tags */}
                        {item.external ? (
                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                            <span className="hover:border-white border-b border-transparent">
                              <FormattedMessage id={`footer.${item.key}`} defaultMessage={item.default} />
                            </span>
                            </a>
                        ) : (
                            <Link href={item.url}>
                            <span className="hover:border-white border-b border-transparent">
                              <FormattedMessage id={`footer.${item.key}`} defaultMessage={item.default} />
                            </span>
                            </Link>
                        )}
                      </p>
                  )
              )}
            </div>
          </div>

          {/* Horizontal Line */}
          <hr className="my-8 border-white" /> {/* Original style retained */}

          {/* Copyright Section */}
          <div className="text-center">
            <p className="text-sm text-gray-400">
            <span
                className="cursor-pointer underline"
                onClick={openPrivacyModal}
            >
              <FormattedMessage id="footer.privacyPolicyLink" defaultMessage="Politique de confidentialité" />
            </span> / <FormattedMessage id="footer.copyright" defaultMessage="Association Bab Rayan © {startYear}-{currentYear} | All Rights Reserved" values={{ startYear: 2015, currentYear: currentYear }} />
            </p>
          </div>
        </div>

        <Modal
            title={intl.formatMessage({ id: "footer.privacyPolicyModalTitle", defaultMessage: "Politique de confidentialité" })}
            open={isPrivacyModalOpen}
            onCancel={closePrivacyModal}
            footer={null}
            width={800}
            className="privacy-policy-modal"
            styles={{ // Corrected from bodyStyle to styles
              body: { // Nested under 'body' key
                maxHeight: '70vh',
                overflowY: 'auto',
                padding: '24px'
              }
            }}
            centered
        >
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: privacyPolicyText }} />
        </Modal>
      </footer>
  );
}