import React, { useMemo } from 'react';
import CommitteeTree from './CommitteeTree';
import MemberModal from './MemberModal';
import { buildBranches, useSelectedMember } from './committee';
import './RolesSection.css';

function RolesSection() {
  const [selected, setSelected] = useSelectedMember();
  const branches = useMemo(buildBranches, []);

  return (
    <div className='roles-section'>
      <CommitteeTree branches={branches} onSelect={setSelected}></CommitteeTree>

      {
        selected && (
          <MemberModal
            member={selected}
            onClose={() => setSelected(null)}
          ></MemberModal>
        )
      }
    </div>
  );
}

export default RolesSection;
