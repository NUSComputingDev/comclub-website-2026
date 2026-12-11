/* eslint-disable @stylistic/max-len */
import React from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../../lib/asset';
import Timeline, { TimelineEvent } from './Timeline';
import Officer, { ElectionOfficer } from './Officer';
import Footer from './Footer';
import roles from '../about/roles.json' with { type: 'json' };
import './index.css';

// Everything on this page comes from the club's By-Election Standing Orders
// (version of 8 Dec 2026) and the 48th UEC By-Elections briefing.

const SUBMIT_EMAIL = 'elections@nuscomputing.com';
const NOMINATION_DEADLINE = '15 December 2026, 1200H';
const PUBLICITY_PHRASE = 'NUS Students’ Computing Club EXCO Representative By-Elections';

const NOMINATION_FORM = '/elections/48th NUSSU EXCO Representative By-Elections Nomination Form.docx';
const CLUB_STANDING_ORDERS = '/elections/AY2026_27_Computing_Club_By-Election_Standing_Orders.pdf';

const timelineEvents: TimelineEvent[] = [
  {
    title: 'Nominations open',
    date: '12 Dec 2026, Saturday',
    description: 'Download the nomination form, get it signed, and send it in.',
  },
  {
    title: 'Nominations close',
    date: '15 Dec 2026, Tuesday 1200H',
    description: `Last chance to email your form to ${SUBMIT_EMAIL}. We will tell every nominee whether their nomination is accepted.`,
  },
  {
    title: 'Campaigning',
    date: '16 - 18 Dec 2026, Wednesday to Friday',
    description: 'Candidates can put up posters and post online to tell members why they are running.',
  },
  {
    title: 'Cooling-off day',
    date: '19 Dec 2026, Saturday',
    description: 'No campaigning. Physical posters come down and no new online posts go up.',
  },
  {
    title: 'Voting',
    date: '20 - 21 Dec 2026, Sunday and Monday',
    description: 'Club members vote. How to vote will be sent to members before polls open.',
  },
  {
    title: 'Results',
    date: '22 Dec 2026, Tuesday',
    description: 'Results are sent to the Union Election Committee and posted on this page.',
  },
];

// Photos come from the 29th MC list on the About page, so they stay in sync.
const committeePhotos = new Map(
  Object.values(roles).flat().map((member) => [member.name, member.img]),
);
const officer = (name: string, role: string): ElectionOfficer => ({
  name,
  role,
  img: committeePhotos.get(name) ?? '',
});

const officers: ElectionOfficer[] = [
  officer('Gullapalli Chetan', 'Returning Officer'),
  officer('Yin Chengyan Amy', 'Election Officer'),
  officer('Joshua Jacob Thomas', 'Election Officer'),
];

const consultationSigners = ['Gullapalli Chetan', 'Yin Chengyan Amy', 'Chan Shi Hui, Mikki'];

const documents = [
  { title: '48th NUSSU EXCO Representative By-Elections Nomination Form', link: NOMINATION_FORM },
  { title: 'AY2026/27 Computing Club By-Election Standing Orders', link: CLUB_STANDING_ORDERS },
  { title: 'Standing Orders of the Union Election Committee (48th Council By-Elections)', link: '/elections/48th_UEC_By-Elections_Standing_Orders_AY26_27.pdf' },
  { title: 'NUSSU Executive Committee Election Regulations', link: '/elections/NUSSU_Executive_Committee_Election_Regulations_Rev_Ed_2021_Mar.pdf' },
  { title: 'NUSSU Constitution (Rev Ed Jul 2026)', link: '/elections/NUSSU_Constitution_Rev_Ed_Jul_2026.pdf' },
  { title: 'NUS Regulation 9', link: '/elections/NUS_Regulation_9.pdf' },
  { title: 'NUS Computing Club Constitution', link: '/elections/NUS Computing Club Constitution.pdf' },
];

const keyFacts = [
  { label: 'Seats', value: '2', note: 'NUSSU EXCO Representatives' },
  { label: 'Nominations', value: '12 - 15 Dec', note: 'Closes 1200H on 15 Dec' },
  { label: 'Voting', value: '20 - 21 Dec', note: 'Results on 22 Dec' },
];

function Section({ id, title, subtitle, children }: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className='w-full mx-auto px-5 py-8 bg-white h-full' id={id}>
      <div className='flex flex-col items-center process'>
        <h1>{title}</h1>
        {subtitle && (
          <p className='text-neutral-500 text-xl mt-3 text-center'>{subtitle}</p>
        )}
      </div>
      <div className='my-10 md:w-[45%] w-full flex justify-center flex-col mx-auto'>
        {children}
      </div>
    </div>
  );
}

function Divider() {
  return <div className='border-t border-gray-300 my-6 w-full md:w-[48%] mx-auto'></div>;
}

const subList = 'list-inside ml-8 mt-2 space-y-2';
const linkClass = 'text-[#e58e26] font-semibold hover:underline';

function ByElections() {
  return (
    <section className='elections h-full gap-4'>
      <div className='flex flex-col items-center gap-3 px-5'>
        <Link to='/elections' className='text-sm text-neutral-500 hover:text-primary'>
          &larr; Back to Elections
        </Link>
        <h1 className='title'>48th NUSSU EXCO Representative By-Elections</h1>
        <p className='text-neutral-500 text-xl text-center max-w-2xl'>
          The Computing Club is electing{' '}
          <span className='text-[#e58e26] font-semibold'>two</span>{' '}
          NUSSU Executive Committee Representatives to sit on the NUSSU Union Council.
        </p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl px-5'>
        {keyFacts.map((fact) => (
          <div key={fact.label} className='rounded-xl border border-neutral-200 bg-white p-5 text-center shadow-sm'>
            <p className='text-sm font-medium text-neutral-500'>{fact.label}</p>
            <p className='text-3xl font-bold text-primary mt-1'>{fact.value}</p>
            <p className='text-sm text-neutral-500 mt-1'>{fact.note}</p>
          </div>
        ))}
      </div>

      <div className='flex flex-wrap justify-center gap-3 px-5'>
        <a
          href={asset(NOMINATION_FORM)}
          className='rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90'
        >
          Download nomination form
        </a>
        <a
          href={asset(CLUB_STANDING_ORDERS)}
          target='_blank'
          rel='noopener noreferrer'
          className='rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-neutral-50'
        >
          Read the standing orders
        </a>
      </div>

      <Timeline
        events={timelineEvents}
        blurb={
          <span className='text-sm tracking-wide font-medium'>
            All dates follow the timeline set by the{' '}
            <span className='text-primary font-bold'>NUSSU Union Election Committee</span>{' '}
            for every club holding by-elections this December.
          </span>
        }
      />

      <Section id='eligibility-section' title='Who can run' subtitle='Check this before you start on the form.'>
        <ol className='list-decimal space-y-4 ml-4'>
          <li>
            You must be a Club Member<strong className='text-red-600'>*</strong>. Every Club Member can run and can vote.
          </li>
          <li>
            You can only run for NUSSU EXCO Representative in this by-election. There are no Management Committee seats up for election.
          </li>
          <li>
            You are <b>not</b> eligible if you are:
            <ol className={subList} style={{ listStyle: 'lower-alpha' }}>
              <li>found guilty of a disciplinary offence under NUS Statute 6, Regulations 10 and 10A; or</li>
              <li>under academic warning or probation this year.</li>
            </ol>
          </li>
          <li>
            You cannot run as an EXCO Representative for more than one constituent club.
          </li>
          <li>
            The Union Election Committee runs a background check on every nominee.
          </li>
        </ol>
        <p className='text-red-600 mt-4'>
          <strong>*</strong> A Club Member is a full-time undergraduate in AY26/27 registered under the School of Computing.
          Students in the College of Design and Engineering whose primary major is Computer Engineering are members too.
        </p>
      </Section>

      <Divider />

      <Section id='nomination-section' title='How to nominate yourself' subtitle={`Send everything in by ${NOMINATION_DEADLINE}.`}>
        <ol className='list-decimal space-y-4 ml-4'>
          <li>
            Download the{' '}
            <a href={asset(NOMINATION_FORM)} className={linkClass}>48th NUSSU EXCO Representative By-Elections Nomination Form</a>{' '}
            and fill in your details. Attach a recent photo of yourself.
          </li>
          <li>
            Get a <b>proposer</b> and a <b>seconder</b> to sign it.
            <ol className={subList} style={{ listStyle: 'lower-alpha' }}>
              <li>Both must be Club Members.</li>
              <li>You cannot propose or second your own form.</li>
              <li>Members of the Election Committee (listed below) cannot propose or second.</li>
              <li>A Management Committee member may propose or second more than one form.</li>
            </ol>
          </li>
          <li>
            <b>Consult</b> one of these Management Committee members, who are also on the 48th NUSSU Council, about the roles and duties of an EXCO Representative. They sign Part III of the form to show the consultation happened. Signing is not an endorsement.
            <ol className={subList} style={{ listStyle: 'lower-alpha' }}>
              {consultationSigners.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ol>
          </li>
          <li>
            Sign the declaration in Part IV, then email the completed form to{' '}
            <a href={`mailto:${SUBMIT_EMAIL}`} className={linkClass}>{SUBMIT_EMAIL}</a>{' '}
            by <b><u>{NOMINATION_DEADLINE}</u></b>.
          </li>
          <li>
            We will tell you whether your nomination is accepted by the end of the nomination period.
          </li>
        </ol>
      </Section>

      <Divider />

      <Section title='If something goes wrong with your nomination'>
        <ol className='list-decimal space-y-4 ml-4'>
          <li>
            The Election Committee can reject a form that is incomplete, irregular, or contains false information. If that happens, we will tell you in writing, with reasons, within 1 day of nominations closing.
          </li>
          <li>
            You can ask us to review the decision within 2 days of nominations closing. Our final decision comes within 3 days.
          </li>
          <li>
            You can then ask the Union Election Committee to review it within 4 days of nominations closing. Their decision is final, and voting goes ahead on the planned dates either way.
          </li>
          <li>
            To withdraw, email us a signed letter of withdrawal with your reasons. Until we get one, your nomination stands.
          </li>
        </ol>
      </Section>

      <Divider />

      <Section id='campaigning-section' title='Campaigning' subtitle='16 to 18 December 2026'>
        <ol className='list-decimal space-y-4 ml-4'>
          <li>
            Once your nomination is accepted, you can put up posters and flyers and post online to tell members you are running. Nothing that becomes a nuisance or harms the reputation of NUSSU or its clubs.
          </li>
          <li>
            Physical posters can only go on the General Notice Boards of any faculty. Each one must:
            <ol className={subList} style={{ listStyle: 'lower-alpha' }}>
              <li>
                show this exact phrase:{' '}
                <span className='font-semibold'>&ldquo;{PUBLICITY_PHRASE}&rdquo;</span>{' '}
                or <span className='font-semibold'>&ldquo;NUSSU 48th EXCO Representative By-Elections&rdquo;</span>;
              </li>
              <li>be no larger than A3; and</li>
              <li>carry the NUSSU noticeboard stamp or the club stamp.</li>
            </ol>
          </li>
          <li>
            Short forms like &ldquo;Comp Club EXCO Rep Elections&rdquo; do not count. Posters that break the rules are taken down, and we can ask you to remove online posts that break them too.
          </li>
          <li>
            Not sure if something is allowed? Ask us before you put it up.
          </li>
          <li>
            19 December is the cooling-off day. Take down physical posters 24 hours before voting starts. Online posts already up can stay, but do not make or share new ones.
          </li>
        </ol>
      </Section>

      <Divider />

      <Section id='voting-section' title='Voting and results' subtitle='20 to 21 December 2026'>
        <ol className='list-decimal space-y-4 ml-4'>
          <li>
            Voting is open to all Club Members. We will send details on how to vote before polls open.
          </li>
          <li>
            <b>Two candidates or fewer:</b> it is a Vote of Confidence. You vote Yes, No or Abstain for each candidate. A candidate is elected with Yes votes from at least half of the valid votes cast.
          </li>
          <li>
            <b>More than two candidates:</b> it is a Contested Vote. The two candidates with the most valid votes are elected. A tie for a seat goes to a runoff.
          </li>
          <li>
            Abstain votes do not count towards the number of valid votes. Candidates may vote for themselves.
          </li>
          <li>
            Results are announced within 3 working days of voting and posted here.
          </li>
        </ol>
      </Section>

      <Officer officers={officers} title='By-Election Committee' />
      <p className='text-neutral-500 text-center px-5 max-w-2xl'>
        The Union Election Committee supervises this election. For disputes or appeals, email{' '}
        <a href='mailto:nussu.president@u.nus.edu' className={linkClass}>nussu.president@u.nus.edu</a>{' '}
        and copy vicepresident.int@u.nus.edu and gensec@u.nus.edu.
      </p>

      <div className='w-full mx-auto px-5 py-8 bg-white h-full' id='documents-section'>
        <div className='flex flex-col items-center regulations'>
          <h1>Documents</h1>
          <p className='text-neutral-500 text-xl mt-3 text-center'>
            Last updated 11 December 2026.
          </p>
        </div>
        <div className='grid divide-y divide-neutral-200 max-w-xl mx-auto mt-8'>
          {documents.map((doc) => (
            <div key={doc.link} className='py-5 flex items-center'>
              <div className='mr-4'>
                <i className='fa-solid fa-link text-[#e58e26]'></i>
              </div>
              <p className='pt-text'>
                <a
                  href={asset(doc.link)}
                  className='text-black no-underline hover:underline'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  {doc.title}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </section>
  );
}

export default ByElections;
