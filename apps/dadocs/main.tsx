import {openEditor} from '../start';
import {localHost} from '../host';
import {PageEditor} from '@da-editor/docs';
import {compileHtml, pageEngine} from '@da-editor/page-engine';
import '@da-editor/docs/styles.css';

openEditor(async () => {
  const {doc} = compileHtml(
    '<section data-page style="padding:72px"><h1 style="font-size:46px;color:#193d33">Garden notes</h1><p>Plants need water. The beds by the gate dry out first.</p><h2>Saturday</h2><p>Move the watering cans to the front gate.</p><h2>Sunday</h2><p>Check the soil under the mulch before the afternoon shift. Leave a note for the next volunteer.</p></section>',
    {documentId:'garden-doc', idPrefix:'garden', title:'Garden notes', mode:'report'}
  );
  const host = localHost(pageEngine, doc, localStorage);
  return <PageEditor host={host} doc={await host.load()} kindLabel="DaDocs" />;
});
