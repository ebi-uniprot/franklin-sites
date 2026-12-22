import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,n}from"./iframe-BRzLVPUp.js";import{n as r,t as i}from"./runtime-BXROH_FC.js";import{n as a,t as o}from"./button-4p9r7i6W.js";import{n as s,t as c}from"./download-C004cA8x.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),t(),a(),s(),l=n(),r(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={component:o,title:`Forms/Button`,args:{onClick:g()},argTypes:{color:{control:`select`,name:`--main-bubble-color`,options:[`var(--fr--color-sapphire-blue)`,`var(--fr--color-sea-blue)`,`var(--fr--color-vivid-cerulean)`,`var(--fr--color-medium-turquoise)`,`var(--fr--color-gainsborough)`,`white`,`blue`]},disabled:{control:`boolean`}}},v={render:({color:e,disabled:t,onClick:n})=>(0,l.jsxs)(`div`,{style:{"--main-button-color":e},children:[(0,l.jsx)(`div`,{children:(0,l.jsx)(o,{disabled:t,onClick:n,children:`Primary`})}),(0,l.jsx)(`div`,{children:(0,l.jsx)(o,{variant:`secondary`,disabled:t,onClick:n,children:`Secondary`})}),(0,l.jsx)(`div`,{children:(0,l.jsx)(o,{variant:`tertiary`,disabled:t,onClick:n,children:`Tertiary`})})]})},y={render:({color:e,disabled:t,onClick:n})=>(0,l.jsxs)(`div`,{style:{"--main-button-color":e},children:[(0,l.jsxs)(`div`,{className:`button-group`,children:[(0,l.jsx)(`button`,{className:`button tertiary`,type:`button`,onClick:n,children:`One`}),(0,l.jsx)(`button`,{className:`button tertiary`,type:`button`,onClick:n,children:`Two`}),(0,l.jsx)(`button`,{className:`button tertiary`,type:`button`,onClick:n,children:`Three`})]}),(0,l.jsxs)(`div`,{className:`button-group`,children:[(0,l.jsx)(o,{disabled:t,onClick:n,children:`One`}),(0,l.jsx)(o,{disabled:t,onClick:n,children:`Two`}),(0,l.jsx)(o,{disabled:t,onClick:n,children:`Three`})]}),(0,l.jsxs)(`div`,{className:`button-group`,children:[(0,l.jsx)(o,{variant:`secondary`,disabled:t,onClick:n,children:`One`}),(0,l.jsx)(o,{variant:`secondary`,disabled:t,onClick:n,children:`Two`}),(0,l.jsx)(o,{variant:`secondary`,disabled:t,onClick:n,children:`Three`})]}),(0,l.jsxs)(`div`,{className:`button-group`,children:[(0,l.jsx)(o,{variant:`tertiary`,disabled:t,onClick:n,children:`One`}),(0,l.jsx)(o,{variant:`tertiary`,disabled:t,onClick:n,children:`Two`}),(0,l.jsx)(o,{variant:`tertiary`,disabled:t,onClick:n,children:`Three`})]})]})},b={render:({color:e,disabled:t,onClick:n})=>(0,l.jsxs)(`div`,{style:{"--main-button-color":e},children:[(0,l.jsx)(`div`,{children:(0,l.jsxs)(o,{disabled:t,onClick:n,children:[(0,l.jsx)(c,{}),`Primary`]})}),(0,l.jsx)(`div`,{children:(0,l.jsxs)(o,{variant:`secondary`,disabled:t,onClick:n,children:[(0,l.jsx)(c,{}),`Secondary`]})}),(0,l.jsx)(`div`,{children:(0,l.jsxs)(o,{variant:`tertiary`,disabled:t,onClick:n,children:[(0,l.jsx)(c,{}),`Tertiary`]})})]})},x=[`Button`,`ButtonGroups`,`WithIcon`],v.parameters={...v.parameters,docs:{...(u=v.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: ({ color, disabled, onClick }) => (
    <div style={{ '--main-button-color': color } as CSSProperties}>
      <div>
        <ButtonComponent disabled={disabled} onClick={onClick}>
          Primary
        </ButtonComponent>
      </div>
      <div>
        <ButtonComponent
          variant="secondary"
          disabled={disabled}
          onClick={onClick}
        >
          Secondary
        </ButtonComponent>
      </div>
      <div>
        <ButtonComponent
          variant="tertiary"
          disabled={disabled}
          onClick={onClick}
        >
          Tertiary
        </ButtonComponent>
      </div>
    </div>
  ),
}`,...(d=v.parameters)==null||(d=d.docs)==null?void 0:d.source}}},y.parameters={...y.parameters,docs:{...(f=y.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: ({ color, disabled, onClick }) => (
    <div style={{ '--main-button-color': color } as CSSProperties}>
      <div className="button-group">
        <button className="button tertiary" type="button" onClick={onClick}>
          One
        </button>
        <button className="button tertiary" type="button" onClick={onClick}>
          Two
        </button>
        <button className="button tertiary" type="button" onClick={onClick}>
          Three
        </button>
      </div>
      <div className="button-group">
        <ButtonComponent disabled={disabled} onClick={onClick}>
          One
        </ButtonComponent>
        <ButtonComponent disabled={disabled} onClick={onClick}>
          Two
        </ButtonComponent>
        <ButtonComponent disabled={disabled} onClick={onClick}>
          Three
        </ButtonComponent>
      </div>
      <div className="button-group">
        <ButtonComponent
          variant="secondary"
          disabled={disabled}
          onClick={onClick}
        >
          One
        </ButtonComponent>
        <ButtonComponent
          variant="secondary"
          disabled={disabled}
          onClick={onClick}
        >
          Two
        </ButtonComponent>
        <ButtonComponent
          variant="secondary"
          disabled={disabled}
          onClick={onClick}
        >
          Three
        </ButtonComponent>
      </div>
      <div className="button-group">
        <ButtonComponent
          variant="tertiary"
          disabled={disabled}
          onClick={onClick}
        >
          One
        </ButtonComponent>
        <ButtonComponent
          variant="tertiary"
          disabled={disabled}
          onClick={onClick}
        >
          Two
        </ButtonComponent>
        <ButtonComponent
          variant="tertiary"
          disabled={disabled}
          onClick={onClick}
        >
          Three
        </ButtonComponent>
      </div>
    </div>
  ),
}`,...(p=y.parameters)==null||(p=p.docs)==null?void 0:p.source}}},b.parameters={...b.parameters,docs:{...(m=b.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: ({ color, disabled, onClick }) => (
    <div style={{ '--main-button-color': color } as CSSProperties}>
      <div>
        <ButtonComponent disabled={disabled} onClick={onClick}>
          <DownloadIcon />
          Primary
        </ButtonComponent>
      </div>
      <div>
        <ButtonComponent
          variant="secondary"
          disabled={disabled}
          onClick={onClick}
        >
          <DownloadIcon />
          Secondary
        </ButtonComponent>
      </div>
      <div>
        <ButtonComponent
          variant="tertiary"
          disabled={disabled}
          onClick={onClick}
        >
          <DownloadIcon />
          Tertiary
        </ButtonComponent>
      </div>
    </div>
  ),
}`,...(h=b.parameters)==null||(h=h.docs)==null?void 0:h.source}}}})))()}S();export{v as Button,y as ButtonGroups,b as WithIcon,x as __namedExportsOrder,_ as default};