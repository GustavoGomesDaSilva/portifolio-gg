import React from 'react';

const colors = ['#61DAFB', '#88d8c0', '#b9a3ff'];
const metrics = [
 { value: '12', label: 'Componentes', progress: 76 },
 { value: '08', label: 'Projetos', progress: 48 },
 { value: '04', label: 'Experimentos', progress: 62 }
];

export function Lab({variant, setVariant, layout, setLayout, goal, setGoal}) {
 const accent = colors[variant];
 const reached = metrics.filter(item => item.progress >= goal).length;
 return <div className="lab-layout">
  <div className="lab-controls">
   <span className="mono dim">LIVE COMPONENT / 01</span>
   <h3>Laboratório de<br/>interfaces<span className="accent">.</span></h3>
   <p>Este dashboard demonstrativo é um playground em React. Explore como componentes reutilizáveis respondem ao estado da aplicação: mude a cor, alterne o layout e ajuste a meta para recalcular os indicadores em tempo real.</p>
   <div className="control-group"><label id="color-label">Cor de destaque</label><div className="swatches" role="group" aria-labelledby="color-label">{colors.map((c,i)=><button type="button" key={c} aria-label={['Azul React','Verde','Lilás'][i]} title={['Azul React','Verde','Lilás'][i]} aria-pressed={variant===i} style={{background:c}} onClick={()=>setVariant(i)}>{variant===i?'✓':''}</button>)}</div></div>
   <div className="control-group"><label id="layout-label">Visualização</label><div className="switcher" role="group" aria-labelledby="layout-label"><button type="button" aria-pressed={layout==='grid'} onClick={()=>setLayout('grid')}>Grid</button><button type="button" aria-pressed={layout==='list'} onClick={()=>setLayout('list')}>Lista</button></div></div>
   <div className="control-group goal-control"><label htmlFor="goal-range">Meta de conclusão</label><div className="goal-input"><input id="goal-range" type="range" min="0" max="100" step="1" value={goal} onChange={e=>setGoal(Number(e.target.value))} aria-valuetext={goal+'%'}/><output htmlFor="goal-range" className="mono">{goal}%</output></div></div>
   <p className="lab-hint">A linha vertical nas barras indica a meta. Experimente movê-la para ver quais indicadores atingem o objetivo.</p>
  </div>
  <div className="lab-demo" style={{'--demo-accent':accent}}>
   <div className="demo-top mono"><span><i/> DEV / DASHBOARD</span><span>DEMO</span></div>
   <div className="demo-title"><div><span>Visão geral</span><h4>Workspace</h4></div><span className="demo-badge" role="status">{reached}/3 na meta</span></div>
   <div className={'demo-items '+layout}>{metrics.map(({value,label,progress})=><div key={label} className="demo-item"><span>{label}</span><strong>{value}</strong><div className="demo-meter"><div className="demo-progress" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><i style={{width:progress+'%'}}/></div><span className="goal-marker" style={{left:goal+'%'}} aria-hidden="true"/></div><div className="metric-status"><span>{progress}%</span><span className={progress>=goal?'met':'pending'}>{progress>=goal?'✓ Na meta':'Abaixo da meta'}</span></div></div>)}</div>
   <div className="demo-bottom mono"><span>layout: {layout} · meta: {goal}%</span><span>accent: {accent}</span></div><p className="demo-caption">Dados ilustrativos. Não representam métricas profissionais.</p>
  </div>
 </div>;
}
