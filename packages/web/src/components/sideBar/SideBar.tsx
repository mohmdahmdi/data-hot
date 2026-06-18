'use client';

import React, { useState } from 'react';
import SideBarGroup from './SideBarGroup';
import SideBarItem from './SideBarItem';
import {
  FaCodeBranch,
  FaDatabase,
  FaRegMehBlank,
  FaStepForward,
  FaTable,
  FaUser,
} from 'react-icons/fa';
import { MdDashboard, MdMerge, MdSettings, MdShield } from 'react-icons/md';
import SideBarHeader from './SideBarHeader';

const SideBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav
      className="h-screen left-0 top-0 bg-black px-2 sticky"
      onMouseOver={() => setOpen(true)}
      onMouseOut={() => setOpen(false)}
    >
      <SideBarHeader icon={FaDatabase} title="DataHot" onClick={() => {}} open={open}/>
      <div className="h-px w-full bg-neutral-900 mb-" />
      <SideBarGroup open={open} title="main" />
      <SideBarItem open={open} icon={MdDashboard} title="Dashbord" onClick={() => {}} />
      <SideBarItem open={open} icon={FaDatabase} title="Datasets" onClick={() => {}} />
      <SideBarItem open={open} icon={FaCodeBranch} title="Contributions" onClick={() => {}} active />
      <SideBarItem open={open} icon={FaStepForward} title="Pipelines" onClick={() => {}} />
      <SideBarItem open={open} icon={FaTable} title="Schema" onClick={() => {}} />

      <SideBarGroup open={open} title="govern" />
      <SideBarItem open={open} icon={MdShield} title="Governance" onClick={() => {}} />
      <SideBarItem open={open} icon={MdMerge} title="Review" onClick={() => {}} />
      <SideBarItem open={open} icon={FaRegMehBlank} title="Lineage" onClick={() => {}} />

      <SideBarGroup open={open} title="account" />
      <SideBarItem open={open} icon={FaUser} title="Profile" onClick={() => {}} />
      <SideBarItem open={open} icon={MdSettings} title="Settings" onClick={() => {}} />
    </nav>
  );
};

export default SideBar;
