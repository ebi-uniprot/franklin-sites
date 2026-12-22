import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,n}from"./iframe-BRzLVPUp.js";import{n as r,t as i}from"./message-BzNlZ8Zw.js";function a(e){if(!e)return;let[,t=``]=e.match(o)||[],[n]=t.split(` `).filter(Boolean);return n}var o;function s(){return(s=e((()=>{o=/^\s*[>;](.*)$/m})))()}function c(e){return e.split(/^[>;].*\n?$/gm).map(e=>e.replace(/\s/g,``)).filter(Boolean)}function l(e,t){if(_.test(e)&&!g.test(e))return`na`;if(g.test(e)&&!_.test(e))return`aa`;let n={};for(let t=0;t<e.length;t+=1){let r=e.charAt(t);n[r]?n[r]+=1:n[r]=1}let r=100/e.length;return Object.keys(n).reduce((e,t)=>(f.includes(t)&&(e.aa+=n[t]*r),m.includes(t)&&(e.na+=n[t]*r),e),{aa:0,na:0}).na>t?`na`:`aa`}function u(e){return l(e.replace(/[^A-Z]|[NX]/gi,``).toUpperCase(),90)}function d(e,t,n){if(!e)return v.missingSequence;let r;if(b(e)){let t=c(e);t.length>0&&([r]=t)}else r=e.replace(/\s/g,``);if(!r)return v.missingSequence;if(t&&r.length<t)return v.shortSequence;if(!(n?te:ee).test(r))return v.invalidSequence;let i=u(r);return i?{...y,likelyType:i,sequence:e}:v.invalidSequence}var f,p,m,h,g,_,v,y,ee,te,b;function x(){return(x=e((()=>{f=`ARNDCEQGHILKMFPSTWYV`,p=`XBZJ`,m=`ACGTU`,h=`WSMKRYBDHVNZ`,g=/[EQILFPXJ]/gi,_=/U/gi,[f,p,`*`,`.-`].join(``),[m,h].join(``),v=Object.freeze({missingSequence:Object.freeze({valid:!1,message:`The sequence is missing`}),invalidSequence:Object.freeze({valid:!1,message:`The sequence is invalid`}),shortSequence:Object.freeze({valid:!1,message:`The sequence is too short`})}),y=Object.freeze({valid:!0}),ee=/^[A-NP-Z*.-]+$/i,te=RegExp(`^[${f}*.-]+$`,`i`),b=e=>/.*[>;]+/gm.test(e)})))()}var S,C,w,ne;function re(){return(re=e((()=>{s(),x(),S=/\s+/g,C=()=>({raw:``,name:``,header:``,sequence:``}),w=(e,t,n)=>({...d(e.sequence,t,n),...e}),ne=(e,t,n)=>{let r=[],i=C();for(let s of e.split(`
`)){if(o.test(s)){if(i.sequence&&(r.push(w(i,t,n)),i=C()),i.header)i.header+=`
`;else{let e=a(s);e&&(i.name=e)}i.header+=s}else i.sequence+=s.replace(S,``);i.raw&&(i.raw+=`
`),i.raw+=s}return i.raw&&r.push(w(i,t,n)),r}})))()}var T,E,D;function O(){return(O=e((()=>{T=t(),re(),r(),E=n(),D=({value:e,onChange:t,placeholder:n,defaultValue:r,minimumLength:a,minimumSequences:o,maximumSequences:s,noDuplicateID:c})=>{let[l,u]=(0,T.useState)([]),d=(0,T.useCallback)(e=>{let n=ne(e,a);u(n),t==null||t(n)},[t,a]);(0,T.useEffect)(()=>{e||e===``?d(e):(r||r===``)&&d(r)},[e,r,d]);let f=[],p=[];if(l.length>1||l.length===1&&l[0].sequence.length>10){let e=new Map,t=new Map,n=new Map;for(let[r,i]of l.entries()){var m,h;let{valid:a,message:o,name:s}=i;if(!a&&o){var g;let t=(g=e.get(o))==null?[]:g;t.push({sequenceIndex:r+1,sequenceObject:i}),e.set(o,t)}let c=(m=t.get(s))==null?[]:m;c.push({sequenceIndex:r+1,sequenceObject:i}),t.set(s,c);let l=i.sequence.toLowerCase(),u=(h=n.get(l))==null?[]:h;u.push({sequenceIndex:r+1,sequenceObject:i}),n.set(l,u)}for(let[t,n]of e.entries())f.push((0,E.jsxs)(i,{level:`failure`,"data-testid":`sequence-submission-error`,children:[`Error: `,t,`. Sequence`,n.length===1?` `:`s `,n.map(({sequenceIndex:e,sequenceObject:{name:t}},n)=>(0,E.jsxs)(T.Fragment,{children:[n?`, `:``,e,` `,t?(0,E.jsxs)(E.Fragment,{children:[`(`,(0,E.jsx)(`code`,{children:t}),`)`]}):``]},e))]},n.map(({sequenceIndex:e})=>e).join(`-`)));if(c)for(let[e,n]of t.entries())n.length>1&&p.push((0,E.jsxs)(i,{level:`failure`,children:[`Sequences`,` `,n.map(({sequenceIndex:e},t)=>{let r=``;return t&&(r=n.length===2?` and `:t+1===n.length?`, and `:`, `),(0,E.jsxs)(T.Fragment,{children:[r,e]},e)}),` `,`have the same identifier (`,(0,E.jsx)(`code`,{children:e}),`), this is invalid.`]},n.map(({sequenceIndex:e})=>e).join(`-id-`)));for(let e of n.values())e.length>1&&p.push((0,E.jsxs)(i,{level:`info`,children:[`Sequences`,` `,e.map(({sequenceIndex:t,sequenceObject:{name:n}},r)=>{let i=``;return r&&(i=e.length===2?` and `:r+1===e.length?`, and `:`, `),(0,E.jsxs)(T.Fragment,{children:[i,t,` `,n?(0,E.jsxs)(E.Fragment,{children:[`(`,(0,E.jsx)(`code`,{children:n}),`)`]}):``]},t)}),` `,`are identical, this might be unintended.`]},e.map(({sequenceIndex:e})=>e).join(`-seq-`)))}let _=s&&l.length>s&&(0,E.jsxs)(i,{level:`failure`,children:[`Your input contains `,l.length,` sequences which exceeds the submission limit of `,s,`.`]})||o&&l.length&&l.length<o&&(0,E.jsxs)(i,{level:`failure`,children:[`Your input contains `,l.length,` sequence`,l.length===1?``:`s`,`. At least `,o,` `,`sequences are required.`]})||l[0]&&l[0].sequence.length>10&&(0,E.jsxs)(i,{level:`info`,children:[`Your input contains `,l.length,` sequence`,l.length===1?``:`s`,`.`]});return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`textarea`,{className:`sequence-submission-input`,value:e,onChange:e=>d(e.target.value),placeholder:n,"data-testid":`sequence-submission-input`,defaultValue:r,spellCheck:`false`}),_,f,p]})}})))()}var k,A,j,M,ie,N,ae,P,oe,F,I,L,R,z,B,V,H,U,W,G,K,se,q,ce,J,le,Y,X,Z,ue,Q,de,$,fe;function pe(){return(pe=e((()=>{k=t(),O(),A=n(),W={title:`Forms/Sequence Submission`,component:D},G={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`})},K={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:`ACTGUACTGUACTGU+`})},se=`> sequence_1
ACTGUACTGUACTGU
> sequence_2
ACTGAUTTGUATTGUUUGU
`,q={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:se})},ce=`> sequence_1
ACTGUACTGUACTGU
> sequence_2
ACTGAUTTGUATTGUUUGU
> sequence_3
ACTGUACTGUACTGU
`,J={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:ce})},le=`> sequence_1
ACTGUACTGUACTGU`,Y={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:le,minimumSequences:2})},X=`> sequence_1
ACTGUACTGUACTGU
> sequence_2
ACTGAUTTGUATTGUUUGU
> sequence_3
ACTGCTGUAGU
> sequence_4
GUACTGU
`,Z={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:X,maximumSequences:3})},ue=`> sequence 1
ACTGUACTGUACTGU
> sequence 2
ACTGAUTTGUATTGUUUGU
> sequence 3
ACTGCTGUAGU
> sequence_4
GUACTGU
`,Q={render:()=>(0,A.jsx)(D,{placeholder:`Enter a sequence...`,defaultValue:ue,noDuplicateID:!0})},de=()=>{let[e,t]=(0,k.useState)(`ACTG`),[n,r]=(0,k.useState)();return(0,A.jsxs)(`form`,{children:[(0,A.jsx)(D,{placeholder:`Enter a sequence...`,value:e,onChange:e=>{var n,i;t((n=e[0])==null?void 0:n.sequence),r((i=e[0])==null?void 0:i.likelyType)}}),(0,A.jsxs)(`p`,{children:[`Sequence:`,(0,A.jsx)(`output`,{children:e})]}),(0,A.jsxs)(`p`,{children:[`Likely type:`,(0,A.jsx)(`output`,{children:n})]}),(0,A.jsx)(`input`,{type:`reset`,onClick:e=>{e.preventDefault(),t(``)}}),(0,A.jsx)(`input`,{type:`button`,value:`async load sequence`,onClick:()=>t(`ACTGUACTGUACTGU`)})]})},$={render:de},fe=[`SequenceSubmission`,`WithInvalidSequenceError`,`WithMultipleSequences`,`WithMultipleSequencesWarning`,`WithTooFewSequencesError`,`WithTooManySequencesError`,`WithDuplicateIdentifiersError`,`DynamicallyChangeValue`],G.parameters={...G.parameters,docs:{...(j=G.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent placeholder="Enter a sequence..." />
  ),
}`,...(M=G.parameters)==null||(M=M.docs)==null?void 0:M.source}}},K.parameters={...K.parameters,docs:{...(ie=K.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue="ACTGUACTGUACTGU+"
    />
  ),
}`,...(N=K.parameters)==null||(N=N.docs)==null?void 0:N.source}}},q.parameters={...q.parameters,docs:{...(ae=q.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue={multipleSequences1}
    />
  ),
}`,...(P=q.parameters)==null||(P=P.docs)==null?void 0:P.source}}},J.parameters={...J.parameters,docs:{...(oe=J.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue={multipleSequences2}
    />
  ),
}`,...(F=J.parameters)==null||(F=F.docs)==null?void 0:F.source}}},Y.parameters={...Y.parameters,docs:{...(I=Y.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue={multipleSequences3}
      minimumSequences={2}
    />
  ),
}`,...(L=Y.parameters)==null||(L=L.docs)==null?void 0:L.source}}},Z.parameters={...Z.parameters,docs:{...(R=Z.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue={multipleSequences4}
      maximumSequences={3}
    />
  ),
}`,...(z=Z.parameters)==null||(z=z.docs)==null?void 0:z.source}}},Q.parameters={...Q.parameters,docs:{...(B=Q.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => (
    <SequenceSubmissionComponent
      placeholder="Enter a sequence..."
      defaultValue={multipleSequences5}
      noDuplicateID
    />
  ),
}`,...(V=Q.parameters)==null||(V=V.docs)==null?void 0:V.source}}},$.parameters={...$.parameters,docs:{...(H=$.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: DynamicallyChangeValueRender,
}`,...(U=$.parameters)==null||(U=U.docs)==null?void 0:U.source}}}})))()}pe();export{$ as DynamicallyChangeValue,G as SequenceSubmission,Q as WithDuplicateIdentifiersError,K as WithInvalidSequenceError,q as WithMultipleSequences,J as WithMultipleSequencesWarning,Y as WithTooFewSequencesError,Z as WithTooManySequencesError,fe as __namedExportsOrder,W as default};