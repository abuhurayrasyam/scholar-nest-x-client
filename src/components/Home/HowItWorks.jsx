import React from 'react';
import {
  FaUserGraduate,
  FaUniversity,
  FaFileAlt,
  FaChartBar,
  FaLock,
} from 'react-icons/fa';

const HowItWorks = () => {

  const steps = [
    {
      id: 1,
      icon: <FaUserGraduate className="text-4xl text-accent mb-4" />,
      title: 'Register & Login',
      description:
        'Create an account using email or social login. Access your personalized dashboard upon successful login.',
    },
    {
      id: 2,
      icon: <FaUniversity className="text-4xl text-accent mb-4" />,
      title: 'Explore Scholarships',
      description:
        'Browse top and all scholarships by university, category, or degree with advanced search and filters.',
    },
    {
      id: 3,
      icon: <FaFileAlt className="text-4xl text-accent mb-4" />,
      title: 'Apply Online',
      description:
        'Fill out your application, upload your details, and securely pay fees using Stripe or SSLCommerz.',
    },
    {
      id: 4,
      icon: <FaChartBar className="text-4xl text-accent mb-4" />,
      title: 'Track & Review',
      description:
        'Monitor your applications and statuses, receive feedback, and add reviews for applied scholarships.',
    }
  ];

  return (
    <section className="pt-12 pb-10 px-4 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary">How It Works</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-11/12 mx-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-secondary p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              {step.icon}
              <h3 className="text-xl font-bold mb-2 text-neutral">
                {step.title}
              </h3>
              <p className="text-neutral">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
