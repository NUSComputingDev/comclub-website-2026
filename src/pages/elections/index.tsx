import React from 'react';
import { Link } from 'react-router-dom';
import WindowCard from '../../layout/WindowCard';
import { asset } from '../../lib/asset';
import Faq from './Faq';
import Timeline from './Timeline';
import Documents from './Regulations';
import Footer from './Footer';
import Officer from './Officer';
import Roles from './Roles';
import ElectionProcess from './Process';
import Results from './Results';

// Same look as the home page buttons.
const buttonClass = 'px-6 py-3 rounded-lg border-2 border-primary font-subheading font-bold '
  + 'transition-all duration-100 ease-out hover:scale-[1.05] hover:shadow-lg';

const NOMINATION_FORM = '/elections/48th NUSSU EXCO Representative By-Elections Nomination Form.docx';

function Elections() {
  return (
    <section className='elections h-full gap-4'>
      <h1 className='title'>29th Management Committee Elections</h1>
      <p className='text-neutral-500 text-xl text-center'>
        Find out how <span className='text-[#e58e26] font-semibold'>you</span>{' '}
        can play a part in the NUS Students&apos; Computing Club Elections
        today!
      </p>
      {/* Same window frame as the home page hero and feedback sections. */}
      <div className='w-full px-5 mt-4'>
        <WindowCard
          title='by-elections'
          widthClass='w-full max-w-3xl mx-auto'
          content={
            <div className='flex flex-col items-center gap-4 px-6 py-8 text-center'>
              <h2 className='text-2xl font-bold text-primary'>48th NUSSU EXCO Representative By-Elections</h2>
              <p className='text-neutral-600 text-lg'>
                Two NUSSU EXCO Representatives will be elected. Nominations close on{' '}
                <b>15 December 2026, 1200H</b>.
              </p>
              <div className='flex flex-wrap justify-center gap-3'>
                <Link to='/elections/by-elections' className={`${buttonClass} bg-primary text-white`}>
                  View details
                </Link>
                <a href={asset(NOMINATION_FORM)} className={`${buttonClass} text-primary`}>
                  Nomination form
                </a>
              </div>
            </div>
          }
        ></WindowCard>
      </div>
      <Results />
      <Link to='/candidates' className='text-[#e58e26] font-semibold hover:underline'>
        Meet the 29th MC candidates &rarr;
      </Link>
      <Timeline />
      <Roles />
      <ElectionProcess />
      <Documents />
      <Officer />
      <Faq />
      <Footer />
    </section>
  );
}

export default Elections;
