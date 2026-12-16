import React from 'react';
import Icon from './Icon';

export default function Brand() {
  return (
    <div className="brand">
      <Icon name="lp-logo" className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">Gentize</span>
        <span className="brand-sub">EPUB Studio</span>
      </span>
    </div>
  );
}
