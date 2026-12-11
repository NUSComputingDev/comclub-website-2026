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
      <p className='text-neutral-500 text-lg text-center mx-5'>
        We are also holding by-elections for two NUSSU EXCO Representatives.
        Nominations close 15 Dec, 1200H.{' '}
        <Link to='/elections/by-elections' className='text-[#e58e26] font-semibold underline'>
          How to run
        </Link>
      </p>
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
