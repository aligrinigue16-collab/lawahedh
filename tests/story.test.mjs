import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
globalThis.location={search:'?lang=ar'};
const {tr}=await import('../dist/language.js');
const source=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const story=source.split('id="histoire"')[1].split('</section>')[0];
test('Each story chapter has one accessible photo, button and localized narrative',()=>{
  const images=[...story.matchAll(/<img[^>]+src="(.+?)" alt="(.+?)"/g)];
  const chapters=[...story.matchAll(/<article[^>]*>\s*<h2>(.*?) <em>(.*?)<\/em><\/h2>\s*<p>(.*?)<\/p>/g)];
  assert.equal(chapters.length,3);
  assert.equal(images.length,chapters.length);
  assert.equal(story.match(/aria-pressed=/g).length,chapters.length);
  for(const [,src,alt] of images){
    const data=readFileSync(new URL('../dist/'+src,import.meta.url));
    assert.equal(data.toString('ascii',8,12),'WEBP');
    assert.notEqual(tr(alt),alt);
  }
  for(const chapter of chapters) for(const text of chapter.slice(1)) assert.notEqual(tr(text),text);
});
test('Instagram quotations retain their language and link to the displayed authors',()=>{
  const section=source.split('id="instagram"')[1].split('</section>')[0];
  const authors=[...section.matchAll(/<blockquote dir="rtl" lang="ar-TN">[^<]+<\/blockquote>\s*<figcaption><a dir="ltr" href="https:\/\/www.instagram.com\/(\w+)\/"[^>]*>@(\w+)<\/a>/g)];
  assert.equal(authors.length,3);
  for(const [,url,handle] of authors) assert.equal(url,handle);
});
