import React from 'react';
import { techStackData } from '../../data/techStackData';

const TechStackSection: React.FC = () => (
  <section className="relative z-20 -mt-8 rounded-t-3xl bg-gradient-to-br from-slate-50 to-blue-50 py-20">
    <div className="container relative z-10 mx-auto px-4">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-4xl font-bold text-gray-800">Tech Stack</h2>
        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          Technologies and tools I use to build digital products.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Object.entries(techStackData).map(([id, tech]) => (
          <div
            key={id}
            className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-md"
          >
            <i
              className={tech.icon}
              aria-hidden="true"
              style={{ color: tech.color, fontSize: '40px' }}
            />
            <span className="font-semibold text-gray-800">{tech.name}</span>
            <span className="text-sm text-gray-500">{tech.category}</span>
          </div>
        ))}
      </div>
    </div>

    <link
      rel="stylesheet"
      type="text/css"
      href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
    />
  </section>
);

export default TechStackSection;
