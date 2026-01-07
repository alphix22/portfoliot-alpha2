import React from 'react';

const skills = [
  'Prospection',
  'Négociation',
  'Gestion de projet',
  'Relation client',
  'Excel',
  'Canva',
];

export default function SkillBadges() {
  return (
    <div className="mt-6">
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((label) => (
          <div
            key={label}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-panel border border-surface shadow-sm hover:shadow-glow transition-all transform hover:scale-105 cursor-pointer"
          >
            <svg className="w-5 h-5 text-gold" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
              <use href="/images/circle-check.svg#circle-check" />
            </svg>

            <span className="font-medium text-text">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
