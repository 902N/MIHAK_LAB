import { Link } from 'react-router-dom';

const categories = [
  {
    title: '성분분석',
    english: 'Component Analysis',
    icon: <path d="M8 17h48M9 54h46M13 11h10m-8 0v29a3 3 0 0 0 6 0V11m6 0h10m-8 0v29a3 3 0 0 0 6 0V11m6 0h10m-8 0v29a3 3 0 0 0 6 0V11M15 29h6m8 0h6m8 0h6" />,
  },
  {
    title: '기능성 평가',
    english: 'Functionality Evaluation',
    icon: <path d="M29 10l4-5 5 3-3 6m-6-4 9 5-11 20-9-5zm8 8a17 17 0 0 1 5 29m-5-25a13 13 0 0 1 2 22M13 34l19 9m-15-4a12 12 0 0 0 14 12m1 5v-6a5 5 0 0 1 10 0v6M15 58h35" />,
  },
  {
    title: '물성평가',
    english: 'Physical & Texture Analysis',
    icon: <path d="M15 11a5 5 0 0 1 5 5v32a5 5 0 0 1-10 0V16a5 5 0 0 1 5-5Zm34 0a5 5 0 0 1 5 5v32a5 5 0 0 1-10 0V16a5 5 0 0 1 5-5ZM10 22h44m-25-3 6 6m0-6-6 6M15 30v18m34-20h2m-2 5h2m-2 5h2m-2 5h2m-2 5h2" />,
  },
  {
    title: '이화학 분석',
    english: 'Physicochemical Analysis',
    icon: <>
      <path d="M28 10h17v5H28zM31 15v13m11-13v13l13 23a4 4 0 0 1-4 6H22a4 4 0 0 1-4-6l4-7m8 3h20" />
      <circle cx="20" cy="33" r="9" />
      <path d="m27 40 9 10m-19-22a5 5 0 0 1 5 0" />
    </>,
  },
  {
    title: '맞춤형 R&D',
    english: 'Customized R&D',
    icon: <>
      <rect x="7" y="12" width="50" height="35" rx="4" />
      <path d="M7 40h50M26 47v7m12-7v7m-16 0h20M15 33l9-9 7 5 12-10m-4 0h4v4" />
    </>,
  },
];

export default function LabServiceCategories() {
  return (
    <ul className="lab-categories" aria-label="연구 서비스 분야">
      {categories.map(({ title, english, icon }) => (
        <li key={title}>
          <Link to={'/contact?' + new URLSearchParams({ subject: title + ' 문의' })}>
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.3"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
            <h2>{title}</h2>
            <p lang="en">{english}</p>
            <span className="lab-category-action">문의하기 <span aria-hidden="true">↗</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
