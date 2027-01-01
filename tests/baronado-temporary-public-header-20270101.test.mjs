import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SHOW_PUBLIC_MEONGGO} from '../lib/publicSiteFeatures.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('MeongGO stays privately accessible while public navigation remains hidden until re-release',()=>{
 assert.equal(SHOW_PUBLIC_MEONGGO,false);
 const header=read('components/SiteHeader.js');
 assert.match(header,/import \{SHOW_PUBLIC_MEONGGO\} from '\.\.\/lib\/publicSiteFeatures\.js'/);
 assert.match(header,/const inPublic=!inGo&&!inAdmin/);
 assert.match(header,/!inPublic\|\|SHOW_PUBLIC_MEONGGO\?\[\['\/go','멍멍GO!'\]\]/);
 assert.match(header,/\['\/','가족을 찾아요'\]/);
 assert.match(header,/\['\/residents','상주견 소개'\]/);
 assert.match(header,/inPublic\?' v3-header-public'/);
 // Game and administrator menus/entrypoints remain in the source.
 assert.match(header,/const adminMenus=/);
 assert.match(header,/inGo\?\[\['\/go','내 도감'\]/);
 assert.match(read('app/go/page.js'),/export default/);
 assert.match(read('app\/page.js'),/DogListPage/);
 assert.match(read('app/residents/page.js'),/DogListPage/);
});

test('one shared right-aligned public header for lists and all adoption/resident detail pages',()=>{
 const list=read('components/DogListPage.js');
 const detail=read('app/dogs/[id]/page.js');
 assert.match(list,/<SiteHeader\s*\/>/);
 assert.match(detail,/<SiteHeader\s*\/>/);
 const css=read('app/meonggo2-stage3-ui.css');
 assert.match(css,/\.v3-site\.v3-list-site \.v3-header-public \.v3-main-nav/);
 assert.match(css,/\.v3-site\.v3-detail-site \.v3-header-public \.v3-main-nav/);
 assert.match(css,/justify-content:flex-end/);
 assert.match(css,/margin-left:auto;margin-right:0/);
 assert.match(css,/\.v3-header-public \.v3-main-nav a:last-child/);
});

test('no adoption-detail MeongGO promotion while shared public switch is off',()=>{
 const detail=read('app/dogs/[id]/page.js');
 assert.match(detail,/SHOW_PUBLIC_MEONGGO&&<button type="button" className=\{activeSection==='records'/);
 assert.match(detail,/SHOW_PUBLIC_MEONGGO&&dog&&dog\.category!==CATEGORY_RESIDENT&&<div id="v3-dog-records"/);
 assert.match(detail,/\.\.\.\(SHOW_PUBLIC_MEONGGO\?\['records'\]:\[\]\)/);
 // Releasing the feature again requires only changing the one switch.
 const config=read('lib/publicSiteFeatures.js');
 assert.match(config,/export const SHOW_PUBLIC_MEONGGO=false/);
 assert.match(config,/To re-publish/);
});
