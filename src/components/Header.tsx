import logoLight from '../assets/images/logo-light-theme.svg';
import logoDark from '../assets/images/logo-dark-theme.svg';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <header>
      <div className='flex justify-between'>
        <img src={logoLight} alt='Logo' className='dark:hidden' />
        <img src={logoDark} alt='Logo' className='hidden dark:block' />
        <ThemeToggle />
      </div>
      <h1 className='mt-[var(--spacing-600)] text-center text-6xl dark:text-neutral-100 tex-[var(----fs-1-mobile)] md:tex-[var(----fs-1)]'>
        Analyze your text
        <br />
        in real-time
      </h1>
    </header>
  );
};

export default Header;
