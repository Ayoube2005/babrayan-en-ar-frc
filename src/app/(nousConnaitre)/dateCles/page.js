"use client";

import { motion } from "framer-motion";
import { useIntl, FormattedMessage } from 'react-intl';

export default function Dates() {
  const intl = useIntl();

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
      <main>
        {/* Retiré les classes de hauteur fixe (h-[...rem]) pour permettre au contenu de dicter la hauteur. */}
        {/* Maintenu les paddings et marges du bas pour l'espacement. */}
        <div className="p-4 mb-10 md:mb-40 sm:mb-20 xs:mb-20">
          {/* Header Section */}
          <motion.header
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mt-4 p-4 text-2xl md:text-4xl sm:text-3xl xs:text-2xl font-bold text-center mb-16 uppercase"
          >
            <h1>{intl.formatMessage({ id: "dates.mainTitle" })}</h1>
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="w-24 md:w-48 sm:w-32 xs:w-24 h-2 bg-yellow-300 absolute left-1/2 transform -translate-x-1/2 mt-2"
            ></motion.div>
          </motion.header>

          <div className="">
            <div className="relative grid justify-items-center mb-20 md:mb-40 sm:mb-20 xs:mb-10">
              {/* Première division 2014 */}
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center"
              >
                <div className="relative ml-[8rem] md:ml-[11rem] sm:ml-[5rem] xs:ml-[4.7rem] md:mb-2 sm:mb-0 xs:mb-2">
                  <img
                      src="/dateCles/site bab rayan dates clés-02.png"
                      alt={intl.formatMessage({ id: "dates.image2014Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[15rem] xs:h-[7.5rem] object-cover"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 md:mt-4 sm:mt-2 xs:mt-0 ml-[23rem] md:ml-[23rem] sm:ml-[19rem] xs:ml-[12rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-left text-pretty italic text-sm md:text-lg sm:text-xs xs:text-[9px]"
                  >
                    <li className="">{intl.formatMessage({ id: "dates.2014.item1" })}</li>
                    <li className="">
                      <FormattedMessage
                          id="dates.2014.item2"
                          values={{ break: <br /> }}
                      />
                    </li>
                    <li className="">{intl.formatMessage({ id: "dates.2014.item3" })}</li>
                  </ul>
                </div>
                <div className="absolute top-[8rem] md:top-[8rem] sm:top-[5rem] xs:top-[4rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/site bab rayan dates clés-09.png"
                      alt={intl.formatMessage({ id: "dates.arrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Deuxième division 2015 */}
              <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col items-center"
              >
                <div className="relative -ml-[9rem] md:-ml-[14rem] sm:-ml-[6rem] xs:-ml-[6rem] md:mb-1 sm:mb-0 xs:mb-0">
                  <img
                      src="/dateCles/site bab rayan dates clés-03.png"
                      alt={intl.formatMessage({ id: "dates.image2015Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[20rem] xs:h-[7.5rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 ml-[18rem] md:-ml-[18rem] sm:-ml-[14rem] xs:-ml-[11rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2015.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute top-[31rem] md:top-[31rem] sm:top-[22rem] xs:top-[15.9rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/yellowArrow.png"
                      alt={intl.formatMessage({ id: "dates.yellowArrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Troisième division 2016 */}
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col items-center"
              >
                <div className="relative mt-12 ml-[8rem] md:ml-[12rem] sm:ml-[5.5rem] xs:ml-[5rem] sm:mb-0 xs:mb-0">
                  <img
                      src="/dateCles/site bab rayan dates clés-04.png"
                      alt={intl.formatMessage({ id: "dates.image2016Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[20rem] xs:h-[7.5rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 ml-[23rem] md:ml-[23rem] sm:ml-[16rem] xs:ml-[12rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-left text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2016.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute mt-3 top-[53rem] md:top-[53rem] sm:top-[38.5rem] xs:top-[29rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/site bab rayan dates clés-09.png"
                      alt={intl.formatMessage({ id: "dates.arrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Quatrième division 2018 */}
              <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="flex flex-col items-center"
              >
                <div className="relative mt-12 -ml-[8.5rem] md:-ml-[13rem] sm:-ml-[5.7rem] xs:-ml-[6rem] sm:mb-0 xs:-mb-8">
                  <img
                      src="/dateCles/site bab rayan dates clés-05.png"
                      alt={intl.formatMessage({ id: "dates.image2018Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[17rem] sm:w-[20rem] sm:h-[10rem] xs:w-[20rem] xs:h-[9rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 -ml-[20rem] md:-ml-[20rem] sm:-ml-[15rem] xs:-ml-[11rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2018.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute mt-4 top-[74rem] md:top-[74rem] sm:top-[54rem] xs:top-[41rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/yellowArrow.png"
                      alt={intl.formatMessage({ id: "dates.yellowArrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Cinquième division 2021 */}
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="flex flex-col items-center"
              >
                <div className="relative mb-6 mt-10 ml-[9.5rem] md:ml-[14rem] sm:ml-[6.2rem] xs:ml-[6rem] md:mb-8 sm:mb-0 xs:-mb-6">
                  <img
                      src="/dateCles/site bab rayan dates clés-06.png"
                      alt={intl.formatMessage({ id: "dates.image2021Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[20rem] xs:h-[9rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 ml-[17rem] md:ml-[17rem] sm:ml-[12rem] xs:ml-[9rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-left text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2021.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute mt-5 top-[96rem] md:top-[96rem] sm:top-[70rem] xs:top-[53em] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/site bab rayan dates clés-09.png"
                      alt={intl.formatMessage({ id: "dates.arrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Sixième division 2022 */}
              <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="flex flex-col items-center"
              >
                <div className="relative mt-12 -ml-[8.5rem] md:-ml-[13rem] sm:-ml-[5.7rem] xs:-ml-[5.5rem] md:mb-6 sm:mb-0 xs:mb-0">
                  <img
                      src="/dateCles/site bab rayan dates clés-07.png"
                      alt={intl.formatMessage({ id: "dates.image2022Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[20rem] xs:h-[9rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 md:mr-8 -ml-[20rem] md:-ml-[20rem] sm:-ml-[15rem] xs:-ml-[12rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2022.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute mt-8 top-[118rem] md:top-[118rem] sm:top-[87rem] xs:top-[64.5rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/yellowArrow.png"
                      alt={intl.formatMessage({ id: "dates.yellowArrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>

              {/* Septième division 2024 */}
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="flex flex-col items-center"
              >
                <div className="relative mt-4 ml-[10rem] md:ml-[15rem] sm:ml-[6.5rem] xs:ml-[6rem]">
                  <img
                      src="/dateCles/site bab rayan dates clés-08.png"
                      alt={intl.formatMessage({ id: "dates.image2024Alt" })}
                      width={700}
                      height={700}
                      className="w-[30rem] h-[15rem] md:w-[45rem] md:h-[15rem] sm:w-[20rem] sm:h-[10rem] xs:w-[22rem] xs:h-[8rem]"
                  />
                </div>
                <div className="relative grid place-items-start mt-4 ml-[20rem] md:ml-[25rem] sm:ml-[18rem] xs:ml-[12rem]">
                  <ul
                      className="list-disc list-outside ml-4 text-left text-sm md:text-lg italic sm:text-xs xs:text-[9px]"
                  >
                    <li>
                      <FormattedMessage
                          id="dates.2024.item1"
                          values={{ break: <br /> }}
                      />
                    </li>
                    <li>
                      <FormattedMessage
                          id="dates.2024.item2"
                          values={{ break: <br /> }}
                      />
                    </li>
                  </ul>
                </div>
                <div className="absolute mt-12 top-[141rem] md:top-[141rem] sm:top-[104rem] xs:top-[76rem] left-1/2 transform -translate-x-1/2">
                  <img
                      src="/dateCles/site bab rayan dates clés-09.png"
                      alt={intl.formatMessage({ id: "dates.arrowDownAlt" })}
                      width={600}
                      height={600}
                      className="w-[6rem] h-[20rem] md:w-[6rem] md:h-[20rem] sm:w-[4rem] sm:h-[15rem] xs:w-[3rem] xs:h-[10rem]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
  );
}