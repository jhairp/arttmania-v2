import React from 'react';
import { Services } from '../sections/Services/Services';
import { Business } from '../sections/Business/Business';
import { Portfolio } from '../sections/Portfolio/Portfolio';

const ServicesPage: React.FC = () => (
  <div className="view-top-pad"><Services titleAs="h1" /><Business /><Portfolio /></div>
);

export default ServicesPage;
