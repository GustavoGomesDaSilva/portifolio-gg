import React from 'react';
export const Arrow = ({diagonal=false}) => <span aria-hidden="true" className="arrow">{diagonal?'↗':'↘'}</span>;
export const External = ({href,children,className=''}) => <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
export const SectionLabel=({n,children})=><div className="section-label"><span>{n} /</span> {children}</div>;
