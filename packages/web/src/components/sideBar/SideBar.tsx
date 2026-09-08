'use client';

import React, { useState } from 'react';
import SideBarGroup from './SideBarGroup';
import SideBarItem from './SideBarItem';
import {
  FaCodeBranch,
  FaDatabase,
  FaNewspaper,
  FaSatelliteDish,
  FaTable,
  FaTags,
  FaUser,
  FaUserShield,
  FaUsers,
} from 'react-icons/fa';
import { MdDashboard, MdSettings, MdShield, MdTune } from 'react-icons/md';
import SideBarHeader from './SideBarHeader';
import { usePathname, useRouter } from 'next/navigation';
import { GoGitMerge, GoWorkflow } from 'react-icons/go';
import { TiFlowMerge } from 'react-icons/ti';
import clsx from 'clsx';
import { useAuth } from '@/hooks/useAuth';

const SideBar = () => {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();
  const { user } = useAuth();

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
      <SideBarItem
        open={open}
        icon={FaSatelliteDish}
        active={path.startsWith('/gateway')}
        title="Data Gateway"
        href={'/gateway'}
      />

      {user?.role === 'admin' && (
        <>
          <SideBarGroup open={open} title="admin" />
          <SideBarItem
            open={open}
            icon={FaUserShield}
            active={path === '/admin'}
            title="Overview"
            href={'/admin'}
          />
          <SideBarItem
            open={open}
            icon={FaUsers}
            active={path.startsWith('/admin/users')}
            title="Users"
            href={'/admin/users'}
          />
          <SideBarItem
            open={open}
            icon={FaDatabase}
            active={path.startsWith('/admin/datasets')}
            title="Datasets"
            href={'/admin/datasets'}
          />
          <SideBarItem
            open={open}
            icon={FaTags}
            active={path.startsWith('/admin/categories')}
            title="Categories"
            href={'/admin/categories'}
          />
          <SideBarItem
            open={open}
            icon={GoGitMerge}
            active={path.startsWith('/admin/reviews')}
            title="Reviews"
            href={'/admin/reviews'}
          />
          <SideBarItem
            open={open}
            icon={FaNewspaper}
            active={path.startsWith('/admin/blogs')}
            title="Blog"
            href={'/admin/blogs'}
          />
          <SideBarItem
            open={open}
            icon={MdTune}
            active={path.startsWith('/admin/settings')}
            title="Settings"
            href={'/admin/settings'}
          />
        </>
      )}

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
