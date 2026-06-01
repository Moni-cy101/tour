import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const VisasPage = () => {
  const [activeTab, setActiveTab] = useState('europe');

  const visaTypes = {
    europe: [
      {
        country: '🇩🇪 Germany',
        universities: 'Heidelberg, Munich Tech, Berlin',
        processingTime: '4-6 weeks',
        requirements: ['High school diploma', 'Language proficiency', 'Medical exam', 'Financial proof']
      },
      {
        country: '🇵🇱 Poland',
        universities: 'Warsaw, Jagiellonian University',
        processingTime: '3-4 weeks',
        requirements: ['Admission letter', 'Proof of funds', 'Health insurance', 'ID documents']
      },
      {
        country: '🇭🇺 Hungary',
        universities: 'Budapest University, Debrecen',
        processingTime: '3-5 weeks',
        requirements: ['Medical proficiency', 'English certificate', 'Financial statement', 'Passport']
      },
      {
        country: '🇨🇿 Czech Republic',
        universities: 'Prague University, CTU',
        processingTime: '4-6 weeks',
        requirements: ['Exam passed', 'Language exam', 'Accommodation proof', 'Bank statement']
      }
    ],
    baku: [
      {
        country: '🏥 Medical Universities',
        universities: 'AzMU, Baku State Institute',
        processingTime: '2-3 weeks',
        requirements: ['Biology pass', 'Chemistry pass', 'English test', 'Medical clearance']
      },
      {
        country: '⚙️ Engineering Universities',
        universities: 'AzTU, Mechanical Engineering Academy',
        processingTime: '2-3 weeks',
        requirements: ['Math pass', 'Physics pass', 'English proficiency', 'Diploma']
      },
      {
        country: '⛽ Oil & Energy',
        universities: 'BHOS, SOCAR Academy',
        processingTime: '3-4 weeks',
        requirements: ['STEM subjects', 'English level', 'Petroleum interest', 'Medical exam']
      },
      {
        country: '📚 General University',
        universities: 'Baku State University, Khazar',
        processingTime: '2-3 weeks',
        requirements: ['High school pass', 'English certificate', 'Statement of purpose', 'ID']
      }
    ]
  };

  const current = visaTypes[activeTab];

  return (
    <>
      <Helmet>
        <title>Visa Services - AzureRoutes Travel</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-navy pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-6xl font-bold text-ivory mb-4">
              Visa <span className="text-gold">Services</span>
            </h1>
            <p className="text-xl text-ivory/70">
              Study visas for Europe and Azerbaijan universities with expert guidance
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('europe')}
              className={`px-8 py-3 rounded-lg font-semibold transition ${
                activeTab === 'europe'
                  ? 'bg-gold text-navy'
                  : 'glass text-ivory hover:text-gold'
              }`}
            >
              🇪🇺 European Visas
            </button>
            <button
              onClick={() => setActiveTab('baku')}
              className={`px-8 py-3 rounded-lg font-semibold transition ${
                activeTab === 'baku'
                  ? 'bg-gold text-navy'
                  : 'glass text-ivory hover:text-gold'
              }`}
            >
              🇦🇿 Baku / Azerbaijan
            </button>
          </div>

          {/* Visa Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 auto-rows-fr">
            {current.map((visa, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-lg gold-glow flex flex-col justify-between h-full"
              >
                <h3 className="font-display text-2xl font-bold text-gold mb-2">
                  {visa.country}
                </h3>

                <div className="mb-4">
                  <p className="text-sm text-ivory/60 mb-1">Universities:</p>
                  <p className="text-sm text-ivory/80 font-semibold">{visa.universities}</p>
                </div>

                <div className="mb-4 pb-4 border-b border-gold/20">
                  <p className="text-sm text-gold">⏱ {visa.processingTime}</p>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-ivory/60 mb-2 font-semibold">Requirements:</p>
                  <ul className="space-y-1">
                    {visa.requirements.map((req, j) => (
                      <li key={j} className="text-xs text-ivory/70 flex items-center">
                        <span className="text-emerald mr-2">✓</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="btn-primary w-full text-sm mt-4">
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-lg mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-gold mb-8">Our Process</h2>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="bg-gold/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">1</span>
                </div>
                <h3 className="font-semibold text-ivory mb-2">Consultation</h3>
                <p className="text-sm text-ivory/70">Discuss your education goals</p>
              </div>
              <div className="text-center">
                <div className="bg-gold/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">2</span>
                </div>
                <h3 className="font-semibold text-ivory mb-2">Prepare Docs</h3>
                <p className="text-sm text-ivory/70">Collect & prepare documents</p>
              </div>
              <div className="text-center">
                <div className="bg-gold/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">3</span>
                </div>
                <h3 className="font-semibold text-ivory mb-2">Application</h3>
                <p className="text-sm text-ivory/70">Submit visa application</p>
              </div>
              <div className="text-center">
                <div className="bg-gold/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">4</span>
                </div>
                <h3 className="font-semibold text-ivory mb-2">Interview Prep</h3>
                <p className="text-sm text-ivory/70">Mock interviews & coaching</p>
              </div>
              <div className="text-center">
                <div className="bg-gold/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gold font-bold">5</span>
                </div>
                <h3 className="font-semibold text-ivory mb-2">Visa Approval</h3>
                <p className="text-sm text-ivory/70">Receive your visa</p>
              </div>
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-bold text-ivory mb-8">Have Questions?</h2>
            <p className="text-xl text-ivory/70 mb-8 max-w-2xl mx-auto">
              Our visa experts are ready to help you navigate the application process
            </p>
            <a href="/contact" className="btn-primary inline-block">
              Contact Our Experts
            </a>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export { VisasPage };
