import React from 'react';
import { FaPaw } from 'react-icons/fa';

import { Trail, Step } from './styles';

interface IPawTrail {
  steps?: number;
  light?: boolean;
}

/* Divisor decorativo: uma trilha de pegadas atravessando a página */
const PawTrail: React.FC<IPawTrail> = ({ steps = 7, light }) => (
  <Trail aria-hidden="true" $light={light}>
    {Array.from({ length: steps }, (_, i) => (
      <Step key={i} $index={i}>
        <FaPaw />
      </Step>
    ))}
  </Trail>
);

export default PawTrail;
