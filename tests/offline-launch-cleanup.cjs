// Exercise the real harness with synthetic Playwright failures; no browser required.
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const harness=path.join(__dirname,'offline-education.cjs');
function run(mode,expected,environment={}){
 const stub=`
 const Module=require('node:module');
 const original=Module._load;
 Module._load=function(name,...args){
  if(name==='playwright')return {chromium:{launch:async options=>{
   if(options.chromiumSandbox!==true)throw new Error('missing sandbox');
   if(process.env.APP_MEDICA_BROWSER_CHANNEL&&options.channel!==process.env.APP_MEDICA_BROWSER_CHANNEL)throw new Error('missing browser channel');
   if(process.env.CHROME_HEADLESS_SHELL&&options.executablePath!==process.env.CHROME_HEADLESS_SHELL)throw new Error('missing executable path');
   if(process.env.FIXTURE_MODE==='launch')throw new Error('synthetic launch rejection');
   return {newContext:async()=>{throw new Error('synthetic context rejection');},close:async()=>{console.error('synthetic browser close called');throw new Error('synthetic close rejection');}};
  }}};
  return original.call(this,name,...args);
 };
 require(${JSON.stringify(harness)});
 `;
 const env={...process.env,FIXTURE_MODE:mode};
 delete env.APP_MEDICA_OLD;delete env.CHROME_HEADLESS_SHELL;delete env.APP_MEDICA_BROWSER_CHANNEL;
 Object.assign(env,environment);
 const result=spawnSync(process.execPath,['-e',stub],{env,encoding:'utf8',timeout:5000});
 assert.equal(result.error,undefined,'must exit promptly: '+result.error);
 assert.equal(result.signal,null);
 assert.equal(result.status,1);
 assert.match(result.stderr,expected);
 return result.stderr;
}
run('launch',/synthetic launch rejection/);
run('launch',/synthetic launch rejection/,{APP_MEDICA_BROWSER_CHANNEL:'chrome'});
run('launch',/synthetic launch rejection/,{APP_MEDICA_BROWSER_CHANNEL:'msedge'});
run('launch',/synthetic launch rejection/,{CHROME_HEADLESS_SHELL:'/synthetic/browser'});
assert.match(run('close',/synthetic close rejection/),/synthetic browser close called/);
run('launch',/must be chrome or msedge/,{APP_MEDICA_BROWSER_CHANNEL:'invalid'});
run('launch',/not both/,{APP_MEDICA_BROWSER_CHANNEL:'chrome',CHROME_HEADLESS_SHELL:'/synthetic/browser'});
console.log('PASS: rejected launch and close release the HTTP listener; channels and executable options checked; sandbox enabled.');
