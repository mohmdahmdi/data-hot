import React from 'react';

const BreadCrumbs = ({ children }: { children: React.ReactNode }) => {
  return <div className="flex items-center">{children}</div>;
};

export default BreadCrumbs;
