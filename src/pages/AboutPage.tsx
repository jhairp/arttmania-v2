import React from 'react';
import { About } from '../sections/About/About';
import { Location } from '../sections/Location/Location';
import { Contact } from '../sections/Contact/Contact';

const AboutPage: React.FC = () => (
  <div className="view-top-pad"><About titleAs="h1" /><Location /><Contact /></div>
);

export default AboutPage;
