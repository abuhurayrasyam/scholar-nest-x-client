import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Mahmuda',
    university: 'Harvard University',
    scholarship: 'Full Fund Scholarship',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    story:
      'Thanks to ScholarNestX, I secured a full scholarship at Harvard! The platform made the application process easy and helped me stay on track.',
  },
  {
    id: 2,
    name: 'Hurayra',
    university: 'University of Oxford',
    scholarship: 'Partial Scholarship',
    photo: 'https://randomuser.me/api/portraits/men/45.jpg',
    story:
      'The timely alerts on deadlines and the detailed scholarship info helped me win a partial scholarship at Oxford. Truly grateful!',
  },
  {
    id: 3,
    name: 'Sanjida',
    university: 'Stanford University',
    scholarship: 'Self Fund Scholarship',
    photo: 'https://randomuser.me/api/portraits/women/22.jpg',
    story:
      'I loved the user-friendly dashboard and the support from the ScholarNestX community. It boosted my confidence and my chances.',
  },
];

const SuccessStories = () => {
  return (
    <section
      className="py-12 px-6 bg-base-100"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2
          className="text-4xl font-bold mb-12 text-primary"
        >
          Success Stories
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ id, name, university, scholarship, photo, story }) => (
            <div
              key={id}
              className="bg-secondary p-6 rounded-lg shadow-md flex flex-col items-center text-center"
            >
              <img
                src={photo}
                alt={`${name}'s photo`}
                className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-accent"
              />
              <h3 className="text-xl font-bold mb-1 text-neutral">
                {name}
              </h3>
              <p className="text-sm italic mb-2 text-accent">
                {scholarship} — <span className="font-semibold">{university}</span>
              </p>
              <p className="text-base-100">{story}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;