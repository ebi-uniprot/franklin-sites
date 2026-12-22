import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{F as n,n as r}from"./iframe-BRzLVPUp.js";import{t as i}from"./classnames-CNnCuON2.js";import{n as a,t as o}from"./button-4p9r7i6W.js";import{r as s,t as c}from"./lipsum-BhLy56Uk.js";var l,u,d,f,p;function m(){return(m=t((()=>{l=n(),u=e(i(),1),a(),d=r(),f=({descriptionString:e=`items`,expanded:t,setExpanded:n,showHideWording:r,nHiddenItems:i})=>{let a=`${r?`Hide`:`Fewer`} ${e}`;return t||(a=i===void 0?r?`Show`:`More`:r?`Show ${i}`:`${i} more`,a+=` ${e}`),(0,d.jsx)(o,{variant:`tertiary`,className:`expandable-list__action`,onClick:()=>n(!t),"data-testid":`expandable-message`,children:a})},p=({children:e,numberCollapsedItems:t=5,descriptionString:n=`items`,showBullets:r,extraActions:i,displayNumberOfHiddenItems:a,className:o,...s})=>{let[c,p]=(0,l.useState)(!1),m=l.Children.toArray(e).filter(Boolean);if(!m.length)return null;let h=m.length>t+1,g=l.Children.map(m.slice(0,c||!h?m.length:t),(e,t)=>{let n=t;return typeof e==`object`&&`key`in e&&e.key&&(n=e.key),(0,d.jsx)(`li`,{children:e},n)}),_=null;return(h||i)&&(_=(0,d.jsxs)(`li`,{children:[h&&(0,d.jsx)(f,{expanded:c,setExpanded:p,descriptionString:n||`items`,showHideWording:t===0,nHiddenItems:a?m.length-t:void 0}),i]})),(0,d.jsxs)(`ul`,{className:(0,u.default)(o,`expandable-list`,{"no-bullet":!r}),...s,children:[g,_]})}})))()}var h,g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{m(),s(),h=r(),b={component:p,title:`Data/Expandable List`,argTypes:{numberCollapsedItems:{name:`Number of displayed items`,control:{type:`number`,min:0,step:1}}},args:{numberCollapsedItems:5,descriptionString:`lorem ipsum items`,displayNumberOfHiddenItems:!1}},x={render:({numberCollapsedItems:e,descriptionString:t,displayNumberOfHiddenItems:n})=>(0,h.jsx)(p,{numberCollapsedItems:e,descriptionString:t,displayNumberOfHiddenItems:n,children:c({numberElements:10,keys:[`content`],type:`words`}).map(({content:e},t)=>(0,h.jsx)(`span`,{children:e},t))})},S={render:({numberCollapsedItems:e,descriptionString:t,displayNumberOfHiddenItems:n})=>(0,h.jsx)(p,{numberCollapsedItems:e,descriptionString:t,displayNumberOfHiddenItems:n,extraActions:(0,h.jsx)(`a`,{className:`button tertiary expandable-list__action`,children:`some link`}),children:c({numberElements:10,keys:[`content`],type:`words`}).map(({content:e},t)=>(0,h.jsx)(`span`,{children:e},t))})},C=[`ExpandableList`,`ExpandableListWithExtraAction`],x.parameters={...x.parameters,docs:{...(g=x.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: ({
    numberCollapsedItems,
    descriptionString,
    displayNumberOfHiddenItems,
  }) => (
    <ExpandableListComponent
      numberCollapsedItems={numberCollapsedItems}
      descriptionString={descriptionString}
      displayNumberOfHiddenItems={displayNumberOfHiddenItems}
    >
      {getLipsumObjectArray({
        numberElements: 10,
        keys: ['content'],
        type: 'words',
      }).map(({ content }, index) => (
        <span key={index}>{content}</span>
      ))}
    </ExpandableListComponent>
  ),
}`,...(_=x.parameters)==null||(_=_.docs)==null?void 0:_.source}}},S.parameters={...S.parameters,docs:{...(v=S.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: ({
    numberCollapsedItems,
    descriptionString,
    displayNumberOfHiddenItems,
  }) => (
    <ExpandableListComponent
      numberCollapsedItems={numberCollapsedItems}
      descriptionString={descriptionString}
      displayNumberOfHiddenItems={displayNumberOfHiddenItems}
      extraActions={
        // eslint-disable-next-line jsx-a11y/anchor-is-valid
        <a className="button tertiary expandable-list__action">some link</a>
      }
    >
      {getLipsumObjectArray({
        numberElements: 10,
        keys: ['content'],
        type: 'words',
      }).map(({ content }, index) => (
        <span key={index}>{content}</span>
      ))}
    </ExpandableListComponent>
  ),
}`,...(y=S.parameters)==null||(y=y.docs)==null?void 0:y.source}}}})))()}w();export{x as ExpandableList,S as ExpandableListWithExtraAction,C as __namedExportsOrder,b as default};