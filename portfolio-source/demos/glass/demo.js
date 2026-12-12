'use strict';
function svg(tag, attrs) { const el = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value); return el; }
const agents = [
  {name:'Worker',provider:'Codex',role:'Implements the requested change and revises it after command feedback.'},
  {name:'Advisor',provider:'Ollama',role:'Provides bounded, read-only analysis of the supplied project context.'},
  {name:'Reviewer',provider:'Claude Agent SDK',role:'Reviews the candidate and its check evidence. Acceptance is advisory.'}
];
const $ = id => document.getElementById(id);
let step=0, selected=0, timer=null;
function task() { return $('scenario').value === 'csv' ? 'CSV export' : 'sensor-log parsing'; }
function frames() { return [
  {who:0,text:`Worker receives the ${task()} task and prepares the supplied context.`,state:'Working',result:'Task assigned. No check evidence yet.'},
  {who:1,text:'Worker asks Advisor to inspect edge cases. Advisor returns a read-only analysis of empty and incomplete readings.',state:'Peer response',result:'Analysis returned. Implementation still needs command checks.'},
  {who:0,text:'Worker creates a candidate. The scripted check reports a failure on an empty input fixture.',state:'Check failed',result:'Illustrative check: FAIL · empty input. Review cannot override a failed required check.'},
  {who:0,text:'Worker revises the empty-input handling. The scripted fixture checks now pass.',state:'Checks passed',result:'Illustrative checks: PASS · normal readings, empty input, incomplete readings. These are scripted results, not executed tests.'},
  {who:2,text:'Reviewer inspects the revised candidate and check evidence, then accepts the sample change.',state:'Review accepted',result:'Walkthrough complete. Reviewer acceptance and command evidence are separate records; neither establishes correctness beyond its scope.'}
]; }
function render() {
  const frame = frames()[step-1];
  for (const [container,map] of [[$('agents'),false],[$('map'),true]]) {
    container.replaceChildren();
    agents.forEach((agent,i) => {
      const button=document.createElement('button'); button.type='button'; button.className=map?'node':'agent-select';
      button.setAttribute('aria-pressed',String(selected===i)); button.setAttribute('aria-label',`Inspect ${agent.name}`);
      if(map && frame?.who===i) button.classList.add('active');
      button.append(agentPortrait(agent.name,step===5?'completed':frame?.who===i?'running':'queued'));
      const label=document.createElement('span');label.textContent=agent.name;button.append(label);
      if(!map){const provider=document.createElement('small');provider.textContent=agent.provider;label.append(provider);}
      button.onclick=()=>{selected=i;render();};container.append(button);
    });
  }
  $('provider').textContent=agents[selected].provider;$('agent-name').textContent=agents[selected].name;$('role').textContent=agents[selected].role;
  $('agent-state').textContent=step===0?'Waiting for the walkthrough':frame.who===selected?frame.state:'Available for a handoff';
  $('progress').textContent=`Step ${step} of 5`;$('run-state').textContent=frame?.state || 'Ready to explore';
  $('exchange').textContent=frame?.text || 'Choose Play walkthrough or advance one step at a time.';
  $('result').textContent=frame?.result || 'The walkthrough will show a handoff, a check failure, a revision, and review.';
  $('events').replaceChildren();frames().slice(0,step).forEach(frame=>{const li=document.createElement('li');li.textContent=frame.text;$('events').append(li);});
  $('next').disabled=step===5;$('play').disabled=step===5;$('scenario').disabled=step>0;
  $('play').textContent=timer?'Pause walkthrough':'Play walkthrough';
}
function pause(){clearInterval(timer);timer=null;}
function advance(){if(step<5){step++;selected=frames()[step-1].who;}if(step===5)pause();render();}
$('next').onclick=()=>{pause();advance();};
$('play').onclick=()=>{if(timer){pause();render();return;}timer=setInterval(advance,2600);advance();};
$('reset').onclick=()=>{pause();step=0;selected=0;render();};
$('scenario').onchange=render;
render();
