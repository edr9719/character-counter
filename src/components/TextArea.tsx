import { useState } from 'react';
const TextArea = () => {
  const [excludeChecked, setExcludeChecked] = useState(false);
  const [limitChecked, setLimitChecked] = useState(false);

  return (
    <section className='flex flex-col mt-[var(--spacing-500)] lg:mt-[var(--spacing-600)] '>
      <textarea
        rows={4}
        className='
    px-[var(--spacing-150)] pt-[var(--spacing-150)]
    mx-[var(--spacing-200)] lg:mx-0 lg:w-full
    bg-neutral-100 dark:bg-neutral-700 border rounded-[var(--radius-12)] border-[var(--spacing-025)]
    border-neutral-200 dark:border-neutral-600 text-neutral-700 dark:text-neutral-200 leading-relaxed 
    resize-none outline-none text-[var(--fs-3)]
  '
      ></textarea>
      <div className='flex flex-col gap-[var(--spacing-150)] justify-between mt-[var(--spacing-200)] mx-[var(--spacing-200)] lg:mx-0 text-[var(--fs-4)] text-neutral-700 dark:text-neutral-200 md:flex-row flex-wrap'>
        <div className='flex flex-col gap-[var(--spacing-150)] md:flex-row'>
          {/* Exclude Spaces Checkbox */}

          <div>
            <input
              type='checkbox'
              name='Exclude Spaces'
              className='mr-2.5'
              checked={excludeChecked}
              onChange={() => setExcludeChecked(!limitChecked)}
            />
            <label htmlFor='Exclude Spaces'>Exclude Spaces</label>
          </div>

          {/* Character LimitCheckbox */}
          <div>
            <input
              type='checkbox'
              name='Set Caracter Limit'
              className='mr-2.5'
              checked={limitChecked}
              onChange={() => setLimitChecked(!limitChecked)}
            />
            <label htmlFor='Set Caracter Limit'>Set Character Limit</label>
          </div>
        </div>
        <p className='md:text-[13px] lg:text-[16px]'>
          Approx. reading time: {'<1minute'}
        </p>
      </div>
    </section>
  );
};

export default TextArea;
