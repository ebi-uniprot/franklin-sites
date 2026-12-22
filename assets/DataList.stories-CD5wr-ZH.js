import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{F as n,n as r}from"./iframe-CbL5wEAp.js";import{n as i,t as a}from"./runtime-BXROH_FC.js";import{t as o}from"./classnames-CNnCuON2.js";import{n as s,t as c}from"./loader-Bx7-GXq1.js";import{n as l,t as u}from"./card-Da0FjPQf.js";import{a as d,c as f,i as p,n as m,o as h,s as g,t as _}from"./DataDecorator-DkUwrfdU.js";var v,y,b,x,S,C,w;function T(){return(T=t((()=>{v=n(),y=e(o(),1),s(),g(),d(),b=r(),x=({datum:e,id:t,dataRenderer:n,loading:r,firstItem:i})=>{let a;try{a=n(e)}catch(e){if(r)a=i&&(0,b.jsx)(c,{});else throw e}return(0,b.jsx)(`li`,{children:a},t)},S=(0,v.memo)(x),C=({data:e,getIdKey:t,dataRenderer:n,loading:r=!1,onSelectionChange:i,className:a,...o})=>{let{checkboxContainerRef:s}=f(i);return(0,b.jsx)(`ul`,{...o,className:(0,y.default)(`data-list`,`no-bullet`,a),ref:s,children:e.map((i,a)=>{let o=t(i,a,e);return(0,b.jsx)(S,{datum:i,id:o,dataRenderer:n,loading:r,firstItem:a===0},o)})})},w=e=>(0,b.jsx)(b.Fragment,{children:h(C)(e)})})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{a(),n(),T(),l(),p(),E=r(),i(),{fn:N}=__STORYBOOK_MODULE_TEST__,P=(e,t=!1)=>n=>{let r=(0,E.jsxs)(E.Fragment,{children:[e&&(0,E.jsx)(`input`,{type:`checkbox`,style:{margin:`15px 5px 0 0`}}),Object.values(n)]});return t?(0,E.jsx)(u,{children:r}):r},F={component:C,title:`Data/Data List`,argTypes:{onSelectionChange:{table:{disable:!0}},isSelectable:{name:`Selectable (onSelectionChange)`,control:`boolean`,description:`Toggle to enable selection checkbox`},clickToLoad:{control:`boolean`,description:`Require a click to load data (when using loader)`}},args:{onSelectionChange:N(),isSelectable:!0,clickToLoad:!1}},I={argTypes:{clickToLoad:{table:{disable:!0}}},render:e=>{let{isSelectable:t,onSelectionChange:n,clickToLoad:r,...i}=e,a=t?n:void 0,o=P(!!a);return(0,E.jsx)(_,{children:e=>(0,E.jsx)(C,{...e,...i,onSelectionChange:a,dataRenderer:o})})}},L=({props:e,dataRenderer:t})=>(0,E.jsx)(w,{...e,dataRenderer:t,clickToLoad:e.clickToLoad}),R={render:e=>{let{isSelectable:t,onSelectionChange:n,...r}=e,i=t?n:void 0,a=P(!!i);return(0,E.jsx)(m,{children:e=>(0,E.jsx)(L,{props:{...e,...r,onSelectionChange:i},dataRenderer:a})})}},z={render:e=>{let{isSelectable:t,onSelectionChange:n,...r}=e,i=t?n:void 0,a=P(!!i,!0);return(0,E.jsx)(m,{children:e=>(0,E.jsx)(L,{props:{...e,...r,onSelectionChange:i},dataRenderer:a})})}},B=[`DataList`,`DataListWithLoader`,`DataListWithLoaderAndCards`],I.parameters={...I.parameters,docs:{...(D=I.parameters)==null?void 0:D.docs,source:{originalSource:`{
  argTypes: {
    clickToLoad: { table: { disable: true } },
  },
  render: (args) => {
    const { isSelectable, onSelectionChange, clickToLoad, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;
    const dataRenderer = createDataRenderer(!!finalOnSelectionChange);
    return (
      <DataDecorator>
        {(props: CommonProps) => (
          <DataListComponent
            {...props}
            {...restArgs}
            onSelectionChange={finalOnSelectionChange}
            dataRenderer={dataRenderer}
          />
        )}
      </DataDecorator>
    );
  },
}`,...(O=I.parameters)==null||(O=O.docs)==null?void 0:O.source}}},R.parameters={...R.parameters,docs:{...(k=R.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: (args) => {
    const { isSelectable, onSelectionChange, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;
    const dataRenderer = createDataRenderer(!!finalOnSelectionChange);
    return (
      <DataLoaderDecorator>
        {(props: CommonProps & WrapperProps<DataType>) => (
          <DataListWithLoaderWrapper
            props={{
              ...props,
              ...restArgs,
              onSelectionChange: finalOnSelectionChange,
            }}
            dataRenderer={dataRenderer}
          />
        )}
      </DataLoaderDecorator>
    );
  },
}`,...(A=R.parameters)==null||(A=A.docs)==null?void 0:A.source}}},z.parameters={...z.parameters,docs:{...(j=z.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: (args) => {
    const { isSelectable, onSelectionChange, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;
    const dataRenderer = createDataRenderer(!!finalOnSelectionChange, true);
    return (
      <DataLoaderDecorator>
        {(props: CommonProps & WrapperProps<DataType>) => (
          <DataListWithLoaderWrapper
            props={{
              ...props,
              ...restArgs,
              onSelectionChange: finalOnSelectionChange,
            }}
            dataRenderer={dataRenderer}
          />
        )}
      </DataLoaderDecorator>
    );
  },
}`,...(M=z.parameters)==null||(M=M.docs)==null?void 0:M.source}}}})))()}V();export{I as DataList,R as DataListWithLoader,z as DataListWithLoaderAndCards,B as __namedExportsOrder,F as default};