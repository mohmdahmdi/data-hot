import React from 'react';
import BreadCrumbs from './BreadCrumbs';
import BreadCrumbsItem from './BreadCrumbsItem';
import UserSection from './UserSection';
import Notification from './Notification';
import SearchSection from './SearchSection';

const TopBar = () => {
  return (
    <div className="w-full h-11 bg-white px-4 shadow-sm flex justify-between items-center">
      <BreadCrumbs>
        <BreadCrumbsItem title="DataHot" />
        <BreadCrumbsItem title="Contributing" />
        <BreadCrumbsItem title="Active Contributions" active />
      </BreadCrumbs>
      <div className='flex items-center gap-x-3'>
        <SearchSection />
        <Notification />
        <UserSection username="j.chen" />
      </div>
    </div>
  );
};

export default TopBar;
