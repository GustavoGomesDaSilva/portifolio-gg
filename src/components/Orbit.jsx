import React from 'react';
const tech = [
{name:'React',label:'01 / COMPONENTES',color:'#61DAFB',code:['const UI = ({ state }) => (','  <Interface state={state} />',');'],desc:'Componentes, estados e interfaces reutilizáveis.'},
{name:'Angular',label:'02 / ARQUITETURA',color:'#e77ca9',code:['@Component({','  selector: \'app-interface\',','  templateUrl: \'./view.html\'','})'],desc:'Estrutura, tipagem e aplicações corporativas.'},
{name:'CSS',label:'03 / INTERAÇÃO',color:'#dcc7fb',code:['.interface {','  display: grid;','  transition: 240ms ease;','}'],desc:'Layout, movimento e cuidado com os detalhes.'}
];
export function Orbit({index,select}) {
 const t=tech[index];
 return <div className="orbit-panel" style={{'--orbit-dark':t.color,'--orbit-light':['#006780','#9a315e','#6b47a2'][index]}}>
  <div className="orbit-top mono"><span>GG / INTERFACE LAB</span><span>FIG. 0{index+1}</span></div>
  <div className="orbital" aria-hidden="true">
   <svg viewBox="0 0 420 310" fill="none" className="orbit-svg">
    <defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="currentColor" opacity=".26"/></pattern></defs>
    <rect width="420" height="310" fill="url(#dots)"/>
    <g className="orbit-grid"><path d="M210 5v300M5 155h410" stroke="currentColor" strokeDasharray="3 5" opacity=".35"/><circle cx="210" cy="155" r="121" stroke="currentColor" opacity=".3"/><circle cx="210" cy="155" r="89" stroke="currentColor" opacity=".19"/><circle cx="210" cy="155" r="53" stroke="currentColor" opacity=".22"/></g>
    <g className="rotating" style={{transformOrigin:'210px 155px'}} stroke="var(--orbit)"><ellipse cx="210" cy="155" rx="150" ry="55" transform="rotate(-28 210 155)" opacity=".75"/><ellipse cx="210" cy="155" rx="150" ry="55" transform="rotate(28 210 155)" opacity=".75"/><ellipse cx="210" cy="155" rx="150" ry="55" transform="rotate(90 210 155)" opacity=".75"/><circle cx="338" cy="87" r="5" fill="var(--orbit)"/><circle cx="82" cy="88" r="4" fill="var(--orbit)"/><circle cx="210" cy="305" r="3" fill="var(--orbit)"/></g>
    <rect x="165" y="110" width="90" height="90" rx="16" fill="var(--panel)" stroke="var(--orbit)" transform="rotate(12 210 155)"/>
    <rect x="171" y="116" width="78" height="78" rx="12" fill="var(--panel)" stroke="var(--orbit)"/>
    <text x="210" y="165" textAnchor="middle" fill="var(--orbit)" fontFamily="monospace" fontSize={index===1?'31':'30'} fontWeight="bold">{['⚛','A','{}'][index]}</text>
    <path d="M20 38V18h20M380 18h20v20M20 272v20h20M380 292h20v-20" stroke="currentColor" opacity=".55"/>
   </svg>
   <div className="orbit-annotation mono"><span>UI / SYSTEM</span><span>48.0°</span></div>
  </div>
  <div className="orbit-code" aria-live="polite"><span className="mono orbit-title">{t.label}</span><pre>{t.code.map((x,i)=><span key={i}><i>{String(i+1).padStart(2,'0')}</i>{x}{'\n'}</span>)}</pre></div>
  <div className="orbit-tabs" role="group" aria-label="Selecionar tecnologia">{tech.map((x,i)=><button key={x.name} onClick={()=>select(i)} aria-pressed={index===i}>{x.name}<span>{index===i?'●':'○'}</span></button>)}</div>
 </div>;
}
