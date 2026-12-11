export const SITE='https://katro87.github.io';
/** Keep a meta description within what search results show (about 155 characters), cutting at a word. */
export function fitDescription(text:string,max=155){const t=text.replace(/\s+/g,' ').trim();if(t.length<=max)return t;const cut=t.slice(0,max-1);const sentence=cut.lastIndexOf('. ');if(sentence>90)return cut.slice(0,sentence+1);return cut.slice(0,cut.lastIndexOf(' ')).replace(/[,;:—-]+$/,'')+'…';}
/** Use the plain title when the site-name suffix would push it past about 60 characters. */
export function fitTitle(title:string){return title.length+' | Sufyan Rasheed'.length>62?{absolute:title}:title;}
export function JsonLd({data}:{data:object}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;}
