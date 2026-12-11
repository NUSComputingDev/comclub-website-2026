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
      <Link
        to='/elections/by-elections'
        className='mx-5 w-full max-w-3xl rounded-xl border-2 border-[#e58e26] bg-orange-50 p-5
          text-center hover:bg-orange-100'
      >
        <p className='text-sm font-semibold uppercase tracking-wide text-[#e58e26]'>Happening now</p>
        <p className='text-xl font-bold text-primary mt-1'>48th NUSSU EXCO Representative By-Elections</p>
        <p className='text-neutral-600 mt-1'>
          Two seats. Nominations open 12 Dec and close 15 Dec, 1200H. See how to run &rarr;
        </p>
      </Link>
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
