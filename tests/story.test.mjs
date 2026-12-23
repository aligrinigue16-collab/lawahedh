import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
globalThis.location={search:'?lang=ar'};
const {tr}=await import('../dist/language.js');
const source=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const story=source.split('id="histoire"')[1].split('</section>')[0];
test('The interview and the direct link both open the selected Instagram Reel',()=>{
  const reel='https://www.instagram.com/reel/Dfz2XF9gCfH/';
  assert.equal(story.match(/<iframe/g)?.length,1);
  assert.ok(story.includes('data-src="'+reel+'embed/"'));
  assert.ok(story.includes('href="'+reel+'"'));
  assert.doesNotMatch(story, /<iframe[^>]*\ssrc=/);
  assert.match(story, /aria-controls="film"/);
  assert.match(story, /<dialog id="film"/);
  assert.match(story, /بديت بالبقلاوة في داري/);
  assert.match(story, /<img[^>]*lawahedh.webp/);
  assert.doesNotMatch(story,/turnPages|chapters/);
});
test('The interview has a localized title, credit and viewing link',()=>{
  const title = story.match(/<iframe title="([^"]+)"/)[1];
  for (const text of [title,'Madame Lawahedh','Voir l’entretien','Entretien avec','Voir sur Instagram']){
    assert.ok(story.includes(text));
    assert.match(tr(text),/\p{Script=Arabic}/u);
  }
});
test('Instagram quotations retain their language and link to the displayed authors',()=>{
  const section=source.split('id="instagram"')[1].split('</section>')[0];
  const authors=[...section.matchAll(/<blockquote dir="rtl" lang="ar-TN">[^<]+<\/blockquote>\s*<figcaption><a dir="ltr" href="https:\/\/www.instagram.com\/(\w+)\/"[^>]*>@(\w+)<\/a>/g)];
  assert.equal(authors.length,3);
  for(const [,url,handle] of authors) assert.equal(url,handle);
});
