import { useState, useRef } from 'react';
import InfoIcon from '../assets/images/icon-info.svg?react';

const TextArea = () => {
  const [excludeChecked, setExcludeChecked] = useState(false);
  const [limitChecked, setLimitChecked] = useState(false);
  const [characterLength, setCharacterLength] = useState(2000);
  const [text, setText] = useState('');
  const minutes = Math.ceil(text.length / 1200);

  return (
    <section className='flex flex-col mt-[var(--spacing-500)] lg:mt-[var(--spacing-600)] '>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={characterLength}
        rows={4}
        className={`px-[var(--spacing-150)] pt-[var(--spacing-150)]
    mx-[var(--spacing-200)] lg:mx-0 lg:w-full
    bg-neutral-100 dark:bg-neutral-700 border rounded-[var(--radius-12)] border-[var(--spacing-025)]
    text-neutral-700 dark:text-neutral-200 leading-relaxed 
    resize-none outline-none text-[var(--fs-3)] ${
      text.length >= characterLength
        ? 'border-orange-800 shadow-[-1px_-1px_9px_5px_#DA3701]'
        : 'border-neutral-200 dark:border-neutral-600'
    }`}
      ></textarea>
      {text.length >= characterLength && (
        <div className='mx-[var(--spacing-200)] lg:mx-0 mt-[var(--spacing-200)] flex text-orange-800'>
          <InfoIcon className='relative top-1 mr-1' />
          <p>Limit reached! Your text exceeds 300 characters.</p>
        </div>
      )}

      <div className='md:text-[15px] lg:text-[16px] flex flex-col gap-[var(--spacing-150)] justify-between mt-[var(--spacing-200)] mx-[var(--spacing-200)] lg:mx-0 text-[var(--fs-4)] text-neutral-700 dark:text-neutral-200 md:flex-row flex-wrap'>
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
              onChange={() => {
                setLimitChecked(!limitChecked);
                setCharacterLength(2000);
              }}
            />
            <label htmlFor='Set Caracter Limit'>Set Character Limit</label>
            {limitChecked && (
              <input
                onChange={(e) =>
                  setCharacterLength(parseInt(e.target.value) || 0)
                }
                type='number'
                className='ml-2 border border-neutral-600 rounded-[var(--radius-6)] appearance-none outline-none w-14 text-center'
              />
            )}
          </div>
        </div>
        <p>
          Approx. reading time: {`<${minutes} minute${minutes > 1 ? 's' : ''}`}
        </p>
      </div>
    </section>
  );
};

export default TextArea;
