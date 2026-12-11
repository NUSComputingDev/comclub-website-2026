import { useEffect, useState } from 'react';
import { MemberProfile, RoleMember } from './RoleCard';
import { WingBranch } from './CommitteeTree';
import roles from './roles.json' with {type: 'json'};
import profiles from './profiles.json' with {type: 'json'};
import { asset } from '../../lib/asset';

// The 29th MC as shown on the About page, plus helpers other pages use to show
// the same member cards and profiles.

interface Member {
  name: string;
  role: string;
  shortName?: string;
  callName?: string;
  img?: string;
}

interface ParsedRole {
  title: string;
  section?: string;
}

const profilesByName = profiles as Record<string, MemberProfile>;

/**
 * Roles are written as `Title, Section`. The section is everything after the
 * first comma, and an optional parenthesised detail (e.g. `Marketing (Merchandise)`)
 * is folded into the displayed title so it doesn't take over the section label.
 */
function parseRole(role: string): ParsedRole {
  const comma = role.indexOf(',');
  if (comma === -1) {
    return { title: role.trim() };
  }

  const title = role.slice(0, comma).trim();
  const tail = role.slice(comma + 1).trim();
  const detail = tail.match(/\(([^)]+)\)/)?.[1];
  const section = tail.replace(/\([^)]*\)/g, '').trim();

  return {
    title: detail ? `${title} · ${detail}` : title,
    section: section || undefined,
  };
}

/**
 * Keep the wing head first, then group everyone else by section so members of
 * the same section sit next to each other.
 */
function orderMembers(members: Member[]): RoleMember[] {
  const sections: string[] = [];
  const parsed = members.map((member) => {
    const { title, section } = parseRole(member.role);
    if (section && !sections.includes(section)) {
      sections.push(section);
    }
    return { member, title, section };
  });

  const [head, ...rest] = parsed;
  rest.sort((a, b) => {
    const aIndex = a.section ? sections.indexOf(a.section) : sections.length;
    const bIndex = b.section ? sections.indexOf(b.section) : sections.length;
    return aIndex - bIndex;
  });

  return [head, ...rest].map(({ member, title, section }) => ({
    name: member.name,
    role: member.role,
    title,
    shortName: member.shortName,
    callName: member.callName,
    wing: '',
    imgSrc: asset(member.img ?? `/members/thumbs/${member.name.replace(/[^A-Za-z0-9]/g, '')}.webp`),
    section,
    sectionIndex: section ? sections.indexOf(section) : -1,
    isLead: false,
    profile: profilesByName[member.name],
  }));
}

/**
 * The committee is a three-tier tree:
 *   1. The President heads P-Wing.
 *   2. The Vice Presidents and office bearers sit directly under the President.
 *   3. Each Vice President's wing holds its directors, grouped by section.
 */
export function buildBranches(): WingBranch[] {
  const entries = Object.entries(roles) as [string, Member[]][];
  const [pWingEntry, ...wingEntries] = entries;

  if (!pWingEntry) {
    return [];
  }

  const [pWingName, pWingRaw] = pWingEntry;

  const wings = wingEntries.map(([wing, members]) => ({
    wing,
    members: orderMembers(members).map((member, index) => ({
      ...member,
      wing,
      isLead: index === 0,
    })),
  }));

  const [president, ...officeBearers] = orderMembers(pWingRaw).map((member, index) => ({
    ...member,
    wing: pWingName,
    isLead: index === 0,
  }));

  const vicePresidents = wings.map(({ wing, members: wingMembers }) => ({
    ...wingMembers[0],
    wing: pWingName,
    isLead: true,
    title: `${wingMembers[0].title} · ${wing}`,
  }));

  return [
    {
      wing: pWingName,
      subtitle: 'Executive Committee',
      featured: true,
      head: president,
      groups: [
        { label: 'Vice Presidents', members: vicePresidents },
        { label: 'Office Bearers', members: officeBearers },
      ],
    },
    ...wings.map(({ wing, members: wingMembers }) => ({
      wing,
      leader: wingMembers[0],
      groups: [{ members: wingMembers.slice(1) }],
    })),
  ];
}

/**
 * Every committee member by name, as shown on the About page. Other pages use
 * this to show the same card and open the same profile.
 */
export function findCommitteeMember(name: string): RoleMember | undefined {
  for (const branch of buildBranches()) {
    const members = [branch.head, branch.leader, ...branch.groups.flatMap((group) => group.members)];
    const found = members.find((member) => member?.name === name && !member.title.includes(' · '));
    if (found) {
      return found;
    }
  }
  return undefined;
}

/** The member whose profile is open; Escape closes it and the page stops scrolling behind it. */
export function useSelectedMember() {
  const [selected, setSelected] = useState<RoleMember | null>(null);

  useEffect(() => {
    if (!selected) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return [selected, setSelected] as const;
}
