import React, { useState } from 'react';
import { UserIcon } from '@heroicons/react/solid';
import { asset } from '../../lib/asset';
import { officers as mainElectionOfficers } from './constants';

export interface ElectionOfficer {
  name: string;
  role: string;
  /** Path under /public, e.g. '/members/ChenDongJun.jpg'. */
  img: string;
}

function OfficerPhoto({ officer }: { officer: ElectionOfficer }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className='flex flex-col items-center justify-center w-full h-full bg-neutral-100 text-neutral-400'>
        <UserIcon className='w-12 h-12' aria-hidden='true' />
      </div>
    );
  }

  return (
    <img
      src={asset(officer.img)}
      alt={officer.name}
      loading='lazy'
      className='w-full h-full object-cover object-center'
      onError={() => setFailed(true)}
    />
  );
}

interface OfficerProps {
  officers?: ElectionOfficer[];
  title?: string;
}

const defaultOfficers: ElectionOfficer[] = mainElectionOfficers.map((o) => ({
  name: o.name,
  role: o.role,
  img: `/members/thumbs/${o.imageName}.webp`,
}));

function Officer({ officers = defaultOfficers, title = 'Elections Committee' }: OfficerProps) {
  return (
    <div className='officers w-full px-5'>
      <h1 className='my-8'>{title}</h1>
      <ul className='flex flex-wrap justify-center gap-8 py-4'>
        {officers.map((officer) => (
          <li
            key={officer.name}
            className='w-48 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm'
          >
            <div className='aspect-[3/4] w-full'>
              <OfficerPhoto officer={officer} />
            </div>
            <div className='p-3 text-center'>
              <p className='font-semibold text-neutral-800'>{officer.name}</p>
              <p className='text-sm text-[#e58e26] font-medium'>{officer.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Officer;
