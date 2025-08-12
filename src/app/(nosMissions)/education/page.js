// src/app/education/page.js
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FormattedMessage, useIntl } from 'react-intl'; // Importation de FormattedMessage et useIntl

// --- DEBUT DE LA MODIFICATION ---
// Supprimez cette ligne si votre Footer est géré globalement dans src/app/layout.js
// import Footer from "../../../components/layout/Footer";
// --- FIN DE LA MODIFICATION ---


export default function Education() {
  const intl = useIntl(); // Initialisation de useIntl

  const items = [
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2FAccompagnement3.webp?alt=media&token=1b686fef-92a7-4372-bc3d-1deb232647f1",
      id: "education.services.arabicProgram", // Nouvelle ID pour la traduction
      defaultText: "PROGRAMME NATIONAL DE LA LANGUE ARABE",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2F1.webp?alt=media&token=8709fd90-520a-4973-9144-be9f90b36f01",
      id: "education.services.frenchMissionProgram", // Nouvelle ID
      defaultText: "PROGRAMME FLM DE LA MISSION FRANÇAISE",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2FAccompagnement%201.webp?alt=media&token=57ea6504-1f89-47d7-b4d1-051ec01073d7",
      id: "education.services.englishProgram", // Nouvelle ID
      defaultText: "PROGRAMME BRITANNIQUE DE LA LANGUE ANGLAISE",
    },
  ];

  const followUpItems = [
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite%20bab%20rayan%20école-08.webp?alt=media&token=7d4f37a2-4c15-4af4-a130-96293db7955f",
      id: "education.followUp.psychological",
      defaultText: "Suivi psychologique personnalisé",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-06.webp?alt=media&token=15587dc3-98dc-48f1-affc-41f465c09b19",
      id: "education.followUp.dysTDA",
      defaultText: "Accompagnement spécialisé des troubles Dys et TDA",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-04.webp?alt=media&token=39f1fe4f-a945-4b9f-b5cc-8b941276a666",
      id: "education.followUp.learningSpaces",
      defaultText: "Aménagement des espaces d’apprentissage de façon ludique",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-02.webp?alt=media&token=1f128eea-9318-495a-8493-2bf158adde31",
      id: "education.followUp.holisticSupport",
      defaultText: "Accompagnement holistique",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite%20bab%20rayan%20école-09.webp?alt=media&token=25a59874-f2bc-4bde-a6da-7eb558758967",
      id: "education.followUp.psychomotorArea",
      defaultText: "Aire de développement psychomoteur",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-07.webp?alt=media&token=1ab419bf-818c-435c-9b6b-a719e06c71e7",
      id: "education.followUp.sportProgram",
      defaultText: "Programme sportif pour l’éducation des valeurs et du leadership",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-05.webp?alt=media&token=ee162c7a-a03f-4707-acf2-d98a3f3855b1",
      id: "education.followUp.freeCanteen",
      defaultText: "Cantine gratuite pour assurer une nutrition équilibrée",
    },
    {
      src: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fpicto%2Fsite-bab-rayan-école-03.webp?alt=media&token=9ca7453d-549a-40de-9b7c-fdd4a8a554e1",
      id: "education.followUp.schoolSupplies",
      defaultText: "Distribution de cartables et de matériel scolaire",
    },
  ];

  const figuresItems = [
    {
      picto: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fsite%20bab%20rayan%20école-10.webp?alt=media&token=7a05163d-f839-4b11-8c3b-641257e3deac",
      numb: "+225",
      id: "education.figures.students",
      defaultTitle: "élèves : l’école accueille tous les enfants du foyer et aussi des enfants externes défavorisés",
    },
    {
      picto: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fsite%20bab%20rayan%20école-11.webp?alt=media&token=c1326464-a669-4128-b79e-b06e36303236",
      numb: "23",
      id: "education.figures.supervisors",
      defaultTitle: "encadrants",
    },
    {
      picto: "https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fsite-bab-rayan-CFI-09.webp?alt=media&token=f6a5e106-60ed-4c5d-9a58-dff11f20deb9",
      numb: "1200",
      id: "education.figures.volunteers",
      defaultTitle: "bénévoles",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
      <main className="">
        {/* First section: ÉDUCATION ET SCOLARITÉ */}
        <motion.div
            className="relative w-full h-[750px] bg-black text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
          <div className="absolute inset-0 z-0">
            <Image
                src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fe%CC%81cole.webp?alt=media&token=b54a6d68-f369-46de-9280-60f3c0073a7f"
                alt={intl.formatMessage({ id: "education.heroAlt", defaultMessage: "Activité d'éducation" })}
                layout="fill"
                objectFit="cover"
                className="opacity-80 object-cover"
            />
          </div>
          <motion.div
              className="relative z-5 flex items-center justify-end h-full p-8"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
          >
            <div className="p-6 max-w-2xl sm:m-4 text-left absolute bottom-6 right-6">
              <h2 className="text-5xl font-bold mb-4">
                <FormattedMessage
                    id="education.heroTitle"
                    defaultMessage="ÉDUCATION ET SCOLARITÉ"
                />
              </h2>
              <p className="text-lg leading-relaxed">
                <FormattedMessage
                    id="education.heroText1"
                    defaultMessage="Bab Rayan transforme les parcours des enfants en difficulté grâce à une éducation adaptée et un soutien familial, en garantissant :"
                />
              </p>
              <ul className="text-lg">
                <li>
                  •{" "}
                  <FormattedMessage
                      id="education.heroListItem1"
                      defaultMessage="Un suivi éducatif personnalisé,"
                  />
                </li>
                <li>
                  •{" "}
                  <FormattedMessage
                      id="education.heroListItem2"
                      defaultMessage="Le plaisir d'apprendre,"
                  />
                </li>
                <li>
                  •{" "}
                  <FormattedMessage
                      id="education.heroListItem3"
                      defaultMessage="Des activités extrascolaires enrichissantes ;"
                  />
                </li>
                <li>
                  •{" "}
                  <FormattedMessage
                      id="education.heroListItem4"
                      defaultMessage="Un accompagnement face aux défis scolaires et familiaux."
                  />
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* ÉCOLE PALMIER */}
        <div className="w-full bg-white bg-cover bg-center py-16 px-6">
          <h1 className="p-4 text-black text-2xl md:text-4xl font-bold text-center mb-8 md:mx-44 relative">
            <FormattedMessage
                id="education.palmierSchoolTitle"
                defaultMessage="ÉCOLE PALMIER"
            />
            <div className="w-44 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
          </h1>
          <motion.div
              className="max-w-7xl mx-auto flex flex-col items-center md:flex-row "
              initial="hidden"
              whileInView="visible"
              variants={staggerContainer}
              viewport={{ once: true }}
          >
            <motion.div className="flex-shrdink-0 mb-6 md:mb-0 md:mr-8" > {/* 'd' removed */}
              <div className="relative rounded-xl border-3 shadow-2xl border-r-gray-500 overflow-hidden">
                <Image // Changed img to Image for Next.js optimization
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fgirl_educate.webp?alt=media&token=54c813b0-54a5-402a-b8ce-8089f7f084ca"
                    alt={intl.formatMessage({ id: "education.palmierSchoolImageAlt", defaultMessage: "Fille en train d'étudier" })} // Traduction de l'alt
                    width={500} // Added width
                    height={300} // Added height (you might need to adjust this for aspect ratio)
                    objectFit="cover"
                    style={{ borderRadius: "1rem" }}
                />
              </div>
            </motion.div>

            <motion.div className="flex-1" variants={fadeInUp}>
              <p className="text-black text-xl font-medium leading-relaxed mb-4">
                <FormattedMessage
                    id="education.palmierSchoolText1"
                    defaultText="L’école Palmier est un établissement privé à caractère social, gratuit, agréé par le Ministère de l’Éducation nationale, du Préscolaire et des Sports."
                />
              </p>
              <p className="text-black text-xl font-medium leading-relaxed mb-6">
                <FormattedMessage
                    id="education.palmierSchoolText2"
                    defaultText="Chaque année, de nombreux enfants orphelins, abandonnés, issus de mères célibataires, de familles isolées ou vivant dans la rue interrompent leur scolarité, confrontés à des difficultés insurmontables. Les principales causes de l’échec scolaire chez l’enfant s’expliquent par une négligence des diagnostics précoces des différents troubles de l’apprentissage et de l’attention, ainsi que par des retards dans le développement psychologique et psychomoteur."
                />
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* PÉDAGOGIE 3.0 */}
        <div className="w-full bg-red-700 bg-cover bg-center py-16 px-6">
          <h1 className="p-4 text-white text-2xl md:text-4xl font-bold text-center mb-8 md:mx-44 relative">
            <FormattedMessage
                id="education.pedagogyTitle"
                defaultText="PÉDAGOGIE 3.0"
            />
            <div className="w-44 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
          </h1>
          <motion.div
              className="max-w-7xl mx-auto items-center pt-8 "
              initial="hidden"
              whileInView="visible"
              variants={staggerContainer}
              viewport={{ once: true }}
          >
            <motion.div
                className=""
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              <p className="text-white text-lg text-center font-medium mb-16">
                <FormattedMessage
                    id="education.pedagogyText"
                    defaultText="L’école a opté pour la pédagogie 3.0, une approche adaptée aux besoins des enfants ayant des troubles de l’apprentissage. Elle responsabilise les élèves et leur permet de prendre conscience de la conséquence de leurs décisions. De plus, l’enfant est le seul à pouvoir réellement agir sur la réussite de son apprentissage. En choisissant lui-même la façon dont il apprend, la pédagogie 3.0 permet une meilleure implication, améliore son attention, sa motivation mais aussi sa mémorisation. Elle est basée sur 3 piliers importants :"
                />
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center">
              <motion.div
                  className="max-w-7xl mx-auto flex flex-col items-center pt-8 md:flex-row md:items-start"
                  variants={fadeInUp}
              >
                <div className="text-yellow-300 text-[120px] font-semibold  -mt-10">
                  1
                </div>
                <div className="text-white text-3xl md:text-5xl font-bold ">
                  <FormattedMessage
                      id="education.pedagogyPillar1"
                      defaultText="LE DÉVELOPPEMENT<br />DE L’AUTONOMIE"
                      values={{ br: <br /> }} // Permet d'insérer un <br />
                  />
                </div>
              </motion.div>
              <motion.div
                  className="max-w-7xl mx-auto flex flex-col items-center pt-8 md:flex-row md:items-start"
                  variants={fadeInUp}
              >
                <div className="text-yellow-300 text-[120px] font-semibold  -mt-10">
                  2
                </div>
                <div className="text-white text-3xl md:text-5xl font-bold ">
                  <FormattedMessage
                      id="education.pedagogyPillar2"
                      defaultText="LA PERMANENCE<br />DE L’APPRENTISSAGE"
                      values={{ br: <br /> }}
                  />
                </div>
              </motion.div>
              <motion.div
                  className="max-w-7xl mx-auto flex flex-col items-center pt-8 md:flex-row md:items-start"
                  variants={fadeInUp}
              >
                <div className="text-yellow-300 text-[120px] font-semibold  -mt-10">
                  3
                </div>
                <div className="text-white text-3xl uppercase md:text-5xl font-bold ">
                  <FormattedMessage
                      id="education.pedagogyPillar3"
                      defaultText="LE DÉVELOPPEMENT<br />DE la créativité"
                      values={{ br: <br /> }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* SERVICES INTÉGRÉS */}
        <motion.div
            className="relative bg-white py-12 px-6 text-center justify-center"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
        >
          <h1 className="p-4 text-black text-2xl md:text-4xl font-bold text-center mb-8 md:mx-44 relative">
            <FormattedMessage
                id="education.integratedServicesTitle"
                defaultText="SERVICES INTÉGRÉS"
            />
            <div className="w-44 md:w-60 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
          </h1>
          <p className="text-xl md:font-semibold text-black lg:mx-64 m-8 mb-12 md:m-24">
            <FormattedMessage
                id="education.integratedServicesText"
                defaultText="L’école prépare les enfants aux défis de demain dans un monde de plus en plus globalisé, le programme choisi par l’école est par conséquent trilingue :"
            />
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto place-items-center">
            {items.map((item, index) => (
                <motion.div
                    key={index}
                    className="relative overflow-hidden rounded-lg shadow-2xl"
                    variants={fadeInUp}
                >
                  <Image
                      src={item.src}
                      alt={intl.formatMessage({ id: item.id, defaultText: item.defaultText })} // Traduction de l'alt
                      width={390}
                      height={200}
                      className="md:w-[44] h-80 sm:w-[24rem] sm:h-[20rem] xs:w-[22rem] xs:h-[19rem] object-cover"
                  />
                  <div className="absolute bottom-0 bg-red-700 text-white text-center py-3 px-3 w-full">
                    <p className="text-sm font-semibold">
                      <FormattedMessage
                          id={item.id}
                          defaultText={item.defaultText}
                      />
                    </p>
                  </div>
                </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SUIVI ET ENCADREMENT DE L'ENFANT */}
        <motion.div
            className="relative bg-pink-100 py-12 px-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <motion.div variants={fadeInUp}>
              <h1 className="p-4 text-2xl md:text-4xl text-gray-950 font-bold text-center mb-8 relative">
                <FormattedMessage
                    id="education.childSupportTitle"
                    defaultText="SUIVI ET ENCADREMENT DE L'ENFANT"
                />
                <div className="w-24 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-6"></div>
              </h1>
              <p className="text-lg text-gray-900 font-semibold mx-6">
                <FormattedMessage
                    id="education.childSupportText"
                    defaultText="Le programme a la particularité d’inclure des activités parascolaires dans le cursus académique, à savoir, des ateliers d’expression libre de peinture, des stages de cuisine, du jardinage, des ateliers de robotique et de bricolage, des activités technologiques et un programme sportif d’éducation physique."
                />
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 mx-6  justify-center gap-16 my-20">
                {followUpItems.map((item, index) => (
                    <motion.div
                        key={index}
                        className="text-center mx-auto d-flex justify-items-center text-gray-700 font-semibold md:text-lg"
                        variants={fadeInUp}
                    >
                      <Image
                          src={item.src}
                          className="w-44 h-40"
                          width={176} // w-44 = 176px
                          height={160} // h-40 = 160px
                          alt={intl.formatMessage({ id: item.id, defaultText: item.defaultText })} // Traduction de l'alt
                      />
                      <FormattedMessage
                          id={item.id}
                          defaultText={item.defaultText}
                      />
                    </motion.div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto place-items-center">
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fw4.webp?alt=media&token=c17ff32a-1b6b-46d6-a33b-95fdbce9eb3d"
                    className="w-full h-72 rounded-3xl shadow-2xl object-cover"
                    width={400} // Example width
                    height={288} // Example height (h-72 = 288px)
                    alt={intl.formatMessage({ id: "education.imageAlt.culinaryArt", defaultText: "Art culinaire" })}
                />
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2F2.webp?alt=media&token=6b55dc1a-41de-4781-a778-82620e70e87f"
                    className="w-full h-72 rounded-3xl shadow-2xl object-cover"
                    width={400}
                    height={288}
                    alt={intl.formatMessage({ id: "education.imageAlt.childrenPlaying", defaultText: "Enfants jouant" })}
                />
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2F3.webp?alt=media&token=d4a7b517-e7ba-4040-a0b2-77e9520848c3"
                    className="w-full h-72 rounded-3xl shadow-2xl object-cover"
                    width={400}
                    height={288}
                    alt={intl.formatMessage({ id: "education.imageAlt.groupActivity", defaultText: "Activité de groupe" })}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ACCOMPAGNEMENT PARENTAL */}
        <div className="w-full bg-white bg-cover bg-center py-16 px-6">
          <div className="p-4 text-center mb-8 md:mx-44 relative">
            <h1 className="text-black text-2xl md:text-4xl font-bold">
              <FormattedMessage
                  id="education.parentalSupportTitle"
                  defaultText="ACCOMPAGNEMENT PARENTAL"
              />
            </h1>
            <p className="text-2xl text-red-700 font-semibold">
              <FormattedMessage
                  id="education.parentalSupportSubtitle"
                  defaultText="PROMOUVOIR UNE COMMUNAUTÉ ÉDUCATIVE"
              />
            </p>
            <div className="w-44 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
          </div>
          <motion.div
              className="max-w-7xl mx-auto flex flex-col items-center pt-8 md:flex-row md:items-start"
              initial="hidden"
              whileInView="visible"
              variants={staggerContainer}
              viewport={{ once: true }}
          >
            <motion.div
                className="flex-shrink-0 mb-6 md:mb-0 md:mr-8"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              <div className="relative w-80 h-60 rounded-xl border-3 shadow-2xl border-r-gray-500 overflow-hidden">
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/education%2Fw2.webp?alt=media&token=2e4dff7c-b475-46ec-a4bd-ff0098bc5a17"
                    alt={intl.formatMessage({ id: "education.parentalSupportImageAlt", defaultText: "Parents et enfants" })} // Traduction de l'alt
                    layout="fill"
                    objectFit="cover"
                    className="shadow-2xl"
                />
              </div>
            </motion.div>

            <motion.div className="flex-1" variants={fadeInUp}>
              <p className="text-red-700 text-xl font-semibold mb-4">
                <FormattedMessage
                    id="education.parentalSupportTagline"
                    defaultText="EN AIDANT LES PARENTS, NOUS AIDONS LES ENFANTS"
                />
              </p>
              <p className="text-black text-lg font-medium md:mr-24 mb-6">
                <FormattedMessage
                    id="education.parentalSupportText"
                    defaultText="L'école Palmier, tant pour le préscolaire que pour le primaire, s'adresse aux enfants du foyer Bab Rayan ainsi qu'aux externes issus de milieux défavorisés. Les parents de cette communauté bénéficient d'ateliers d'éducation parentale fondés sur le programme de la médiation familiale, élaborés par le Ministère de la Solidarité, de l'Insertion Sociale et de la Famille et visant à approfondir la culture de l’éducation parentale en guidant les parents à communiquer efficacement avec leurs enfants, les protégeant des risques et leur transmettant des valeurs positives."
                />
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* L’ÉCOLE EN CHIFFRES */}
        <motion.div
            className="bg-red-700 py-12 px-6 text-white relative"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
        >
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="p-4 text-2xl md:text-4xl font-bold text-center mb-8 relative">
              <FormattedMessage
                  id="education.figuresTitle"
                  defaultText="L’ÉCOLE EN CHIFFRES"
              />
              <div className="w-24 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 my-6"></div>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {figuresItems.map((value, index) => (
                  <motion.div
                      key={index}
                      className="flex flex-col items-center space-y-4"
                      variants={fadeInUp}
                  >
                    <Image
                        src={value.picto}
                        alt={intl.formatMessage({ id: value.id, defaultText: value.defaultTitle })} // Traduction de l'alt
                        width={208} // w-52 = 208px
                        height={176} // h-44 = 176px
                    />

                    <p className="text-5xl font-extrabold text-center">
                      {value.numb}
                    </p>
                    <p className="text-base font-medium mx-16">
                      <FormattedMessage
                          id={value.id}
                          defaultText={value.defaultTitle}
                      />
                    </p>
                  </motion.div>
              ))}
            </div>
          </div>cd
        </motion.div>
        {/* --- DEBUT DE LA MODIFICATION --- */}
        {/* J'ai supprimé la ligne <Footer /> ici, car il est recommandé de le gérer dans votre layout global. */}
        {/* --- FIN DE LA MODIFICATION --- */}
      </main>
  );
}