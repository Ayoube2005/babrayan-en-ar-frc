"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useIntl, FormattedMessage } from 'react-intl';
import { privacyPolicyText } from '@/hooks/usePrivacyPolicy';

const contentByAmount = {
    "100": {
        titleId: 'sponsorship.amount100.title',
        descriptionId: "sponsorship.amount100.description",
        items: [
            {
                labelId: "sponsorship.amount100.item1.label",
                descriptionId: "sponsorship.amount100.item1.description",
            },
            {
                labelId: "sponsorship.amount100.item2.label",
                descriptionId: "sponsorship.amount100.item2.description",
            },
            {
                labelId: "sponsorship.amount100.item3.label",
                descriptionId: "sponsorship.amount100.item3.description",
            },
        ],
    },
    "500": {
        titleId: 'sponsorship.amount500.title',
        descriptionId: "sponsorship.amount500.description",
        items: [
            {
                labelId: "sponsorship.amount500.item1.label",
                descriptionId: "sponsorship.amount500.item1.description",
            },
            {
                labelId: "sponsorship.amount500.item2.label",
                descriptionId: "sponsorship.amount500.item2.description",
            },
            {
                labelId: "sponsorship.amount500.item3.label",
                descriptionId: "sponsorship.amount500.item3.description",
            },
        ],
    },
    "800": {
        titleId: 'sponsorship.amount800.title',
        descriptionId: "sponsorship.amount800.description",
        items: [
            {
                labelId: "sponsorship.amount800.item1.label",
                descriptionId: "sponsorship.amount800.item1.description",
            },
            {
                labelId: "sponsorship.amount800.item2.label",
                descriptionId: "sponsorship.amount800.item2.description",
            },
            {
                labelId: "sponsorship.amount800.item3.label",
                descriptionId: "sponsorship.amount800.item3.description",
            },
        ],
    },
};

const paymentMethods = [
    {
        id: 1,
        labelId: "sponsorship.paymentMethods.bankTransfer",
        image: "/donation/1.png",
        descId: "sponsorship.paymentMethods.bankTransferDesc",
        popup: "/donation/popUp/2.png",
    },
    {
        id: 2,
        labelId: "sponsorship.paymentMethods.check",
        image: "/donation/2.png",
        descId: "sponsorship.paymentMethods.checkDesc",
        popup: "/donation/popUp/1.png",
    },
    {
        id: 3,
        labelId: "sponsorship.paymentMethods.cash",
        image: "/donation/3.png",
        descId: "sponsorship.paymentMethods.cashDesc",
        popup: "/donation/popUp/3.png",
    },
    {
        id: 4,
        labelId: "sponsorship.paymentMethods.paypal",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png",
        descId: "sponsorship.paymentMethods.paypalDesc",
    },
    { id: 5, labelId: "sponsorship.paymentMethods.creditCard",
        image: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/donation%2Fpayment%20method%2Flogo_cmi.png?alt=media&token=df40be6d-db1b-489a-8d9f-c6a95eb6f23f",
        descId: "sponsorship.paymentMethods.creditCardDesc"
    },
];

export default function Parrainage() {
    const intl = useIntl();

    const [formData, setFormData] = useState({
        nom: "",
        telephone: "",
        email: "",
        message: "",
    });
    const [selectedPrice, setSelectedPrice] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showUserInfoModal, setShowUserInfoModal] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [isPrivacyAccepted, setIsPrivacyAccepted] = useState(false);
    const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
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

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form submitted");
        console.log("Current price:", selectedPrice);
        console.log("Current payment method:", selectedMethod ? intl.formatMessage({ id: selectedMethod.labelId }) : "None");

        if (!selectedPrice) {
            toast.error(intl.formatMessage({ id: 'sponsorship.form.selectFormulaError' }));
            return;
        }

        if (!selectedMethod) {
            toast.error(intl.formatMessage({ id: 'sponsorship.form.selectPaymentMethodError' }));
            return;
        }

        if (!isPrivacyAccepted) {
            toast.error(intl.formatMessage({ id: 'sponsorship.form.acceptPrivacyPolicyError' }));
            return;
        }

        if (!captchaValue) {
            toast.error(intl.formatMessage({ id: 'toast.captchaNotCompleted' }));
            return;
        }

        setCaptchaValue(null);
        if (window.grecaptcha) {
            window.grecaptcha.reset();
        }

        console.log("Proceeding with submission");

        if (selectedMethod.id === 4 || selectedMethod.id === 5) {
            setShowUserInfoModal(true);
        } else if (selectedMethod.popup) {
            setShowModal(true);
        }
    };
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    const staggerContainer = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.2 } },
    };

    const Modal = ({ method, amount, onClose }) => {
        return (
            <div
                className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6 z-50"
                onClick={(e) => e.target === e.currentTarget && onClose()}
            >
                <div className="bg-white rounded-3xl shadow-lg text-center">
                    <div className="bg-red-700 text-white py-4 px-6 rounded-t-3xl relative">
                        <h2 className="text-2xl font-bold">
                            <FormattedMessage
                                id="sponsorship.modal.sponsorshipAmount"
                                values={{ amount: amount }}
                            />
                        </h2>
                        <p className="text-lg">
                            <FormattedMessage
                                id="sponsorship.modal.paymentBy"
                                values={{ method: intl.formatMessage({ id: method.labelId }) }}
                            />
                        </p>
                        <button
                            onClick={onClose}
                            className="absolute top-2 right-3 bg-white bg-opacity-20 text-white hover:bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center"
                            aria-label={intl.formatMessage({ id: "ariaLabel.close" })}
                        >
                            ✕
                        </button>
                    </div>
                    {method && method.popup && (
                        <div className="relative">
                            <img
                                src={method.popup}
                                alt={intl.formatMessage({ id: method.labelId })}
                                className="md:w-[70rem] md:h-[35rem] mx-auto shadow-md"
                            />
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const buttonVariants = {
        hover: {
            scale: 1.05,
            transition: { duration: 0.3 },
        },
        tap: {
            scale: 0.95,
            transition: { duration: 0.3 },
        },
    };

    const handleMethodClick = (method) => {
        setPaymentMethod(method.id);
        setSelectedMethod(method);
    };

    const closeModal = () => {
        setShowModal(false);
        setShowUserInfoModal(false);
        setIsPrivacyModalOpen(false);
    };

    const UserInfoModal = ({ onClose, paymentMethod }) => {
        const [userInfo, setUserInfo] = useState({
            fullName: '',
            email: '',
            phone: '',
        });

        const handleChange = (e) => {
            setUserInfo({
                ...userInfo,
                [e.target.name]: e.target.value
            });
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
                        fullname: userInfo && userInfo.fullName && userInfo.fullName.trim() !== "" ? userInfo.fullName.trim() : "Anonyme",
                        email: userInfo && userInfo.email && userInfo.email.trim() !== ""
                            ? userInfo.email.trim()
                            : "Anonyme@gmail.com",

                        telephone: userInfo && userInfo.phone && userInfo.phone.trim() !== ""
                            ? userInfo.phone.trim()
                            : "06XXXXXXXX",

                        amount: selectedPrice,
                        type: "Parrainage",
                    }),
                });

                const data = await response.json();

                toast.success(intl.formatMessage({ id: 'sponsorship.payment.cmiSuccessToast' }));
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
                toast.error(intl.formatMessage({ id: 'sponsorship.payment.errorToast' }));
            }
        };

        const PaypalpaymentProcess = async (event = null) => {
            if (event?.preventDefault) event.preventDefault();

            console.log("Début du processus de paiement PayPal...");

            const typeDon = "Parrainage";
            const nom = userInfo?.fullName?.trim() || "Anonyme";
            const email = userInfo?.email?.trim() || "anonyme@gmail.com";
            const telephone = userInfo?.phone?.trim() || "06XXXXXXXX";
            const montant = Number(selectedPrice);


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
                        montant
                    })
                });

                const data = await response.json();

                toast.success(intl.formatMessage({ id: 'sponsorship.payment.paypalSuccessToast' }));
                if (data.approvalUrl) {
                    window.location.href = data.approvalUrl;
                } else {
                    console.error("Erreur : aucune URL de paiement reçue.");
                    toast.error(intl.formatMessage({ id: 'sponsorship.payment.errorToast' }));
                }
            } catch (error) {
                console.error("Erreur lors du paiement PayPal :", error);
                toast.error(intl.formatMessage({ id: 'sponsorship.payment.errorToast' }));
            }
        };

        const handleSubmitPayment = (e) => {
            e.preventDefault();
            console.log("Payment form submitted");
            console.log("Email:", userInfo.email);
            console.log("Full Name:", userInfo.fullName);
            console.log("Phone:", userInfo.phone);

            if (!userInfo.email) {
                console.log("Email is empty, showing error toast");
                toast.error(intl.formatMessage({ id: 'sponsorship.payment.emailRequired' }));
                return;
            }

            if (paymentMethod === 5) {
                CMIpaymentProcess();
            } else if (paymentMethod === 4) {
                PaypalpaymentProcess();
            }
        };

        const methodObj = paymentMethods.find(m => m.id === paymentMethod);
        const methodLabel = methodObj ? intl.formatMessage({ id: methodObj.labelId }) : '';

        return (
            <div
                className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6 z-50"
                onClick={(e) => e.target === e.currentTarget && onClose()}
            >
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
                <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-xl">
                    <div className="bg-red-700 text-white py-4 px-6 rounded-xl mb-6 relative">
                        <h2 className="text-xl font-bold">
                            <FormattedMessage
                                id="sponsorship.modal.sponsorshipAmount"
                                values={{ amount: selectedPrice }}
                            />
                        </h2>
                        <p className="text-lg">
                            <FormattedMessage
                                id="sponsorship.modal.paymentBy"
                                values={{ method: methodLabel }}
                            />
                        </p>
                        <button
                            onClick={onClose}
                            className="absolute top-2 right-3 bg-white bg-opacity-20 text-white hover:bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center"
                            aria-label={intl.formatMessage({ id: "ariaLabel.close" })}
                        >
                            ✕
                        </button>
                    </div>
                    <h3 className="text-xl font-bold text-red-700 mb-6 text-center">
                        {paymentMethod === 4
                            ? intl.formatMessage({ id: 'sponsorship.userInfoModal.payWithPayPal' })
                            : intl.formatMessage({ id: 'sponsorship.userInfoModal.payWithCreditCard' })
                        }
                    </h3>
                    <form onSubmit={handleSubmitPayment} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">
                                {intl.formatMessage({ id: 'sponsorship.userInfoModal.emailLabel' })}*
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={userInfo.email}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">
                                {intl.formatMessage({ id: 'sponsorship.userInfoModal.fullNameLabel' })}
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={userInfo.fullName}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">
                                {intl.formatMessage({ id: 'sponsorship.userInfoModal.phoneLabel' })}
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={userInfo.phone}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
                            />
                        </div>
                        <div className="flex justify-center gap-4 pt-4">
                            <button type="button" onClick={onClose} className="px-6 py-2 bg-gray-200 rounded-full text-gray-800 font-semibold hover:bg-gray-300">
                                {intl.formatMessage({ id: 'sponsorship.userInfoModal.cancelButton' })}
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-yellow-300 rounded-full text-red-700 font-semibold hover:bg-yellow-400">
                                {intl.formatMessage({ id: 'sponsorship.userInfoModal.proceedToPaymentButton' })}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
        <main>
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
            <div className="">
                {/* Header */}
                <motion.h1
                    className="p-4 text-2xl md:text-4xl font-bold text-center my-10 relative"
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    {intl.formatMessage({ id: "sponsorship.header.title" })}
                    <div className="w-24 md:w-48 h-1 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
                </motion.h1>

                {/* Main section */}
                <motion.div
                    className="grid md:grid-cols-2 gap-8 md:mb-12"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    {/* Left side - Image */}
                    <motion.div
                        className="h-[320px] ml-[-40px] overflow-hidden md:rounded-r-xl"
                        variants={fadeIn}
                    >
                        <Image
                            src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/parrainage%2F11.webp?alt=media&token=0b7b29d7-40fc-4f78-ac6e-437c14bcdef1"
                            alt={intl.formatMessage({ id: "sponsorship.hero.imageAlt" })}
                            width={980}
                            height={300}
                            priority
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Right side - Text content */}
                    <motion.div className="space-y-4 md:mx-4 p-4 md:pr-20" variants={fadeIn}>
                        <h2 className="text-3xl font-semibold">
                            <FormattedMessage
                                id="sponsorship.whySponsor.title"
                                values={{ break: <br /> }}
                            />
                        </h2>
                        <p className="text-gray-600 text-xl ">
                            <FormattedMessage
                                id="sponsorship.whySponsor.p1"
                                values={{ break: <br />, apos: "'" }}
                            />
                        </p>
                        <p className="text-gray-600 text-xl">
                            <FormattedMessage
                                id="sponsorship.whySponsor.p2"
                                values={{ apos: "'" }}
                            />
                        </p>
                        <p className="text-gray-600 text-xl">
                            <FormattedMessage
                                id="sponsorship.whySponsor.p3"
                                values={{ apos: "'" }}
                            />
                        </p>
                    </motion.div>
                </motion.div>

                {/* Contribution section */}
                <motion.div
                    className="grid md:grid-cols-2 gap-8 mb-12"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    <motion.div className="w-full p-6 md:pl-12 md:mb-1" variants={fadeIn}>
                        <h3 className="text-xl font-semibold mb-4">
                            {intl.formatMessage({ id: "sponsorship.contribution.title1" })}
                        </h3>
                        <ul className="space-y-2 text-gray-600">
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.item1" })}</li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.item2" })}</li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.item3" })}</li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.item4" })}</li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.item5" })}</li>
                            <li>
                                - {intl.formatMessage({ id: "sponsorship.contribution.item6" })}
                            </li>
                            <li>
                                - {intl.formatMessage({ id: "sponsorship.contribution.item7" })}
                            </li>
                        </ul>
                        <h3 className="text-xl font-semibold mb-4">
                            <br /> {intl.formatMessage({ id: "sponsorship.contribution.title2" })}
                        </h3>
                        <ul className="space-y-2 text-gray-600">
                            <li>
                                - {intl.formatMessage({ id: "sponsorship.contribution.reportItem" })}
                            </li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.associationProgressItem" })}</li>
                            <li>- {intl.formatMessage({ id: "sponsorship.contribution.lettersDrawingsItem" })}</li>
                        </ul>
                        <h3 className="text-xl font-semibold mt-4 mb-2">
                            {intl.formatMessage({ id: "sponsorship.contribution.furtherTitle" })}
                        </h3>
                        <p className="text-gray-600">
                            - {intl.formatMessage({ id: "sponsorship.contribution.events" })}
                        </p>
                        <p className="font-semibold">
                            <br /> {intl.formatMessage({ id: "sponsorship.contribution.chooseAmount" })}
                        </p>
                        <br />
                        <p className="text-gray-600 font-semibold">
                            {intl.formatMessage({ id: "sponsorship.contribution.formInstruction1" })}
                        </p>
                        <p className="text-gray-600 font-semibold">
                            {intl.formatMessage({ id: "sponsorship.contribution.formInstruction2" })}
                        </p>
                    </motion.div>

                    {/* Image grid */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-2 gap-4 h-[600px] p-4 md:mr-8"
                        variants={staggerContainer}
                    >
                        {[
                            "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/parrainage%2F2.webp?alt=media&token=2de4472b-396c-4602-9890-a4c10c8570a5",
                            "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/parrainage%2F3.webp?alt=media&token=6a7f3445-93a8-4523-9a2b-ff8746addfd3",
                            "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/parrainage%2F4.webp?alt=media&token=9740baf6-bcef-438f-8e22-610cff203047",
                            "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/parrainage%2F5.webp?alt=media&token=a69040ed-499b-449f-9f29-b8d319d7390e"
                        ].map((imgSrc, index) => (
                            <motion.div key={index} variants={fadeIn}>
                                <Image
                                    src={imgSrc}
                                    alt={intl.formatMessage({ id: `sponsorship.imageGrid.imageAlt${index + 1}` })}
                                    width={500}
                                    height={300}
                                    loading="lazy"
                                    className="rounded-2xl h-[300px] w-[500px] shadow-md object-cover"
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Form section */}
                <motion.div
                    className="bg-red-700 p-10"
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <div className="max-w-6xl mx-auto">
                        <h1 className="text-white text-4xl font-bold mb-2">
                            {intl.formatMessage({ id: "sponsorship.form.title1" })}
                        </h1>
                        <h2 className="text-white text-4xl font-bold mb-8">
                            {intl.formatMessage({ id: "sponsorship.form.title2" })}
                            <div className="w-24 md:w-48 h-1 bg-yellow-300 transform mt-2"></div>
                        </h2>
                        <h3 className="text-white text-2xl font-bold mb-8">
                            {intl.formatMessage({ id: "sponsorship.form.chooseFormula" })}
                        </h3>

                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                                {Object.entries(contentByAmount).map(([price, content], index) => {
                                    const isPopular = price === "500";
                                    const isSelected = selectedPrice === parseInt(price);
                                    return (
                                        <div
                                            key={index}
                                            className={`bg-white rounded-lg shadow-lg p-6 transition-all duration-300 h-full cursor-pointer flex flex-col ${isSelected
                                                ? "border-2 border-yellow-300 shadow-xl transform scale-105 z-10"
                                                : "hover:shadow-xl hover:scale-102"
                                            } ${isPopular ? "relative" : ""}`}
                                            onClick={() => setSelectedPrice(parseInt(price))}
                                        >
                                            {isPopular && (
                                                <div className="absolute top-0 right-0 bg-yellow-300 text-red-700 px-3 py-1 rounded-bl-lg font-bold">
                                                    {intl.formatMessage({ id: "sponsorship.form.popularTag" })}
                                                </div>
                                            )}
                                            <div className="mt-4">
                                                <h4 className="text-xl font-bold text-red-700 mb-3">
                                                    {intl.formatMessage({ id: content.titleId })}
                                                </h4>
                                                <p className="text-gray-700 text-sm mb-4">
                                                    {intl.formatMessage({ id: content.descriptionId })}
                                                </p>
                                                <motion.ul
                                                    initial="hidden"
                                                    animate="visible"
                                                    className="list-none mb-4"
                                                >
                                                    {content.items.map((item, index) => (
                                                        <motion.li key={index} variants={fadeIn} className="mb-2 flex items-start" >
                                                            <img
                                                                src="/donation/check .svg"
                                                                alt={intl.formatMessage({ id: "sponsorship.form.checkIconAlt" })}
                                                                className="w-8 h-8 mr-0 mt-0"
                                                            />
                                                            <span className="mt-0.5">
                                <span className="text-red-700 font-bold">
                                  {intl.formatMessage({ id: item.labelId })}
                                </span>
                              </span>
                                                        </motion.li>
                                                    ))}
                                                </motion.ul>
                                            </div>
                                            <div className="mt-auto">
                                                <div className="text-2xl font-bold text-yellow-500 mb-4">{price} DH</div>
                                                <p className={`w-full py-2 px-4 rounded-full text-center transition-colors duration-300 ${isSelected
                                                    ? "bg-yellow-300 text-red-700"
                                                    : "bg-red-700 text-white hover:bg-red-800"
                                                }`} >
                                                    {intl.formatMessage({ id: "sponsorship.form.chooseFormulaButton" })}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="mt-10">
                                <h3 className="text-white text-xl font-bold mb-4">
                                    {intl.formatMessage({ id: "sponsorship.form.paymentMethodTitle" })}
                                </h3>
                                <div className="max-w-5xl mx-auto flex justify-center gap-8 flex-wrap">
                                    {/* Choix de paiement */}
                                    {paymentMethods.map((method) => (
                                        <div key={method.id} className="flex flex-col items-center">
                                            <motion.p
                                                key={`btn-${method.id}`}
                                                variants={buttonVariants}
                                                whileHover="hover"
                                                whileTap="tap"
                                                className={`w-24 h-20 cursor-pointer p-4 rounded-2xl flex items-center justify-center shadow-md transition-colors ${paymentMethod === method.id
                                                    ? "bg-yellow-300"
                                                    : "bg-white hover:bg-gray-100"
                                                }`}
                                                onClick={() => handleMethodClick(method)}
                                            >
                                                <Image
                                                    src={method.image}
                                                    alt={intl.formatMessage({ id: method.labelId })}
                                                    width={80}
                                                    height={80}
                                                    className={`max-w-full max-h-full ${method.id === 4 || method.id === 5
                                                        ? "object-contain"
                                                        : "object-cover"
                                                    }`}
                                                />
                                            </motion.p>
                                            <span className="text-xs font-medium mt-2 text-center text-white">
                        {intl.formatMessage({ id: method.labelId })}
                      </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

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
                                        id="sponsorship.form.acceptPrivacyPolicy"
                                        values={{
                                            privacyLink: (chunks) => (
                                                <button
                                                    type="button"
                                                    onClick={() => setIsPrivacyModalOpen(true)}
                                                    className="text-yellow-300 hover:text-yellow-400 underline"
                                                >
                                                    {chunks}
                                                </button>
                                            )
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

                            <button
                                type="submit"
                                className="mt-8 bg-yellow-300 hover:bg-yellow-400 cursor-pointer text-red-700 font-bold py-3 px-8 rounded-full text-xl mx-auto block"
                            >
                                Parrainer maintenant
                            </button>
                        </form>

                        {showModal && selectedMethod && (
                            <Modal
                                method={selectedMethod}
                                amount={selectedPrice}
                                onClose={closeModal}
                            />
                        )}

                        {showUserInfoModal && selectedMethod && (
                            <UserInfoModal
                                paymentMethod={selectedMethod.id}
                                onClose={closeModal}
                            />
                        )}

                        {isPrivacyModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6 z-50">
                                <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
                                    <div className="bg-red-700 text-white py-4 px-6 rounded-xl mb-6 relative">
                                        <h2 className="text-xl font-bold">Politique de Confidentialité</h2>
                                        <button
                                            onClick={() => setIsPrivacyModalOpen(false)}
                                            className="absolute top-2 right-3 bg-white bg-opacity-20 text-white hover:bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center"
                                            aria-label="Fermer"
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
                                            Fermer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </main>
    );
}