import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,n}from"./iframe-CbL5wEAp.js";import{n as r,t as i}from"./runtime-BXROH_FC.js";import{n as a,t as o}from"./main-search-B04VWhvV.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),s=t(),a(),c=n(),r(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={uniprotkb:`UniProtKB`,uniref:`UniRef`,uniparc:`UniParc`,proteomes:`Proteomes`,publications:`Publications`,keywords:`Keywords`,toolResults:`Tool results`},h=({withNamespace:e,withSecondaryButtons:t,onAdvancedClick:n,onListClick:r,onSubmit:i})=>{let[a,l]=(0,s.useState)(``),[u,d]=(0,s.useState)(`uniprotkb`),f={};return e&&(f.namespaces=m,f.selectedNamespace=u,f.onNamespaceChange=e=>d(e)),t&&(f.secondaryButtons=[{label:`Advanced`,action:n},{label:`List`,action:r}]),(0,c.jsx)(o,{searchTerm:a,onTextChange:e=>l(e),onSubmit:i,...f})},g={title:`Forms/Main Search`,component:o,args:{withNamespace:!1,withSecondaryButtons:!1,onAdvancedClick:p(),onListClick:p(),onSubmit:p()},render:h},_={},v=[`MainSearch`,`HeroHeader`],h.parameters={...h.parameters,docs:{...(l=h.parameters)==null?void 0:l.docs,source:{originalSource:`({
  withNamespace,
  withSecondaryButtons,
  onAdvancedClick,
  onListClick,
  onSubmit,
}: StoryProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [namespace, setNamespace] = useState('uniprotkb');

  const props: Partial<MainSearchProps> = {};
  if (withNamespace) {
    props.namespaces = namespaces;
    props.selectedNamespace = namespace;
    props.onNamespaceChange = (value) => setNamespace(value);
  }
  if (withSecondaryButtons) {
    props.secondaryButtons = [
      { label: 'Advanced', action: onAdvancedClick },
      { label: 'List', action: onListClick },
    ];
  }
  return (
    <MainSearchComponent
      searchTerm={searchTerm}
      onTextChange={(value) => setSearchTerm(value)}
      onSubmit={onSubmit}
      {...props}
    />
  );
}`,...(u=h.parameters)==null||(u=u.docs)==null?void 0:u.source}}},_.parameters={..._.parameters,docs:{...(d=_.parameters)==null?void 0:d.docs,source:{originalSource:`{}`,...(f=_.parameters)==null||(f=f.docs)==null?void 0:f.source}}}})))()}y();export{_ as HeroHeader,h as MainSearch,v as __namedExportsOrder,g as default};