import React from 'react';

const BreadCrumbs = ({ children }: { children: React.ReactNode }) => {
  return <div className='flex gap-x-3'>{children}</div>;
};

export default BreadCrumbs;
