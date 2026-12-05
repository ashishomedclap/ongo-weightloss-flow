import React from 'react';
import goodrxLogo from '../../assets/good-rx/goodrx-logo.svg';

export default function GoodRxHeader() {
  return (
    <header className="grx-header">
      <img src={goodrxLogo} alt="GoodRx" className="grx-header-logo" />
    </header>
  );
}
