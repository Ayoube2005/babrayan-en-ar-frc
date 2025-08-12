"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image"; // Keep this import for next/image
import { privacyPolicyText } from '@/hooks/usePrivacyPolicy';
import { useIntl, FormattedMessage } from "react-intl";

// Animation variants
const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5 },
    },
};

const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
};

export default function Donation() {
    const intl = useIntl();

    const [selectedAmount, setSelectedAmount] = useState(null);
    const [donationType, setDonationType] = useState(intl.formatMessage({ id: 'donation.monthly', defaultMessage: "Mensuel" }));
    const [showThirdCard, setShowThirdCard] = useState(false);
    const [customAmount, setCustomAmount] = useState("");
    const [donationDetails, setDonationDetails] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [isPrivacyAccepted, setIsPrivacyAccepted] = useState(false);
    const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
    const [userData, setUserData] = useState({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
    });
    const [captchaValue, setCaptchaValue] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const contentByAmount = {
        "100": {
            title: intl.formatMessage({ id: 'donation.sponsorshipSportTitle', defaultMessage: 'Parrainage "Sport"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipSportDescription', defaultMessage: "Offrez-lui l'opportunité de s'épanouir pleinement :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipSportItem1Label', defaultMessage: "Encouragez l'activité physique régulière :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipSportItem1Desc', defaultMessage: "Pour cultiver son bien-être et sa vitalité." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipSportItem2Label', defaultMessage: "Soutenez la diversité des sports :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipSportItem2Desc', defaultMessage: "Pour découvrir de nouvelles passions et développer ses talents." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipSportItem3Label', defaultMessage: "Offrez un équipement adapté :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipSportItem3Desc', defaultMessage: "Pour pratiquer en toute sécurité et avec plaisir." }),
                },
            ],
            image: "/donation/Sport.png",
        },
        "200": {
            title: intl.formatMessage({ id: 'donation.sponsorshipHealthTitle', defaultMessage: 'Parrainage "Santé"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipHealthDescription', defaultMessage: "Prenez soin de sa santé, un cadeau pour la vie :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipHealthItem1Label', defaultMessage: "Assurez l'accès aux soins essentiels :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipHealthItem1Desc', defaultMessage: "Consultations médicales, vaccins, et bilans réguliers." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipHealthItem2Label', defaultMessage: "Offrez des traitements adaptés :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipHealthItem2Desc', defaultMessage: "Médecins spécialisés, soins dentaires, et suivi personnalisé." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipHealthItem3Label', defaultMessage: "Promouvez l'hygiène et le bien-être :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipHealthItem3Desc', defaultMessage: "Produits d'hygiène, sensibilisation aux bonnes pratiques pour une vie saine." }),
                },
            ],
            image: "/donation/santé.png",
        },
        "300": {
            title: intl.formatMessage({ id: 'donation.sponsorshipClothingTitle', defaultMessage: 'Parrainage "Habillement"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipClothingDescription', defaultMessage: "Offrez-lui la dignité et le confort à chaque saison :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipClothingItem1Label', defaultMessage: "Des vêtements adaptés :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipClothingItem1Desc', defaultMessage: "À son âge et son environnement." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipClothingItem2Label', defaultMessage: "Une tenue pour chaque occasion :" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipClothingItem2Desc', defaultMessage: "Pour se sentir confiant, que ce soit à l'école ou lors d'événements spéciaux." }),
                },
            ],
            image: "/donation/Vetements.png",
        },
        "500": {
            title: intl.formatMessage({ id: 'donation.sponsorshipEssentialTitle', defaultMessage: 'Parrainage "Essentiel"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipEssentialDescription', defaultMessage: "Apportez un soutien vital à un enfant :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem1Label', defaultMessage: "Alimentation saine:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem1Desc', defaultMessage: "Pour lui permettre de bien grandir." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem2Label', defaultMessage: "Soins médicaux:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem2Desc', defaultMessage: "Pour garantir sa bonne santé." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem3Label', defaultMessage: "Hygiène adaptée:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEssentialItem3Desc', defaultMessage: "Pour préserver sa dignité." }),
                },
            ],
            image: "/donation/plat.png",
        },
        "800": {
            title: intl.formatMessage({ id: 'donation.sponsorshipEducationTitle', defaultMessage: 'Parrainage "Education"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipEducationDescription', defaultMessage: "Investissez dans l'avenir d'un enfant :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEducationItem1Label', defaultMessage: "Assurez sa scolarité:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEducationItem1Desc', defaultMessage: "Pour lui ouvrir les portes du savoir." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEducationItem2Label', defaultMessage: "Proposez des activités extrascolaires:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEducationItem2Desc', defaultMessage: "Pour enrichir son quotidien." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipEducationItem3Label', defaultMessage: "Offrez des sorties sportives et culturelles:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipEducationItem3Desc', defaultMessage: "Pour nourrir son esprit et son corps." }),
                },
            ],
            image: "/donation/edu.png",
        },
        "1900": {
            title: intl.formatMessage({ id: 'donation.sponsorshipFlightTitle', defaultMessage: 'Parrainage "Envol"' }),
            description: intl.formatMessage({ id: 'donation.sponsorshipFlightDescription', defaultMessage: "Transformez un mois entier dans la vie d'un enfant :" }),
            items: [
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipFlightItem1Label', defaultMessage: "Hébergement:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipFlightItem1Desc', defaultMessage: "Offrez un toit sûr et chaleureux." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipFlightItem2Label', defaultMessage: "Alimentation équilibrée:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipFlightItem2Desc', defaultMessage: "Pour nourrir son corps et sa santé." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipFlightItem3Label', defaultMessage: "Soins médicaux et hygiène:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipFlightItem3Desc', defaultMessage: "Pour veiller à son bien-être." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipFlightItem4Label', defaultMessage: "Scolarité:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipFlightItem4Desc', defaultMessage: "Ouvrez-lui les portes du savoir." }),
                },
                {
                    label: intl.formatMessage({ id: 'donation.sponsorshipFlightItem5Label', defaultMessage: "Loisirs épanouissants:" }),
                    description: intl.formatMessage({ id: 'donation.sponsorshipFlightItem5Desc', defaultMessage: "Pour enrichir son quotidien." }),
                },
            ],
            image: "/donation/edd.png",
        },
    };

    const handleAmountChange = (amount) => {
        setSelectedAmount(amount);
        setCustomAmount("");
        updateDonationDetails(amount, donationType);
        setShowThirdCard(true);
    };

    const handleDonationTypeChange = (type) => {
        setDonationType(type);
        updateDonationDetails(selectedAmount || customAmount, type);
        setShowThirdCard(true);
    };

    const handleCustomAmountChange = (e) => {
        const value = e.target.value;
        setSelectedAmount(null);
        setCustomAmount(value);
        updateDonationDetails(value, donationType);
        setShowThirdCard(true);
    };

    const updateDonationDetails = (amount, type) => {
        const details = {
            amount: amount,
            type: type,
        };
        setDonationDetails(details);
    };

    const handleProceedToDonation = () => {
        const selectedPaymentMethod = paymentMethods.find(
            (method) => method.id === paymentMethod
        );
        const montant = Number(selectedAmount || customAmount);

        if (!selectedAmount && !customAmount) {
            toast.error(intl.formatMessage({ id: 'toast.chooseAmount', defaultMessage: "Veuillez choisir un montant avant de procéder au don." }));
            return;
        } else if (!paymentMethod) {
            toast.error(intl.formatMessage({ id: 'toast.choosePaymentMethod', defaultMessage: "Veuillez choisir un type de paiement avant de procéder au don." }));
            return;
        } else if (montant < 10) {
            toast.error(intl.formatMessage({ id: 'toast.amountMinError', defaultMessage: "Le montant doit être supérieur ou égal à 10 DH." }));
            return;
        } else if (!isPrivacyAccepted) {
            toast.error(intl.formatMessage({ id: 'toast.privacyNotAccepted', defaultMessage: "Veuillez accepter la politique de confidentialité." }));
            return;
        } else if (!captchaValue) {
            toast.error(intl.formatMessage({ id: 'toast.captchaNotCompleted', defaultMessage: "Veuillez compléter le captcha." }));
            return;
        } else if ([1, 2, 3].includes(paymentMethod)) {
            setSelectedMethod(selectedPaymentMethod);
            setIsModalOpen(true);
        } else if ([4, 5].includes(paymentMethod)) {
            setSelectedMethod(selectedPaymentMethod);
            setShowForm(true);
        }
        setCaptchaValue(null);
        if (window.grecaptcha) {
            window.grecaptcha.reset();
        }
    };

    const CMIpaymentProcess = async (event = null) => {
        if (event?.preventDefault) event.preventDefault();

        console.log("Début du processus CMI...");

        try {
            const response = await fetch('https://api-mmcansh33q-uc.a.run.app/v1/cmi/createCmi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullname: userData && userData.fullName && userData.fullName.trim() !== "" ? userData.fullName.trim() : "Anonyme",
                    email: userData && userData.email && userData.email.trim() !== ""
                        ? userData.email.trim()
                        : "Anonyme@gmail.com",
                    telephone: userData && userData.phone && userData.phone.trim() !== ""
                        ? userData.phone.trim()
                        : "06XXXXXXXX",
                    amount: selectedAmount || customAmount,
                    type: donationType,
                }),
            });

            const data = await response.json();

            if (data.paymentUrl && data.params) {
                const form = document.createElement('form');
                form.method = 'POST';
                form.action = data.paymentUrl;

                Object.entries(data.params).forEach(([key, value]) => {
                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = key;
                    input.value = value;
                    form.appendChild(input);
                });

                document.body.appendChild(form);
                form.submit();
            } else {
                console.error('Paramètres de paiement manquants ou URL invalide');
            }

        }
        catch (error) {
            console.error('Erreur lors du paiement :', error);
            toast.error(intl.formatMessage({ id: 'toast.paymentError', defaultMessage: 'Une erreur est survenue lors du paiement.' }));
        }
    };

    const PaypalpaymentProcess = async (event = null) => {
        if (event?.preventDefault) event.preventDefault();

        console.log("Début du processus de paiement PayPal...");

        const typeDon = donationType || "default";
        const nom = userData?.fullName?.trim() || "Anonyme";
        const email = userData?.email?.trim() || "anonyme@gmail.com";
        const telephone = userData?.phone?.trim() || "06XXXXXXXX";
        const entreprise = userData?.company?.trim() || "Anonyme";
        const montant = Number(selectedAmount || customAmount);

        try {
            const response = await fetch("https://api-mmcansh33q-uc.a.run.app/v1/don/payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    typeDon,
                    nom,
                    email,
                    telephone,
                    entreprise,
                    montant
                })
            });

            const data = await response.json();

            if (data.approvalUrl) {
                window.location.href = data.approvalUrl;
            } else {
                console.error("Erreur : aucune URL de paiement reçue.");
                toast.error(intl.formatMessage({ id: 'toast.paymentError', defaultMessage: "Une erreur est survenue lors de la création du paiement." }));
            }
        } catch (error) {
            console.error("Erreur lors du paiement PayPal :", error);
            toast.error(intl.formatMessage({ id: 'toast.paymentError', defaultMessage: "Une erreur est survenue lors du paiement." }));
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();

        if (userData && !userData.email) {
            toast.error(intl.formatMessage({ id: 'toast.enterEmail', defaultMessage: "Veuillez entrer votre adresse e-mail." }));
            return;
        }

        if (paymentMethod === 5) {
            CMIpaymentProcess();
        } else if (paymentMethod === 4) {
            PaypalpaymentProcess();
        }
    };

    const selectedContent = contentByAmount[selectedAmount] || {
        title: intl.formatMessage({ id: 'donation.sponsorshipCustomTitle', defaultMessage: 'Parrainage "Personnalisé"' }),
        description: intl.formatMessage({ id: 'donation.sponsorshipCustomDescription', defaultMessage: "Soutien personnalisé pour un enfant :" }),
        items: [
            {
                label: intl.formatMessage({ id: 'donation.sponsorshipCustomItem1Label', defaultMessage: "Montant personnalisé" }),
                description: intl.formatMessage({ id: 'donation.sponsorshipCustomItem1Desc', defaultMessage: "pour répondre à des besoins spécifiques." }),
            },
        ],
        image: "/donation/plat.png",
    };

    const paymentMethods = [
        {
            id: 1,
            label: intl.formatMessage({ id: 'donation.bankTransfer', defaultMessage: "Virement bancaire" }),
            image: "/donation/1.png",
            desc: intl.formatMessage({ id: 'donation.payWithCreditCard', defaultMessage: "Payer avec votre carte bancaire" }),
            popup: "/donation/popUp/2.png",
        },
        {
            id: 2,
            label: intl.formatMessage({ id: 'donation.check', defaultMessage: "Chèque" }),
            image: "/donation/2.png",
            desc: intl.formatMessage({ id: 'donation.payWithPayPal', defaultMessage: "Payer avec votre compte PayPal" }),
            popup: "/donation/popUp/1.png",
        },
        {
            id: 3,
            label: intl.formatMessage({ id: 'donation.cash', defaultMessage: "Cash" }),
            image: "/donation/3.png",
            desc: intl.formatMessage({ id: 'donation.donateByCheck', defaultMessage: "Faire un don par chèque" }),
            popup: "/donation/popUp/3.png",
        },
        {
            id: 4,
            label: intl.formatMessage({ id: 'donation.payPal', defaultMessage: "PayPal" }),
            image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png",
            desc: intl.formatMessage({ id: 'donation.donateByBankTransfer', defaultMessage: "Faire un don par virement bancaire" }),
        },
        {
            id: 5,
            label: intl.formatMessage({ id: 'donation.creditCard', defaultMessage: "Carte bancaire" }),
            image: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/donation%2Fpayment%20method%2Flogo_cmi.png?alt=media&token=df40be6d-db1b-489a-8d9f-c6a95eb6f23f",
            desc: intl.formatMessage({ id: 'donation.payWithCMI', defaultMessage: "Payer avec CMI" })
        },
    ];

    const Modal = ({ method, amount, onClose }) => {
        return (
            <div
                className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6"
                onClick={onClose}
            >
                <div className="bg-white rounded-3xl shadow-lg text-center">
                    {method && (
                        <>
                            <img
                                src={method.popup}
                                alt={method.label}
                                className="md:w-[70rem] md:h-[40rem] mx-auto rounded-3xl shadow-md"
                            />
                        </>
                    )}
                </div>
            </div>
        );
    };

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);

        window.onCaptchaChange = (response) => {
            setCaptchaValue(response);
        };

        return () => {
            document.body.removeChild(script);
            delete window.onCaptchaChange;
        };
    }, []);

    return (
        <main>
            <div className="flex min-h-screen flex-col items-center justify-between p-5 bg-[url('/donation/background.png')] bg-cover">
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                />

                <motion.header
                    initial="hidden"
                    whileInView="visible"
                    variants={fadeIn}
                    className="p-4 text-3xl md:text-4xl font-bold text-center mb-16 relative"
                >
                    <FormattedMessage id="donation.title" defaultMessage="FAIRE UN DON" />
                    <motion.div
                        className="w-24 md:w-48 h-1 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8 }}
                    />
                </motion.header>

                <motion.header
                    className="text-center"
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                >
                    <h1 className="text-3xl md:text-6xl font-bold mt-2">
                        <span className="text-gray-800">
                            <FormattedMessage id="donation.yourSupport" defaultMessage="Votre soutien " />
                        </span>
                        <motion.span
                            className="text-yellow-300"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <FormattedMessage id="donation.changeChildLife" defaultMessage="changera la vie d'un enfant." />
                        </motion.span>
                    </h1>
                    <motion.img
                        src="/donation/bas.png"
                        alt={intl.formatMessage({ id: 'app.decorativeSignAlt', defaultMessage: 'Flèche décorative' })}
                        className="w-24 h-12 md:w-48 md:h-24 mt-4 self-start"
                        animate={{ rotate: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.header>

                <section className="flex flex-col gap-10 md:p-8 mb-5 w-full max-w-full mx-auto">
                    <motion.div
                        className="flex flex-col lg:flex-row justify-center gap-6"
                        variants={staggerChildren}
                        initial="hidden"
                        whileInView="visible"
                    >
                        {/* Amount Card */}
                        <motion.div
                            variants={cardVariants}
                            className={`bg-[#cc2229] p-4 md:p-8 rounded-3xl shadow-md border border-gray-500 ${showThirdCard ? "w-full lg:w-1/4" : "w-full lg:w-[25rem]"
                            }`}
                        >
                            <h2 className="md:text-4xl text-white font-bold mb-4">
                                <FormattedMessage id="donation.chooseAmount" defaultMessage="Choisissez le montant" />
                            </h2>

                            <div className="mb-4 flex justify-center">
                                <div className="flex gap-4  justify-center">
                                    <motion.button
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        whileTap="tap"
                                        className={`py-2 px-8 md:px-10 rounded-full ${donationType === intl.formatMessage({ id: 'donation.monthly', defaultMessage: "Mensuel" })
                                            ? "bg-yellow-300 text-red-700"
                                            : "bg-white text-red-700 border border-yellow-300"
                                        }`}
                                        onClick={() => handleDonationTypeChange(intl.formatMessage({ id: 'donation.monthly', defaultMessage: "Mensuel" }))}
                                    >
                                        <FormattedMessage id="donation.monthly" defaultMessage="Mensuel" />
                                    </motion.button>
                                    <motion.button
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        whileTap="tap"
                                        className={`py-2 px-8 md:px-10 rounded-full ${donationType === intl.formatMessage({ id: 'donation.oneTime', defaultMessage: "Ponctuel" })
                                            ? "bg-yellow-300 text-red-700"
                                            : "bg-white text-red-700 border border-yellow-300"
                                        }`}
                                        onClick={() => handleDonationTypeChange(intl.formatMessage({ id: 'donation.oneTime', defaultMessage: "Ponctuel" }))}
                                    >
                                        <FormattedMessage id="donation.oneTime" defaultMessage="Ponctuel" />
                                    </motion.button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                                {[
                                    "100",
                                    "200",
                                    "300",
                                    "500",
                                    "800",
                                    "1900",
                                ].map((amount) => (
                                    <motion.button
                                        key={amount}
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        whileTap="tap"
                                        className={`py-4 px-2  rounded-2xl text-lg border-2 border-yellow-300 ${selectedAmount === amount
                                            ? "bg-[#FCE8F3] text-red-700 font-bold"
                                            : "bg-red-700 text-white font-bold"
                                        }`}
                                        onClick={() => handleAmountChange(amount)}
                                    >
                                        {amount} DH
                                    </motion.button>
                                ))}
                            </div>

                            <motion.input
                                whileFocus={{ scale: 1.02 }}
                                type="number"
                                placeholder={intl.formatMessage({ id: 'donation.customAmountPlaceholder', defaultMessage: "Montant personnalisé en DHS" })}
                                value={customAmount}
                                onChange={handleCustomAmountChange}
                                className="bg-white text-red-700 py-2 px-4 rounded-full w-full mt-4 border-2 border-yellow-300 focus:outline-none focus:border-red-700"
                            />

                            <div className="grid grid-cols-3 gap-4 mt-4 justify-center">
                                {paymentMethods.map((method) => (
                                    <div key={method.id} className="flex flex-col items-center gap-2" >
                                        <motion.button key={method.id} variants={buttonVariants} whileHover="hover" whileTap="tap"
                                                       className={`bg-white p-4  rounded-2xl justify-items-center shadow-md ${paymentMethod === method.id
                                                           ? "bg-yellow-300 text-red-700 font-bold"
                                                           : "bg-red-700 text-white font-bold"
                                                       }`}
                                                       onClick={() => setPaymentMethod(method.id)} >
                                            {/* Changed to next/image for potential priority prop if you use it */}
                                            <Image
                                                src={method.image}
                                                alt={method.label}
                                                width={56} // Approximate w-14 (56px)
                                                height={44} // Approximate h-11 (44px)
                                                className={` ${method.id === 4 || method.id === 5 || method.id === 6
                                                    ? ""
                                                    : "object-cover"
                                                }`}
                                                // No priority prop here unless this is a critical LCP image
                                            />
                                        </motion.button>
                                        <span className="text-xs block mt-0 text-center text-white">
                                            {method.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <motion.button
                                variants={buttonVariants}
                                whileHover="hover"
                                whileTap="tap"
                                className="block mx-auto bg-yellow-300 text-red-700 font-semibold py-3 px-10 rounded-full mt-8 shadow-2xl border-2 border-yellow-400"
                                onClick={handleProceedToDonation}
                            >
                                <FormattedMessage id="donation.proceedToDonation" defaultMessage="Procéder au don" />
                            </motion.button>

                            <div className="mt-6 flex items-center justify-center">
                                <input
                                    type="checkbox"
                                    id="privacyPolicy"
                                    checked={isPrivacyAccepted}
                                    onChange={(e) => setIsPrivacyAccepted(e.target.checked)}
                                    className="mr-2 h-4 w-4 text-red-700 focus:ring-red-700 border-gray-300 rounded"
                                />
                                <label htmlFor="privacyPolicy" className="text-white text-sm">
                                    <FormattedMessage
                                        id="donation.acceptPrivacyPolicy"
                                        defaultMessage="J'accepte la {privacyPolicyLink}"
                                        values={{
                                            privacyPolicyLink: (
                                                <button
                                                    type="button"
                                                    onClick={() => setIsPrivacyModalOpen(true)}
                                                    className="text-yellow-300 hover:text-yellow-400 underline"
                                                >
                                                    <FormattedMessage id="donation.privacyPolicy" defaultMessage="politique de confidentialité" />
                                                </button>
                                            ),
                                        }}
                                    />
                                </label>
                            </div>

                            <div className="mt-6 flex justify-center">
                                <div
                                    className="g-recaptcha"
                                    data-sitekey="6LePYC0rAAAAAPYanTVgTBqhAvppr3j2MyICOgQZ"
                                    data-callback="onCaptchaChange"
                                ></div>
                            </div>

                            {isModalOpen && (
                                <Modal
                                    method={selectedMethod}
                                    amount={selectedAmount}
                                    onClose={() => setIsModalOpen(false)}
                                />
                            )}

                            {isPrivacyModalOpen && (
                                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6 z-50">
                                    <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
                                        <div className="bg-red-700 text-white py-4 px-6 rounded-xl mb-6 relative">
                                            <h2 className="text-xl font-bold">
                                                <FormattedMessage id="donation.privacyPolicy" defaultMessage="Politique de Confidentialité" />
                                            </h2>
                                            <button
                                                onClick={() => setIsPrivacyModalOpen(false)}
                                                className="absolute top-2 right-3 bg-white bg-opacity-20 text-white hover:bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center"
                                                aria-label={intl.formatMessage({ id: 'app.close', defaultMessage: 'Fermer' })}
                                            >
                                                ✕
                                            </button>
                                        </div>
                                        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: privacyPolicyText }} />
                                        <div className="mt-6 flex justify-end">
                                            <button
                                                onClick={() => setIsPrivacyModalOpen(false)}
                                                className="px-6 py-2 bg-red-700 text-white rounded-full hover:bg-red-800"
                                            >
                                                <FormattedMessage id="app.close" defaultMessage="Fermer" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Sponsorship or Form Card */}
                        {(showThirdCard && !showForm) && (
                            <motion.div
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                className="bg-[#fdc000] p-4 rounded-3xl shadow-lg w-full lg:w-1/4 border border-red-700"
                            >
                                <h2 className="text-3xl text-red-700 font-extrabold mb-4 mx-10 text-center">
                                    {selectedContent.title}
                                </h2>
                                <p className="text-gray-800 mb-4">{selectedContent.description}</p>
                                <motion.ul
                                    variants={staggerChildren}
                                    initial="hidden"
                                    animate="visible"
                                    className="list-none ml-5 mb-4"
                                >
                                    {selectedContent.items.map((item, index) => (
                                        <motion.li
                                            key={index}
                                            variants={fadeIn}
                                            className="mb-2 flex items-start"
                                        >
                                            <Image
                                                src="/donation/check .svg"
                                                alt={intl.formatMessage({ id: 'app.checkIconAlt', defaultMessage: 'Checkmark' })}
                                                width={32} // w-8
                                                height={32} // h-8
                                            />
                                            <span className="mt-0.5">
                                                <span className="text-red-700 font-bold">{item.label}</span>{" "}
                                                <br /> {item.description}
                                            </span>
                                        </motion.li>
                                    ))}
                                </motion.ul>
                                <Image
                                    src={selectedContent.image}
                                    alt={selectedContent.title}
                                    width={400} // Example width, adjust as needed based on your images
                                    height={192} // Example height (h-48 = 192px)
                                    className="mb-4 rounded-3xl h-48 w-full"
                                    // You might consider priority={true} if this image is above the fold (LCP)
                                />
                                <div className="flex items-center mb-4 justify-end">
                                    <span className="text-gray-800 text-xl font-bold mr-2">
                                        <FormattedMessage id="donation.donationType" defaultMessage="Type de don" />
                                    </span>
                                    <motion.div
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        className="bg-red-700 text-yellow-300 py-1 px-4 rounded-3xl ml-3"
                                    >
                                        {donationDetails ? donationDetails.type : <FormattedMessage id="donation.monthly" defaultMessage="Mensuel" />}
                                    </motion.div>
                                </div>
                                {donationDetails?.amount && (
                                    <div className="flex items-center justify-end">
                                        <Image
                                            src="/donation/gauche.png"
                                            alt={intl.formatMessage({ id: 'app.moneyIconAlt', defaultMessage: 'Money icon' })}
                                            width={64} // w-16
                                            height={32} // h-8
                                            className="mr-2 mb-2"
                                        />
                                        <span className="text-gray-800 text-xl font-bold mr-2">
                                            <FormattedMessage id="donation.amount" defaultMessage="Montant" />
                                        </span>
                                        <motion.div
                                            variants={buttonVariants}
                                            whileHover="hover"
                                            className="bg-red-700 text-yellow-300 py-1 px-4 rounded-3xl ml-3"
                                        >
                                            {donationDetails.amount} DH
                                        </motion.div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {showForm && (
                            <motion.div
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                className="bg-yellow-300 p-4 rounded-3xl shadow-lg w-full lg:w-1/4 border border-red-700"
                            >
                                <h2 className="text-5xl text-red-700 font-extrabold my-4 mx-8 text-center">
                                    <FormattedMessage id="donation.contactFormTitle" defaultMessage="Fiche contact" />
                                </h2>
                                <p className="text-md font-semibold text-white md:mt-8">
                                    <FormattedMessage id="donation.personalDataNotice" defaultMessage="Vos données personnelles sont confidentielles et utilisées à des fins administratives." />
                                </p>
                                <form onSubmit={handleFormSubmit} className="space-y-4 md:my-16">
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder={intl.formatMessage({ id: 'donation.emailPlaceholder', defaultMessage: "Adresse e-mail *" })}
                                        className="w-full p-2 rounded-lg border border-gray-300"
                                        value={userData.email}
                                        onChange={handleChange}
                                    />
                                    <input
                                        name="fullName"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: 'donation.fullNamePlaceholder', defaultMessage: "Nom complet" })}
                                        className="w-full p-2 rounded-lg border border-gray-300"
                                        value={userData.fullName}
                                        onChange={handleChange}
                                    />
                                    <input
                                        name="phone"
                                        type="tel"
                                        placeholder={intl.formatMessage({ id: 'donation.phonePlaceholder', defaultMessage: "Téléphone" })}
                                        className="w-full p-2 rounded-lg border border-gray-300"
                                        value={userData.phone}
                                        onChange={handleChange}
                                    />
                                    <motion.button
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        whileTap="tap"
                                        type="submit"
                                        className="bg-red-700 text-white py-2 px-6 rounded-xl w-full mt-4"
                                    >
                                        <FormattedMessage id="donation.finalizeDonation" defaultMessage="Finaliser mon don" />
                                    </motion.button>
                                </form>
                                <div className="flex items-center mt-4 justify-end">
                                    <span className="text-gray-800 text-xl font-bold mr-2">
                                        <FormattedMessage id="donation.donationType" defaultMessage="Type de don" />
                                    </span>
                                    <motion.div
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        className="bg-red-700 text-yellow-300 py-1 px-4 rounded-3xl ml-3"
                                    >
                                        {donationDetails ? donationDetails.type : <FormattedMessage id="donation.monthly" defaultMessage="Mensuel" />}
                                    </motion.div>
                                </div>
                                {donationDetails?.amount && (
                                    <div className="flex items-center justify-end">
                                        <Image
                                            src="/donation/gauche.png"
                                            alt={intl.formatMessage({ id: 'app.moneyIconAlt', defaultMessage: 'Money icon' })}
                                            width={64}
                                            height={32}
                                            className="mr-2 mb-2"
                                        />
                                        <span className="text-gray-800 text-xl font-bold mr-2">
                                            <FormattedMessage id="donation.amount" defaultMessage="Montant" />
                                        </span>
                                        <motion.div
                                            variants={buttonVariants}
                                            whileHover="hover"
                                            className="bg-red-700 text-yellow-300 py-1 px-4 rounded-3xl ml-3"
                                        >
                                            {donationDetails.amount} DH
                                        </motion.div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* Image Card */}
                        <motion.div
                            variants={cardVariants}
                            className={`p-8 rounded-3xl shadow-lg bg-[url('/donation/photo.png')] bg-cover bg-center shadow-md border border-gray-500 min-h-[30rem] ${showThirdCard ? "w-full lg:w-1/3" : "w-full lg:w-[50rem]"
                            }`}
                        />
                    </motion.div>
                </section>

                {/* Contact Section */}
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    variants={fadeIn}
                    className="text-center bg-red-700 text-white p-8 md:p-20 w-full m-0"
                >
                    <h2 className="text-3xl font-bold underline decoration-yellow-300 underline-offset-8 decoration-4">
                        <FormattedMessage id="donation.contactTitle" defaultMessage="CONTACT" />
                    </h2>
                    <motion.div
                        variants={staggerChildren}
                        className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8"
                    >
                        <div className="justify-center mt-4">
                            <ul className="list-none flex flex-col text-sm sm:text-base md:text-lg">
                                {[
                                    {
                                        icon: "/donation/phone.svg",
                                        label: <FormattedMessage id="donation.generalDirection" defaultMessage="Direction Générale :" />,
                                        content: "+212 610 02 35 55",
                                    },
                                    {
                                        icon: "/donation/mail.svg",
                                        content: "direction@babrayan.ma",
                                    },
                                    {
                                        icon: "/donation/localisation.svg",
                                        content: <FormattedMessage id="donation.address" defaultMessage="4 rue Bayt Lahm, Quartier Palmier, Casablanca" />,
                                    },
                                ].map((item, index) => (
                                    <motion.li
                                        key={index}
                                        variants={fadeIn}
                                        className="flex items-center space-x-2 md:space-x-4 mb-2 md:mb-3"
                                    >
                                        <Image
                                            src={item.icon}
                                            alt={intl.formatMessage({ id: 'app.contactIconAlt', defaultMessage: `Contact ${index + 1}` })}
                                            width={item.icon.includes('phone') ? 32 : item.icon.includes('mail') ? 32 : 32} // Adjust based on actual sizes, w-8 = 32px
                                            height={item.icon.includes('phone') ? 32 : item.icon.includes('mail') ? 32 : 32} // h-8 = 32px
                                            className="sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14"
                                            // No priority here unless critical
                                        />
                                        <div className="flex flex-col md:flex-row md:items-center">
                                            {item.label && (
                                                <span className="text-yellow-300 text-xs sm:text-sm md:text-lg font-medium mr-1 md:mr-2">
                                                    {item.label}
                                                </span>
                                            )}
                                            <span className="text-xs sm:text-sm md:text-lg">
                                                {item.content}
                                            </span>
                                        </div>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </motion.section>
            </div>
        </main>
    );
}