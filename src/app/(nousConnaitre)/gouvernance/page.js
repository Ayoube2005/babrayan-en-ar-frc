"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useIntl, FormattedMessage } from 'react-intl';

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

// Composant TeamMember
const TeamMember = ({ name, title, imageUrl, nameAlt }) => (
    <motion.div
        variants={fadeIn}
        className="flex flex-col items-center text-center p-4"
    >
      <div className="relative w-48 h-48 rounded-full overflow-hidden mb-3">
        <Image
            src={imageUrl}
            alt={nameAlt}
            width={192}
            height={192}
            className="object-cover"
            loading="lazy"
            unoptimized={imageUrl.startsWith('https://firebasestorage.googleapis.com')}
        />
      </div>
      <h3 className="text-yellow-300 font-semibold">{name}</h3>
      <p className="text-white text-sm whitespace-pre-line">{title}</p>
    </motion.div>
);

// Composant HeroSection
const HeroSection = () => {
  const intl = useIntl();

  return (
      <div className="relative">
        <div
            className="h-[750px] bg-cover bg-center"
            style={{ backgroundImage: "url('https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fgouv.avif?alt=media&token=fde564d6-81ad-45d1-ba3f-58d6b83058d8')" }}
        />
        <div className="absolute bottom-2 right-4 p-6 max-w-5xl">
          <div className="text-white p-4 lg:p-12 max-w-4xl mx-auto rounded">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              {intl.formatMessage({ id: "governance.heroTitle" })}
            </h2>
            <p className="text-lg font-semibold text-yellow-300">
              {intl.formatMessage({ id: "governance.heroSubtitle" })}
            </p>
            <p className="text-md lg:text-lg">
              {intl.formatMessage({ id: "governance.heroDescription" })}
            </p>
          </div>
        </div>
      </div>
  );
};

// Composant InfoCard
const InfoCard = ({ titleId, descriptionId }) => {
  const intl = useIntl();

  return (
      <motion.div
          variants={fadeIn}
          className="bg-red-700 p-12 shadow-xl flex flex-col h-full"
      >
        <h2 className="text-2xl font-bold text-yellow-300 mb-6">
          {intl.formatMessage({ id: titleId })}
        </h2>
        <p className="text-white text-lg leading-relaxed">
          <FormattedMessage id={descriptionId} values={{ break: <br /> }} />
        </p>
      </motion.div>
  );
};

export default function Gouvernance() {
  const intl = useIntl();

  const teamData = [
    {
      name: 'Fatima Zohra Hamroudi',
      titleId: 'governance.member.founderPresident',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FFatima%20Zohra%20Ratibe.webp?alt=media&token=f31414cf-9b7b-429d-b281-ef85c79281a4',
      nameAlt: 'Fatima Zohra Hamroudi'
    },
    {
      name: 'Hind Ratibe',
      titleId: 'governance.member.founderMember',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FHind%20Ratibe.webp?alt=media&token=4bd27475-1f56-492c-95ca-def39b819cd1',
      nameAlt: 'Hind Ratibe'
    },
    {
      name: 'Abdelmoula Ratibe',
      titleId: 'governance.member.founderMember',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2Frtb.webp?alt=media&token=28617203-decf-40bc-bc64-2a9f0c2309c9',
      nameAlt: 'Abdelmoula Ratibe'
    },
    {
      name: 'Driss Lalami',
      titleId: 'governance.member.founderTreasurerAssistant',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FDriss%20El%20Alami.webp?alt=media&token=2999a16a-edf8-43dc-b84c-9724b6778455',
      nameAlt: 'Driss Lalami'
    },
    {
      name: 'Mounji Salim Sefrioui',
      titleId: 'governance.member.founderTreasurerGeneral',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2Fsefrioui.webp?alt=media&token=fba582c8-826f-4477-8ee3-3ecbce4c28e4',
      nameAlt: 'Mounji Salim Sefrioui'
    },
    {
      name: 'Mohamed Jamal Lahjouji',
      titleId: 'governance.member.founderVicePresident',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2Fjamal.webp?alt=media&token=10b06c7d-3602-4b86-8069-f90b4a9a3881',
      nameAlt: 'Mohamed Jamal Lahjouji'
    },
    {
      name: 'Anas Guennoun',
      titleId: 'governance.member.vicePresident',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FAnas%20Guennoun.webp?alt=media&token=c6e18eb0-ff69-4574-a3c2-112c1d796c61',
      nameAlt: 'Anas Guennoun'
    },
    {
      name: 'Hamza Laghari',
      titleId: 'governance.member.vicePresident',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FHamza%20Laghrari.webp?alt=media&token=62fcf63e-dbd1-4b88-a79f-a8e6367568e4',
      nameAlt: 'Hamza Laghari'
    },
    {
      name: 'Reda Essakalli',
      titleId: 'governance.member.communicationAdvisor',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FReda%20Essakalli.webp?alt=media&token=4fdfc2d5-d711-4933-8245-7c3b160a3977',
      nameAlt: 'Reda Essakalli'
    },
    {
      name: 'Jihane Lahbabi Berrada',
      titleId: 'governance.member.boardMember',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2FJihane%20Lahbabi%20Berrada.webp?alt=media&token=5861feb7-a76f-4993-b50b-eab3ff024932',
      nameAlt: 'Jihane Lahbabi Berrada'
    }
  ];

  const reports = [
    { year: 2024, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2024.png?alt=media&token=60f80f90-9675-4cf7-b09a-a1175393dffd', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20annuel%20%202024-%20V3%20Support%20de%20communication.pdf?alt=media&token=cca9cb59-967f-4554-b3f5-69ef0e508448' },
    { year: 2023, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2023.webp?alt=media&token=e16fae63-52de-4c4d-9241-bbfb10bda742', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20annuel%20-Association%20Bab%20Rayan%202023.pdf?alt=media&token=30a3df1f-c52a-424c-be38-4a6515cea867' },
    { year: 2022, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2022.webp?alt=media&token=87607d16-eef8-4960-b2a9-c04451f07046', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202022.pdf?alt=media&token=40c6809f-0458-4596-8d43-d279711140e3' },
    { year: 2021, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2021.webp?alt=media&token=f45865e2-ee62-4b6f-9665-c43cbfc8abf0', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202021.pptx?alt=media&token=10959245-2802-453a-b13f-d99dbd1fc2ed' },
    { year: 2020, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2020.webp?alt=media&token=216db117-3edb-4631-84d8-eeb57f5ae054', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202020.pdf?alt=media&token=92950d8a-f068-4bc5-be9f-bdffcb254289' },
    { year: 2019, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2019.webp?alt=media&token=eb0201a6-33cb-407a-a285-716893c84786', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202019.pdf?alt=media&token=d7ec47d8-ea6b-43dd-beea-1da225c36de1' },
    { year: 2018, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2018.webp?alt=media&token=deeddb4c-5330-4001-b7c3-92b3144a0e4f', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202018.pdf?alt=media&token=2e528c54-6f71-493f-98dd-acee4456e63c' },
    { year: 2017, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2017.webp?alt=media&token=09ed3975-ad1b-4286-b570-537fd34c235e', pdfUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2FRapports%2FRapport%20Annuel%20-%20Association%20Bab%20Rayan%202017.pdf?alt=media&token=5f26bb18-1ada-40d7-9646-3b07f675c923' },
    { year: 2016, imageUrl: 'https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Frap2016.webp?alt=media&token=ce18e57d-085b-4e9a-b73f-73f71a0d0722', pdfUrl: '/about/Rapport Annuel - Association Bab Rayan 2016.pdf' },
  ];

  const cards = [
    {
      titleId: "governance.adminCouncilTitle",
      descriptionId: "governance.adminCouncilDescription"
    },
    {
      titleId: "governance.generalDirectionTitle",
      descriptionId: "governance.generalDirectionDescription"
    },
    {
      titleId: "governance.institutionalPartnersTitle",
      descriptionId: "governance.institutionalPartnersDescription"
    }
  ];

  return (
      <main>
        <HeroSection />
        {/* members -------- */}
        <section className="w-full bg-[url('https://firebasestorage.googleapis.com/v0/b/bab-rayan-b04a0.firebasestorage.app/o/gouvernance%2Fmembers%2Fteamback.webp?alt=media&token=5bf461ee-ba67-427d-a535-a522587d6666')] bg-cover bg-center py-16 px-6">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="p-4 text-2xl md:text-4xl text-white font-bold text-center mb-8 relative">
              {intl.formatMessage({ id: "governance.membersTitle" })}
              <div className="w-24 md:w-48 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"></div>
            </h1>
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {teamData.map((member, index) => (
                  <TeamMember
                      key={index}
                      name={member.name}
                      title={intl.formatMessage({ id: member.titleId })}
                      imageUrl={member.imageUrl}
                      nameAlt={member.nameAlt}
                  />
              ))}
            </motion.div>
          </div>
        </section>
        {/* reports -------- */}
        <section className="bg-pink-100 py-12">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" // Correction: commentaire déplacé
            >
              {reports.map((report, index) => (
                  <motion.div
                      variants={fadeIn}
                      key={index}
                      className="bg-white shadow-lg rounded-lg overflow-hidden text-center"
                  >
                    {/* Image */}
                    <div className="h-80 overflow-hidden">
                      <Image
                          src={report.imageUrl}
                          alt={intl.formatMessage({ id: "governance.reportAlt", values: { year: report.year } })}
                          width={500}
                          height={320}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          unoptimized={report.imageUrl.startsWith('https://firebasestorage.googleapis.com')}
                      />
                    </div>

                    {/* Text Content */}
                    <div className="p-4">
                      <h3 className="text-red-600 font-bold text-lg">
                        <FormattedMessage id="governance.reportTitle" values={{ year: report.year }} />
                      </h3>
                      <p className="text-gray-700 text-sm mb-4">
                        {intl.formatMessage({ id: "governance.reportDescription" })}
                      </p>

                      {/* Download Button */}
                      <a
                          href={report.pdfUrl}
                          download={`Rapport_Annuel_${report.year}.pdf`}
                          className="inline-block bg-yellow-300 text-red-600 font-semibold py-2 px-4 rounded hover:bg-yellow-400 transition"
                      >
                        {intl.formatMessage({ id: "governance.downloadPdf" })}
                      </a>
                    </div>
                  </motion.div>
              ))}

            </motion.div>
          </div>
        </section>
        {/* cards ---------- */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {cards.map((card, index) => (
                <InfoCard
                    key={index}
                    titleId={card.titleId}
                    descriptionId={card.descriptionId}
                />
            ))}
          </motion.div>
        </section>
      </main>
  );
}