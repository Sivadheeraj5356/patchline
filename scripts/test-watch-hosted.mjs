import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { urlHash } from '../src/net.mjs';

const dir = mkdtempSync(join(tmpdir(), 'watch-test-'));
const url = 'https://raw.githubusercontent.com/Sivadheeraj5356/patchline/57c04bcf267dedc0aaf5eb7a9f61130314435a2b/fixtures/openapi/payments-v1.json';
const read = name => JSON.parse(readFileSync(join(dir, name), 'utf8'));
const run = () => {
  execFileSync(process.execPath, ['scripts/actions-watch.mjs', '--data', dir, '--force'], {stdio:'inherit'});
  return read('watches.json')[0].lastResult;
};
try {
  writeFileSync(join(dir,'watches.json'), JSON.stringify([{id:'fixture',name:'Payments',url}]));
  assert.equal(run(), 'baseline-saved');
  const file = 'snapshots/' + urlHash(url);
  const previous = read(file + '.txt');
  previous.paths['/retired'] = {get:{responses:{200:{description:'OK'}}}};
  writeFileSync(join(dir,file + '.txt'), JSON.stringify(previous));
  rmSync(join(dir,file + '.meta.json'), {force:true});
  assert.match(run(), /^changed:/);
  const [event] = read('events.json');
  assert.ok(event.summary.breaking > 0);
  assert.ok(readFileSync(join(dir,'dist/index.html'),'utf8').includes('/retired'));
  assert.ok(['not-modified','unchanged'].includes(run()));
  assert.deepEqual(read('events.json'), [event]);
} finally {
  rmSync(dir, {recursive:true, force:true});
}
