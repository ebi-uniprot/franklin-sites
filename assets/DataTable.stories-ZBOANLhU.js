import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{F as n,n as r}from"./iframe-BRzLVPUp.js";import{n as i,t as a}from"./runtime-BXROH_FC.js";import{t as o}from"./classnames-CNnCuON2.js";import{n as s,t as c}from"./loader-Dpds-Jmh.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./DataDecorator-CLESR3ic.js";var _,v,y,b,x,S,C,w,T,E,D;function O(){return(O=t((()=>{_=n(),v=e(o(),1),s(),h(),l(),y=r(),b=`data-table`,x=({columns:e,onHeaderClick:t,checkbox:n})=>(0,y.jsx)(`thead`,{children:(0,y.jsxs)(`tr`,{children:[n&&(0,y.jsx)(`th`,{className:`${b}__header-cell--checkbox`,children:(0,y.jsx)(`div`,{className:`checkbox-cell`,children:n})}),e.map(({sorted:e,name:n,label:r,sortable:i,width:a})=>(0,y.jsx)(`th`,{className:(0,v.default)({[`${b}__header-cell--sortable`]:i,[`${b}__header-cell--${e||`ascend`}`]:i&&e}),onClick:i?()=>t==null?void 0:t(n):void 0,style:a?{width:a}:void 0,"data-column-name":n,children:typeof r==`function`?r():r},n))]})}),S=(0,_.memo)(x),C=({column:e,datum:t,loading:n,fixedLayout:r,firstColumn:i})=>{let a;try{a=e.render(t)}catch(e){if(n)a=i&&(0,y.jsx)(c,{});else throw e}return(0,y.jsx)(`td`,{className:r?`${b}__cell--ellipsis`:void 0,children:a})},w=({datum:e,loading:t,columns:n,selectable:r,id:i,fixedLayout:a,firstColumn:o})=>{let s=(0,_.useId)();return(0,y.jsxs)(`tr`,{children:[r&&(0,y.jsxs)(`td`,{className:`checkbox-cell`,children:[(0,y.jsx)(`input`,{type:`checkbox`,"data-id":i,id:s}),(0,y.jsx)(`label`,{htmlFor:s,"aria-label":i,title:`click to select, shift+click for multiple selection`})]}),n.map(n=>(0,y.jsx)(C,{column:n,datum:e,loading:t,fixedLayout:a,firstColumn:o},`${i}-${n.name}`))]})},T=(0,_.memo)(w),E=({data:e,loading:t,columns:n,getIdKey:r,onHeaderClick:i,onSelectionChange:a,density:o=`normal`,fixedLayout:s,optimisedRendering:c,className:l,...d})=>{let f=(0,_.useId)(),{selectAllRef:p,checkboxContainerRef:m,checkSelectAllSync:h}=u(a);(0,_.useEffect)(h,[e,h]);let g=!!a,x=(0,_.useMemo)(()=>g&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`input`,{type:`checkbox`,id:f,ref:p}),(0,y.jsx)(`label`,{htmlFor:f,"aria-label":`Selection control for all visible items`})]}),[f,p,g]);return(0,y.jsxs)(`table`,{className:(0,v.default)(l,b,{[`${b}--compact`]:o===`compact`,[`${b}--fixed`]:s,[`${b}--optimised-rendering`]:c}),...d,children:[(0,y.jsx)(S,{columns:n,onHeaderClick:i,checkbox:x}),(0,y.jsx)(`tbody`,{ref:m,translate:`no`,children:e.map((i,a)=>{let o=r(i,a,e);return(0,y.jsx)(T,{datum:i,loading:t,id:o,selectable:g,firstColumn:a===0,columns:n,fixedLayout:s},o)})})]})},D=e=>(0,y.jsx)(y.Fragment,{children:p(E)(e)})})))()}var k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=t((()=>{a(),O(),d(),k=r(),i(),{fn:I}=__STORYBOOK_MODULE_TEST__,L={component:E,title:`Data/Data Table`,argTypes:{onSelectionChange:{table:{disable:!0}},isSelectable:{name:`Selectable (onSelectionChange)`,control:`boolean`,description:`Toggle to enable selection checkboxes`},clickToLoad:{control:`boolean`,description:`Require a click to load data (when using loader)`}},args:{onHeaderClick:I(),onSelectionChange:I(),isSelectable:!0,clickToLoad:!1}},R={argTypes:{clickToLoad:{table:{disable:!0}}},render:e=>{let{isSelectable:t,onSelectionChange:n,clickToLoad:r,...i}=e,a=t?n:void 0;return(0,k.jsx)(g,{children:e=>(0,k.jsx)(E,{...e,...i,onSelectionChange:a,columns:m})})}},z={render:e=>{let{isSelectable:t,onSelectionChange:n,...r}=e,i=t?n:void 0;return(0,k.jsx)(f,{children:e=>(0,k.jsx)(D,{...e,...r,onSelectionChange:i,columns:m})})}},B={render:e=>{let{isSelectable:t,onSelectionChange:n,...r}=e,i=t?n:void 0;return(0,k.jsx)(f,{children:e=>(0,k.jsx)(D,{...e,...r,onSelectionChange:i,loading:!0,columns:[...m,{label:`Column 6`,name:`content6`,render:e=>e.content6.complexValue}]})})}},V=[`DataTable`,`DataTableWithLoader`,`DataTableColumnLoading`],R.parameters={...R.parameters,docs:{...(A=R.parameters)==null?void 0:A.docs,source:{originalSource:`{
  argTypes: {
    clickToLoad: {
      table: {
        disable: true,
      },
    },
  },
  render: (args) => {
    const { isSelectable, onSelectionChange, clickToLoad, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;

    return (
      <DataDecorator>
        {(props: CommonProps) => (
          <DataTableComponent
            {...props}
            {...restArgs}
            onSelectionChange={finalOnSelectionChange}
            columns={columns}
          />
        )}
      </DataDecorator>
    );
  },
}`,...(j=R.parameters)==null||(j=j.docs)==null?void 0:j.source}}},z.parameters={...z.parameters,docs:{...(M=z.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: (args) => {
    const { isSelectable, onSelectionChange, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;

    return (
      <DataLoaderDecorator>
        {(props: CommonProps & WrapperProps<DataType>) => (
          <DataTableWithLoaderComponent
            {...props}
            {...restArgs}
            onSelectionChange={finalOnSelectionChange}
            columns={columns}
          />
        )}
      </DataLoaderDecorator>
    );
  },
}`,...(N=z.parameters)==null||(N=N.docs)==null?void 0:N.source}}},B.parameters={...B.parameters,docs:{...(P=B.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: (args) => {
    const { isSelectable, onSelectionChange, ...restArgs } = args;
    const finalOnSelectionChange = isSelectable ? onSelectionChange : undefined;

    return (
      <DataLoaderDecorator>
        {(props: CommonProps & WrapperProps<DataType>) => (
          <DataTableWithLoaderComponent
            {...props}
            {...restArgs}
            onSelectionChange={finalOnSelectionChange}
            loading
            columns={[
              ...columns,
              {
                label: 'Column 6',
                name: 'content6',
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore we know it doesn't exist, it's on purpose
                render: (row) => row.content6.complexValue,
              },
            ]}
          />
        )}
      </DataLoaderDecorator>
    );
  },
}`,...(F=B.parameters)==null||(F=F.docs)==null?void 0:F.source}}}})))()}H();export{R as DataTable,B as DataTableColumnLoading,z as DataTableWithLoader,V as __namedExportsOrder,L as default};