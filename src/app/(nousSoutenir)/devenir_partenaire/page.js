"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// IMPORT CORRECT POUR REACT-INTL
import { useIntl, FormattedMessage } from 'react-intl';
import Image from "next/image"; // Ajout de l'import d'Image si ce n'est pas déjà fait

export default function DevenirPartenaire() {
  // INITIALISATION CORRECTE POUR REACT-INTL
  const intl = useIntl();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [formData, setFormData] = useState({
    nom: "",
    profession: "",
    telephone: "",
    email: "",
    message: "",
  });
  const [captchaValue, setCaptchaValue] = useState(null);

  useEffect(() => {
    // Add reCAPTCHA script
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Add the callback function to window object
    window.onCaptchaChange = (response) => {
      setCaptchaValue(response);
    };

    return () => {
      document.body.removeChild(script);
      delete window.onCaptchaChange;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!captchaValue) {
      // Traduction du message d'erreur du captcha
      toast.error(intl.formatMessage({ id: "toast.captchaNotCompleted" }));
      return;
    }
    console.log("Form submitted:", formData);

    try {
      const response = await fetch("https://api-mmcansh33q-uc.a.run.app/v1/partenaire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Response Data:", data);
        // Traduction du message de succès
        toast.success(intl.formatMessage({ id: "partner.form.successToast" }));
        setFormData({
          nom: "",
          profession: "",
          telephone: "",
          email: "",
          message: "",
        });
      } else {
        // Traduction du message d'erreur
        toast.error(intl.formatMessage({ id: "partner.form.errorToast" }));
      }
    } catch (error) {
      console.error("Error:", error);
      // Traduction du message d'erreur réseau
      toast.error(intl.formatMessage({ id: "partner.form.errorToast" }));
    }
    setCaptchaValue(null);
    if (window.grecaptcha) {
      window.grecaptcha.reset();
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Les chemins des images pour les sponsors ne changent pas avec la traduction,
  // mais leurs alt texts peuvent être traduits si vous le souhaitez.
  // Pour l'instant, je les laisse en dur pour simplicité si ce n'est pas une priorité.
  const sponsors = [
    { src: "/partenaires/mundiapolis.PNG", alt: "Mundiapolis Logo" },
    { src: "/partenaires/Afriquialogo.png", alt: "Afriquia Logo" },
    { src: "/partenaires/banque alimentaire.png", alt: "Banque Alimentaire Logo" },
    { src: "/partenaires/casa.PNG", alt: "Casa Logo" },
    { src: "/partenaires/Alliances.jpg", alt: "Alliances Logo" },
    { src: "/partenaires/TGCC.PNG", alt: "TGCC Logo" },
    { src: "/partenaires/Ministère de l'éducation .png", alt: "Ministère de l'Éducation Logo" },
    // Remarque : "Societe Generale Logo" était pour le Ministère, j'ai corrigé l'alt text
  ];

  const visibleItems = 5;

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? sponsors.length - visibleItems : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
        prevIndex >= sponsors.length - visibleItems ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
      <main>
        <ToastContainer
            position="bottom-left"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
        />
        <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="w-full bg-white bg-[url('https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/devenirPartenaire%2Fbackground-partenaire.webp?alt=media&token=6663b127-e6eb-462b-922d-35d80b0154e0')] bg-cover bg-center p-6 md:p-10 text-gray-800"
        >
          <motion.header
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="p-4 text-2xl md:text-4xl font-bold text-center mb-16 relative"
          >
            {intl.formatMessage({ id: "partner.header.title" })}
            <div className="w-24 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
          </motion.header>

          <div className="md:flex md:gap-6">
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
                viewport={{ once: true }}
                className="md:w-[1100px] md:ml-[-40px] mb-6 md:mb-0"
            >
              <Image
                  // Utilisez le composant Image de Next.js
                  src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/devenirPartenaire%2Fpartenaire.webp?alt=media&token=7a0b4eab-d073-482a-93af-1745373217b7"
                  alt={intl.formatMessage({ id: "partner.hero.imageAlt" })}
                  width={1100}
                  height={600}
                  className="rounded-xl md:rounded-r-xl"
                  priority // Charger en priorité si c'est la première image visible
              />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
                viewport={{ once: true }}
                className="md:w-1/2  md:mx-16"
            >
              <h2 className="text-xl md:text-5xl font-semibold mb-4">
                {intl.formatMessage({ id: "partner.whyBecomePartner.title" })}
              </h2>
              <p className="mb-4 text-gray-600 text-xl leading-relaxed">
                <FormattedMessage
                    id="partner.whyBecomePartner.description"
                    values={{ b: (chunks) => <strong>{chunks}</strong> }} // Exemple si vous avez du gras dans la description
                />
              </p>
            </motion.div>
          </div>

          <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="my-10 md:mx-16"
          >
            <h3 className="text-xl md:text-4xl font-bold mb-6 uppercase">
              {intl.formatMessage({ id: "partner.forms.title" })}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-red-500 p-4 rounded-3xl">
              {[
                {
                  titleId: "partner.forms.financialDonation.title",
                  descriptionId: "partner.forms.financialDonation.description",
                },
                {
                  titleId: "partner.forms.inKindDonation.title",
                  descriptionId: "partner.forms.inKindDonation.description",
                },
                {
                  titleId: "partner.forms.skillsPartnership.title",
                  descriptionId: "partner.forms.skillsPartnership.description",
                },
                {
                  titleId: "partner.forms.sponsorChild.title",
                  descriptionId: "partner.forms.sponsorChild.description",
                },
              ].map((form, index) => (
                  <motion.article
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.6, delay: index * 0.1 } }}
                      viewport={{ once: true }}
                      className="p-4"
                  >
                    <h4 className="text-2xl font-bold mb-2">
                      {intl.formatMessage({ id: form.titleId })}
                    </h4>
                    <p>{intl.formatMessage({ id: form.descriptionId })}</p>
                  </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="mt-10 d-flex justify-items-center justify-center pt-6"
          >
            <h2 className="text-lg font-bold text-center text-gray-800 mb-8 relative">
              {intl.formatMessage({ id: "partner.contact.title" })}
              <div className="w-10 md:w-24 h-1 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
            </h2>
            <div className="bg-white border border-red-500 rounded-3xl p-4 md:p-12">
              <div className="grid grid-rows-2 xl:grid-rows-1 xl:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-xl mb-3">
                    {intl.formatMessage({ id: "partner.contact.directorPartnership" })}
                  </h4>
                  <div className="text-red-600 text-xl leading-relaxed">
                    <p>
                      {intl.formatMessage({ id: "partner.contact.phone" })} : +212 618 181 806
                    </p>
                    <p>
                      {intl.formatMessage({ id: "partner.contact.email" })} : communication@babrayan.ma
                    </p>
                  </div>
                </div>

                <div className="xl:ml-12">
                  <h4 className="font-semibold text-xl mb-3">
                    {intl.formatMessage({ id: "partner.contact.directorOperations" })}
                  </h4>
                  <div className="text-red-600 text-xl leading-relaxed">
                    <p>
                      {intl.formatMessage({ id: "partner.contact.phone" })} : +212 610 022 000
                    </p>
                    <p>
                      {intl.formatMessage({ id: "partner.contact.email" })} : dir.operations@babrayan.ma
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </motion.section>
          {/* Sponsors Section */}
          <section className="mt-16">
            <div className="relative">
              <button
                  onClick={handlePrev}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full"
                  aria-label={intl.formatMessage({ id: "partner.sponsors.prevButton" })}
              >
                &#8592;
              </button>
              <div className="overflow-hidden w-full">
                <motion.div
                    className="flex"
                    initial={{ x: 0 }}
                    animate={{ x: `-${(currentIndex * 100) / visibleItems}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {sponsors.map((sponsor, index) => (
                      <motion.div
                          key={index}
                          className="flex-shrink-0 w-1/5 px-2"
                          whileHover={{ scale: 1.1 }}
                      >
                        <Image
                            src={sponsor.src}
                            alt={sponsor.alt} // Utilisez directement l'alt text défini dans `sponsors`
                            width={200}
                            height={100}
                            className="mx-auto"
                            loading="lazy"
                        />
                      </motion.div>
                  ))}
                </motion.div>
              </div>
              <button
                  onClick={handleNext}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full"
                  aria-label={intl.formatMessage({ id: "partner.sponsors.nextButton" })}
              >
                &#8594;
              </button>
            </div>
          </section>
        </motion.div>
        {/* Form section */}
        <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="bg-red-700 p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-white text-4xl font-bold mb-2">
              {intl.formatMessage({ id: "partner.form.mainTitlePart1" })}
            </h1>
            <h2 className="text-white text-4xl font-bold mb-8">
              {intl.formatMessage({ id: "partner.form.mainTitlePart2" })}
              <div className="w-24 md:w-48 h-1 bg-yellow-300 mt-2"></div>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                    type="text"
                    name="nom"
                    placeholder={intl.formatMessage({ id: "partner.form.namePlaceholder" })}
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-full text-gray-700 text-lg"
                />
              </div>

              <div>
                <input
                    type="text"
                    name="profession"
                    placeholder={intl.formatMessage({ id: "partner.form.professionPlaceholder" })}
                    value={formData.profession}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-full text-gray-700 text-lg"
                />
              </div>

              <div>
                <input
                    type="tel"
                    name="telephone"
                    placeholder={intl.formatMessage({ id: "partner.form.phonePlaceholder" })}
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-full text-gray-700 text-lg"
                />
              </div>

              <div>
                <input
                    type="email"
                    name="email"
                    placeholder={intl.formatMessage({ id: "partner.form.emailPlaceholder" })}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-full text-gray-700 text-lg"
                />
              </div>

              <div>
              <textarea
                  name="message"
                  placeholder={intl.formatMessage({ id: "partner.form.messagePlaceholder" })}
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 rounded-3xl text-gray-700 text-lg"
              />
              </div>

              <div>
                <div className="mt-6 flex justify-center">
                  <div
                      className="g-recaptcha"
                      data-sitekey="6LePYC0rAAAAAPYanTVgTBqhAvppr3j2MyICOgQZ"
                      data-callback="onCaptchaChange"
                  ></div>
                </div>
                <button
                    type="submit"
                    className="px-8 py-2 border border-cyan-50 bg-yellow-300 hover:bg-yellow-400 text-red-700 rounded-full text-xl font-bold transition-colors duration-200"
                >
                  {intl.formatMessage({ id: "partner.form.sendButton" })}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </main>
  );
}