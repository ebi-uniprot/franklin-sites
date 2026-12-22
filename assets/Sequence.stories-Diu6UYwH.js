import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{F as n,n as r}from"./iframe-BRzLVPUp.js";import{n as i,t as a}from"./runtime-BXROH_FC.js";import{t as o}from"./classnames-CNnCuON2.js";import{n as s,t as ee}from"./spinner-DXgL_8JE.js";import{n as c,t as l}from"./button-4p9r7i6W.js";import{i as u,n as d}from"./timing-functions.es-B0FvlLcE.js";import{i as f,n as p}from"./dropdown-button-Bay-Shfh.js";import{n as m,t as te}from"./info-list-DvwwNnmn.js";import{n as h,t as ne}from"./download-C004cA8x.js";var g,_,v;function y(){return(y=t((()=>{g=n(),d(),c(),_=r(),v=(0,g.memo)(({textToCopy:e,beforeCopy:t=`Copy`,afterCopy:n=`Copied`,onCopy:r,...i})=>{let[a,o]=(0,g.useState)(!1),s=(0,g.useRef)(null);(0,g.useEffect)(()=>(o(!1),()=>{s.current=null}),[e]);let ee=(0,g.useCallback)(()=>{let t=navigator.clipboard.writeText(e).then(()=>s.current===t?(o(!0),r==null||r(e),u(1e4)):null).then(()=>{s.current===t&&o(!1)});s.current=t},[r,e]);return!(`clipboard`in navigator)||!(`writeText`in navigator.clipboard)?null:(0,_.jsx)(l,{...i,onClick:ee,children:a?n:t})})})))()}var b,x,S,C,w;function T(){return(T=t((()=>{c(),f(),b=r(),x=`//web.expasy.org/cgi-bin`,S=[{name:`ProtParam`,url:`/protparam/protparam?`},{name:`ProtScale`,url:`/protscale/protscale.pl?`},{name:`Compute pI/Mw`,url:`/compute_pi/pi_tool?`},{name:`PeptideMass`,url:`/peptide_mass/peptide-mass.pl?`},{name:`PeptideCutter`,url:`/peptide_cutter/peptidecutter.pl?`}],C=e=>(0,b.jsx)(l,{variant:`tertiary`,onClick:e,children:`Tools`}),w=({accession:e,onBlastClick:t,tools:n})=>{let r=n||S.map(e=>e.name);return(0,b.jsx)(p,{visibleElement:C,children:(0,b.jsxs)(`ul`,{children:[t&&(0,b.jsx)(`li`,{children:(0,b.jsx)(l,{variant:`tertiary`,onClick:t,children:`BLAST`})}),S.map(t=>r.includes(t.name)?(0,b.jsx)(`li`,{children:(0,b.jsx)(`a`,{href:`${x}${t.url}${e}`,target:`_blank`,rel:`noopener noreferrer`,children:t.name})},t.name):null)]})})}})))()}var re;function E(){return(E=t((()=>{re=[{name:`Polar`,aminoAcids:[`R`,`N`,`D`,`Q`,`E`,`G`,`H`,`K`,`S`,`T`,`Y`,`B`,`Z`,`U`,`O`],colour:`red`},{name:`Hydrophobic`,aminoAcids:[`A`,`C`,`G`,`I`,`L`,`M`,`F`,`P`,`W`,`T`,`V`,`J`,`U`],colour:`blue`}]})))()}var D,O,k,A,j,M,ie,N;function ae(){return(ae=t((()=>{D=n(),O=e(o(),1),c(),f(),y(),m(),T(),h(),s(),E(),k=r(),A=re.map(e=>({...e,aminoAcids:new Set(e.aminoAcids)})),j=/(.{1,10})/g,M=(0,D.memo)(({sequence:e,computeHighlights:t})=>{let n=(0,D.useRef)(null),r=(0,D.useMemo)(()=>e.match(j)||[],[e]);return(0,D.useEffect)(()=>{if(t)for(let[t,i]of r.entries()){var e;let r=[],a=0,o=-3;for(let{name:e,aminoAcids:t}of A){for(let n of i)t.has(n)&&r.push(`${a}ch ${o}px 0 1px var(--color-${e}, transparent)`),a+=10;o+=2,a=0}let s=(e=n.current)==null?void 0:e.children[t];s&&(s==null||s.style.setProperty(`--box-shadow`,r.join(`, `)))}},[r,t]),(0,k.jsx)(`div`,{className:`sequence notranslate`,ref:n,translate:`no`,children:r.map((e,t)=>(0,k.jsx)(`span`,{className:(0,O.default)(`sequence__chunk`,{"sequence__chunk--display-last":t+1===r.length&&e.length===10}),children:e},t))})}),ie=e=>(0,k.jsx)(l,{variant:`tertiary`,onClick:e,children:`Highlight`}),N=({sequence:e,accession:t,onShowSequence:n,onCopy:r,isCollapsible:i=!1,isLoading:a=!1,infoData:o,onBlastClick:s,addToBasketButton:c,downloadUrl:u,showActionBar:d=!0,sequenceTools:f})=>{let[m,h]=(0,D.useState)([]),[g,_]=(0,D.useState)(!1),[y,b]=(0,D.useState)(i||n&&!e),x=(0,D.useCallback)(()=>{b(!1),!e&&n&&n()},[n,e]),S=(0,D.useMemo)(()=>Object.fromEntries(m.map(e=>[`--color-${e.name}`,e.colour])),[m]),C=(0,D.useCallback)(e=>{_(!0),h(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),Array.from(n)})},[]);return y||!e?(0,k.jsx)(`div`,{children:(0,k.jsxs)(l,{variant:`secondary`,onClick:x,children:[`Show sequence `,a&&(0,k.jsx)(ee,{})]})}):(0,k.jsxs)(`div`,{children:[i&&(0,k.jsx)(l,{variant:`secondary`,onClick:()=>b(!0),children:`Hide sequence`}),(0,k.jsxs)(`section`,{className:`sequence-container`,style:S,children:[d&&t&&(0,k.jsxs)(`div`,{className:`action-bar button-group`,children:[(0,k.jsx)(w,{accession:t,onBlastClick:s,tools:f},`tools`),u&&(0,k.jsxs)(`a`,{className:`button tertiary`,href:u,download:!0,children:[(0,k.jsx)(ne,{}),`Download`]},`link`),c,(0,k.jsx)(p,{visibleElement:ie,children:A.map(e=>{let n=`${t}-${e.name}`;return(0,k.jsxs)(`label`,{htmlFor:n,children:[(0,k.jsx)(`input`,{type:`checkbox`,id:n,onChange:()=>C(e),checked:m.includes(e),style:{accentColor:e.colour}}),e.name]},e.name)})},`highlight`),(0,k.jsx)(v,{textToCopy:e,beforeCopy:`Copy sequence`,afterCopy:`Copied`,className:`tertiary`,onCopy:r},`copy`)]}),(0,k.jsx)(te,{infoData:o,isCompact:!0,columns:!0}),(0,k.jsx)(M,{sequence:e,computeHighlights:g})]})]})}})))()}var P;function oe(){return(oe=t((()=>{P=`MFNFPHPAIDLASRMKSSPLMAGGSSSASSEDLFSPPMMEDLDTPMTEYPMGSPPRMPYRGEDIEIAFLRSEASIKKSSLFNDKFAATLDDLSARPIDSASLIGKLQSMTRSVREILDSGGEDIEIAFLRSEASIKKSSLFNDKFAATLDDLSARPIDSASLIGKLQSMTRSVREILDSGDQLVHEDGPQEILKQFVRVVNKHLCQDEDIHTVLAPLALEPEEKFHIIQTYYQAISMTQFDQLVHEDGPQEILKQFVRVVNKHLCQDEDIHTVLAPLALEPEEKFHIIQTYYQAISMTQFVSPKWTSSLLSDALCRRANIVTVFNGQGVEGYFSELQHLYDTYGGLLAEPLYALSKQLKGVSPKWTSSLLSDALCRRANIVTVFNGQGVEGYFSELQHLYDTYGGLLAEPLYALSKQLKGLASDVRAQDMYPHGLDVIGWLENPEARPSTDYLLSAPVSQPLIGLVQLLNYAITCKILNKLASDVRAQDMYPHGLDVIGWLENPEARPSTDYLLSAPVSQPLIGLVQLLNYAITCKILNKSPGEFARHLSGSAGHSQGIVVAAMLATVVSWPTFFDAASTALQVLFWIGCRSQQCYPSHSSPGEFARHLSGSAGHSQGIVVAAMLATVVSWPTFFDAASTALQVLFWIGCRSQQCYPSHSIPPSLVDQSERLSPMLSVKGASRESLLKYLDEHNRHLPPAQQGSLALINGRQQFVVAGNPIPPSLVDQSERLSPMLSVKGASRESLLKYLDEHNRHLPPAQQGSLALINGRQQFVVAGNPLSLYAFANKLRAASNNSSTTNTARVPFSQRPLLITARFLPISVPFHTSLLEDAEAQILEDED`})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,se,Q,$,ce;function le(){return(le=t((()=>{a(),F=n(),d(),ae(),T(),c(),oe(),I=r(),i(),{fn:q}=__STORYBOOK_MODULE_TEST__,J={component:N,title:`Biocomponents/Sequence`,args:{onBlastClick:q(),onCopy:q()}},Y={render:({onBlastClick:e,onCopy:t})=>(0,I.jsx)(N,{sequence:P,accession:`P05067`,downloadUrl:`https://wwwdev.ebi.ac.uk/uniprot/api/uniprotkb/accession/P05067.fasta`,onBlastClick:e,onCopy:t,addToBasketButton:(0,I.jsx)(l,{variant:`tertiary`,onClick:q(),children:`Add To Basket`})})},X={render:()=>(0,I.jsx)(N,{sequence:P,showActionBar:!1})},Z={render:()=>(0,I.jsx)(N,{sequence:P,infoData:[{title:`Item 1`,content:(0,I.jsx)(`div`,{children:`Some content`})},{title:`Another item`,content:(0,I.jsx)(`div`,{children:`Some more content`})}],isCollapsible:!0})},se=()=>{let[e,t]=(0,F.useState)(``),[n,r]=(0,F.useState)(!1);return(0,I.jsx)(N,{sequence:e,isLoading:n,onShowSequence:async()=>{r(!0),await u(2e3),t(P),r(!1)}})},Q={render:se},$={render:({onBlastClick:e})=>(0,I.jsx)(w,{accession:`P05067`,onBlastClick:e})},ce=[`Sequence`,`SequenceWithoutActionBar`,`SequenceCollapsableWithInfoData`,`SequenceAsyncLoad`,`SequenceTools`],Y.parameters={...Y.parameters,docs:{...(L=Y.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: ({ onBlastClick, onCopy }) => (
    <SequenceComponent
      sequence={sequenceData}
      accession="P05067"
      downloadUrl="https://wwwdev.ebi.ac.uk/uniprot/api/uniprotkb/accession/P05067.fasta"
      onBlastClick={onBlastClick}
      onCopy={onCopy}
      addToBasketButton={
        <Button variant="tertiary" onClick={fn()}>
          Add To Basket
        </Button>
      }
    />
  ),
}`,...(R=Y.parameters)==null||(R=R.docs)==null?void 0:R.source}}},X.parameters={...X.parameters,docs:{...(z=X.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => (
    <SequenceComponent sequence={sequenceData} showActionBar={false} />
  ),
}`,...(B=X.parameters)==null||(B=B.docs)==null?void 0:B.source}}},Z.parameters={...Z.parameters,docs:{...(V=Z.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const data = [
      {
        title: 'Item 1',
        content: <div>Some content</div>,
      },
      {
        title: 'Another item',
        content: <div>Some more content</div>,
      },
    ];
    return (
      <SequenceComponent
        sequence={sequenceData}
        infoData={data}
        isCollapsible
      />
    );
  },
}`,...(H=Z.parameters)==null||(H=H.docs)==null?void 0:H.source}}},Q.parameters={...Q.parameters,docs:{...(U=Q.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: SequenceAsyncLoadRender,
}`,...(W=Q.parameters)==null||(W=W.docs)==null?void 0:W.source}}},$.parameters={...$.parameters,docs:{...(G=$.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: ({ onBlastClick }) => (
    <SequenceToolsComponent accession="P05067" onBlastClick={onBlastClick} />
  ),
}`,...(K=$.parameters)==null||(K=K.docs)==null?void 0:K.source}}}})))()}le();export{Y as Sequence,Q as SequenceAsyncLoad,Z as SequenceCollapsableWithInfoData,$ as SequenceTools,X as SequenceWithoutActionBar,ce as __namedExportsOrder,J as default};