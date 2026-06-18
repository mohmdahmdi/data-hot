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

const SideBar = () => {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();

  return (
    <nav
      className="h-screen left-0 top-0 bg-black px-2 sticky"
      onMouseOver={() => setOpen(true)}
      onMouseOut={() => setOpen(false)}
    >
      <SideBarHeader icon={FaDatabase} title="DataHot" onClick={() => {}} open={open} />
      <div className="h-px w-full bg-neutral-900 mb-" />
      <SideBarGroup open={open} title="main" />
      <SideBarItem
        open={open}
        icon={MdDashboard}
        title="Dashbord"
        onClick={() => {
          router.push('/dashboard');
        }}
        active={path.startsWith('/dashboard')}
      />
      <SideBarItem
        open={open}
        icon={FaDatabase}
        title="Datasets"
        onClick={() => {
          router.push('/datasets');
        }}
        active={path.startsWith('/datasets')}
      />
      <SideBarItem
        open={open}
        icon={FaCodeBranch}
        title="Contributions"
        onClick={() => {
          router.push('/contributions');
        }}
        active={path.startsWith('/contributions')}
      />
      <SideBarItem
        open={open}
        icon={GoWorkflow}
        title="Pipelines"
        onClick={() => {
          router.push('/pipelines');
        }}
        active={path.startsWith('/pipelines')}
      />
      <SideBarItem
        open={open}
        icon={FaTable}
        title="Schema"
        onClick={() => {
          router.push('/schema');
        }}
        active={path.startsWith('/schema')}
      />

      <SideBarGroup open={open} title="govern" />
      <SideBarItem
        open={open}
        icon={MdShield}
        active={path.startsWith('/governance')}
        title="Governance"
        onClick={() => {
          router.push('/governance');
        }}
      />
      <SideBarItem
        open={open}
        icon={GoGitMerge}
        active={path.startsWith('/review')}
        title="Review"
        onClick={() => {
          router.push('/review');
        }}
      />
      <SideBarItem
        open={open}
        icon={TiFlowMerge}
        active={path.startsWith('/lineage')}
        title="Lineage"
        onClick={() => {
          router.push('/lineage');
        }}
      />

      <SideBarGroup open={open} title="account" />
      <SideBarItem
        open={open}
        icon={FaUser}
        active={path.startsWith('/profile')}
        title="Profile"
        onClick={() => {
          router.push('/profile');
        }}
      />
      <SideBarItem
        open={open}
        icon={MdSettings}
        active={path.startsWith('/settings')}
        title="Settings"
        onClick={() => {
          router.push('/settings');
        }}
      />
    </nav>
  );
};

export default SideBar;
