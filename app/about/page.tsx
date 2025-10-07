'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiAward, FiTarget, FiHeart, FiUsers } from 'react-icons/fi';

export default function About() {
  const values = [
    {
      icon: FiAward,
      title: 'Excellence',
      description: 'We curate only the finest products and insights, maintaining the highest standards in luxury lifestyle content.'
    },
    {
      icon: FiTarget,
      title: 'Authenticity',
      description: 'Every review and recommendation is based on genuine experience and thorough evaluation by our expert team.'
    },
    {
      icon: FiHeart,
      title: 'Passion',
      description: 'Our love for sophisticated living drives us to discover and share the most exceptional experiences.'
    },
    {
      icon: FiUsers,
      title: 'Community',
      description: 'We build a community of discerning individuals who appreciate the finer things in life.'
    }
  ];

  const team = [
    {
      name: 'Alexandra Sterling',
      role: 'Fashion & Accessories Editor',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
    },
    {
      name: 'Dr. Victoria Chen',
      role: 'Health & Beauty Specialist',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80'
    },
    {
      name: 'Michael Davidson',
      role: 'Home & Technology Expert',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80'
    },
    {
      name: 'Isabella Romano',
      role: 'Travel & Lifestyle Writer',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80'
    },
    {
      name: 'Richard Blackstone',
      role: 'Finance & Investment Advisor',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80'
    },
    {
      name: 'Chef Antoine Dubois',
      role: 'Culinary Consultant',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 mb-20">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=80"
            alt="About Us"
            fill
            className="object-cover opacity-10"
          />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-luxury-charcoal mb-6">
              About UniStyleLiving
            </h1>
            <div className="w-24 h-1 bg-luxury-gold mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              UniStyleLiving is your trusted companion in the journey toward sophisticated living. 
              We bridge the gap between aspiration and attainment, offering expert insights into 
              fashion, beauty, home design, travel, finance, and culinary excellence.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded by a collective of industry experts and luxury enthusiasts, we&apos;re dedicated 
              to helping our readers make informed decisions about premium products and experiences 
              that truly elevate their lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl font-bold text-luxury-charcoal mb-6">
                Our Story
              </h2>
              <div className="w-20 h-1 bg-luxury-gold mb-6"></div>
              <p className="text-gray-700 leading-relaxed mb-4">
                UniStyleLiving began with a simple observation: the luxury lifestyle space was 
                fragmented, with expertise scattered across countless sources. We envisioned a 
                single destination where discerning individuals could find trustworthy guidance 
                across all aspects of sophisticated living.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our team of industry veterans brings decades of combined experience from fashion 
                houses, wellness centers, interior design firms, luxury travel agencies, financial 
                institutions, and Michelin-starred restaurants. We don&apos;t just write about luxury - 
                we live it, breathe it, and understand it intimately.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every article, review, and recommendation undergoes rigorous evaluation. We test 
                products, experience services firsthand, and consult with industry leaders to ensure 
                our content meets the highest standards of accuracy and insight.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Our Story"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-luxury-pearl">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-luxury-charcoal mb-4">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="w-16 h-16 luxury-gradient rounded-full flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="text-white text-2xl" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-luxury-charcoal mb-4 text-center">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-luxury-charcoal mb-4">
              Meet Our Experts
            </h2>
            <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Industry veterans bringing you the finest insights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-serif text-2xl font-bold text-luxury-charcoal mb-2">
                      {member.name}
                    </h3>
                    <p className="text-luxury-gold font-semibold">
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-pearl">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-4xl font-bold text-luxury-charcoal mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Connect with fellow luxury enthusiasts and stay updated on the latest in 
              sophisticated living. Subscribe to receive exclusive insights and recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/blog" className="luxury-button">
                Explore Our Blog
              </a>
              <a href="/contact" className="luxury-button-outline">
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

