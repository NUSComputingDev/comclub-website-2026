import React from 'react';
import { Link } from 'react-router-dom';
import Faq from './Faq';
import Timeline from './Timeline';
import Documents from './Regulations';
import Footer from './Footer';
import Officer from './Officer';
import Roles from './Roles';
import ElectionProcess from './Process';
import Results from './Results';

function Elections() {
  return (
    <section className='elections h-full gap-4'>
      <h1 className='title'>29th Management Committee Elections</h1>
      <p className='text-neutral-500 text-xl text-center'>
        Find out how <span className='text-[#e58e26] font-semibold'>you</span>{' '}
        can play a part in the NUS Students&apos; Computing Club Elections
        today!
      </p>
      <div className='flex flex-col items-center gap-4 mx-5 mt-4'>
        <p className='text-neutral-600 text-lg text-center'>
          <b className='text-primary'>48th NUSSU EXCO Representative By-Elections:</b>{' '}
          nominations close on 15 December 2026, 1200H.
        </p>
        {/* Same look as the home page buttons. */}
        <Link
          to='/elections/by-elections'
          className='px-6 py-3 rounded-lg border-2 border-primary bg-primary text-white font-subheading font-bold
            transition-all duration-100 ease-out hover:scale-[1.05] hover:shadow-lg'
        >
          View by-election details
        </Link>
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
