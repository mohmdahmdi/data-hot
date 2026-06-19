'use client';

import React, { useState } from 'react';
import SideBarGroup from './SideBarGroup';
import SideBarItem from './SideBarItem';
import { FaCodeBranch, FaDatabase, FaTable, FaUser } from 'react-icons/fa';
import { MdDashboard, MdSettings, MdShield } from 'react-icons/md';
import SideBarHeader from './SideBarHeader';
import { usePathname, useRouter } from 'next/navigation';
import { GoGitMerge, GoWorkflow } from 'react-icons/go';
import { TiFlowMerge } from 'react-icons/ti';
import clsx from 'clsx';

const SideBar = () => {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();

  return (
    <nav
      className={clsx(
        'sticky left-0 top-0 h-screen bg-black px-2 overflow-hidden transition-all duration-300',
        open ? 'w-60' : 'w-14',
      )}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <SideBarHeader icon={FaDatabase} title="DataHot" onClick={() => {}} open={open} />
      <div className="h-px w-full bg-neutral-900 mb-" />
      <SideBarGroup open={open} title="main" />
      <SideBarItem
        open={open}
        icon={MdDashboard}
        title="Dashbord"
        href={'/dashboard'}
        active={path.startsWith('/dashboard')}
      />
      <SideBarItem
        open={open}
        icon={FaDatabase}
        title="Datasets"
        href={'/datasets'}
        active={path.startsWith('/datasets')}
      />
      <SideBarItem
        open={open}
        icon={FaCodeBranch}
        title="Contributions"
        href={'/contributions'}
        active={path.startsWith('/contributions')}
      />
      <SideBarItem
        open={open}
        icon={GoWorkflow}
        title="Pipelines"
        href={'/pipelines'}
        active={path.startsWith('/pipelines')}
      />
      <SideBarItem
        open={open}
        icon={FaTable}
        title="Schema"
        href={'/schema'}
        active={path.startsWith('/schema')}
      />

      <SideBarGroup open={open} title="govern" />
      <SideBarItem
        open={open}
        icon={MdShield}
        active={path.startsWith('/governance')}
        title="Governance"
        href={'/governance'}
      />
      <SideBarItem
        open={open}
        icon={GoGitMerge}
        active={path.startsWith('/review')}
        title="Review"
        href={'/review'}
      />
      <SideBarItem
        open={open}
        icon={TiFlowMerge}
        active={path.startsWith('/lineage')}
        title="Lineage"
        href={'/lineage'}
      />

      <SideBarGroup open={open} title="account" />
      <SideBarItem
        open={open}
        icon={FaUser}
        active={path.startsWith('/profile')}
        title="Profile"
        href={'/profile'}
      />
      <SideBarItem
        open={open}
        icon={MdSettings}
        active={path.startsWith('/settings')}
        title="Settings"
        href={'/settings'}
      />
    </nav>
  );
};

export default SideBar;
