// Standalone: node qa/third-arrange.cjs. Also runs under qa/run.cjs.
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
const standalone=!fs.existsSync('game.txt');
if(standalone){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
  const fixture=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
  const {play,layout}=Function('require',fixture+'\nreturn {play,layout}')(require);
  for(const endless of [true,false])for(const pointer of [true,false]){
    const s=play({width:1440,height:900}),{g,advance,use,controls}=s;
    const has=label=>controls().some(([,e])=>e.button.textContent===label);
    delete g.showTacticalBreak;
    g.endless=endless;g.wave=endless?4:1;g.runGold=900;g.supplies=0;
    g.spawnList=[];g.enemies=[];g.battleFlights.clear();g.barrage=null;
    advance(1);
    assert(!g.waveActive&&!g.allies.length&&!has('Arrange archers'));
    if(endless){
      assert.equal(g.tacticalBreak.next.x,540);assert.equal(g.tacticalBreak.clock.text,'Next wave in 7s');
      use('endless:bounty',pointer);assert.equal(g.bountyWave,5);
    }
    const before=g.nextWaveIn,bar=g.tacticalBreak;
    use('battle:market',pointer);use('market:archer',pointer);
    assert.equal(g.nextWaveIn,before);assert(g.allies.length===1&&g.allies[0].joining);
    advance(60);assert(!has('Arrange archers'));assert.equal(g.nextWaveIn,before);
    g.closeMarket();advance(7);
    assert(!has('Arrange archers')&&g.allies[0].joining);
    advance(10);
    assert(!g.allies[0].joining&&has('Arrange archers')&&has('Next wave'));
    assert(g.nextWaveIn<before-.35&&g.nextWaveIn>before-.5);
    const left=g.nextWaveIn;
    assert.equal(g.tacticalBreak.next.x,825);layout(s);
    if(endless){
      assert.equal(bar,g.tacticalBreak);assert.equal(g.bountyWave,5);
      assert(has('Bounty on · +30% boss HP / +50% boss gold'));
    }
    use('Arrange archers',pointer);
    assert(g.modal==='deployment'&&g.paused);layout(s);
    assert(!has('Next wave'));use('1',pointer);use('3',pointer);
    assert.equal(g.allies[0].x,450);assert.equal(g.nextWaveIn,left);
    if(!pointer){g.keyboardControls.sync(true);assert(s.d.activeElement.isConnected&&!s.d.activeElement.disabled&&!s.d.activeElement.hidden);}
    g.dismissDeployment();assert(!g.modal&&!g.paused);assert.equal(g.nextWaveIn,left);
    if(endless){
      const a=g.allies[0];a.returning=true;advance(1);
      assert.equal(bar,g.tacticalBreak);assert(!has('Arrange archers'));assert.equal(bar.next.x,540);
      a.returning=false;advance(1);assert.equal(bar.next.x,825);assert(has('Arrange archers'));
      use('Next wave',pointer);assert.equal(g.wave,5);
    }else advance(25);
    assert(g.waveActive&&!g.tacticalBreak&&!has('Arrange archers')&&!has('Next wave'));
  }
  console.log('A04 · Hiring on an Endless bounty or short campaign break shows Arrange archers on join. Pointer, keyboard, countdown, post, bounty and cleanup verified.');
}finally{if(standalone)fs.unlinkSync('game.txt');}
