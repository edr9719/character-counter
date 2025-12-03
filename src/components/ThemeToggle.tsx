import { useEffect } from 'react';
import sunIcon from '../assets/images/icon-sun.svg';
import moonIcon from '../assets/images/icon-moon.svg';

const ThemeToggle = () => {
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDark = () => {
    const html = document.documentElement;
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  return (
    <span
      onClick={toggleDark}
      className='bg-neutral-100 rounded-[var(--spacing-100)] p-2 dark:bg-neutral-700'
    >
      <img src={sunIcon} className='hidden dark:block' />
      <img src={moonIcon} className='dark:hidden' />
    </span>
  );
};

export default ThemeToggle;
