import"./disclose-version.Pu9au5Ty.js";import{B as e,C as t,E as n,F as r,I as i,L as a,N as o,O as s,R as c,S as l,T as u,a as d,b as f,c as p,f as m,g as h,j as g,k as _,l as v,r as y,t as ee,u as b,v as x,z as S}from"./client.DIEI55MT.js";import C from"./CopySetting.oCVPWBdi.js";import{n as w,r as T}from"./font-availability.CiY4zhud.js";import{t as E}from"./format.Bm_AhlrV.js";var D={code:`function debounce(fn, ms = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const isOdd = (n) => n % 2 !== 0;`,alphabet:`abcdefghijklmnopqrstuvwxyz
ABCDEFGHIJKLMNOPQRSTUVWXYZ

0123456789
+-*/=<>!&|^%$#@~?.,;:(){}[]`,numerals:`0123456789

0 1 2 3 4 5 6 7 8 9
O o 0   I l 1   |   L
8 B   g 9 q   rn m`,punctuation:`() [] {} <>
= == === != !== => ->
&& || ?? ?. ... ::
/* comment */ // note
const s = 'text';`,ligatures:`->  =>  <=  >=  !=  ===
::  :=  ++  --  **  //
/*  */  /**  <|  |>  <$>

!= !==  == ===  <= >=  -->`},te=f(`<button type="button" class="preset"> </button>`),O=f(`<button type="button" class="preset" data-preset="custom"> </button>`),k=f(`<button type="button" class="preset" data-ligature-toggle=""> </button>`),A=f(`<div class="specimen-toolbar"><h2> </h2> <div class="preset-row" role="group"><!> <!></div> <!></div> <div class="specimen-panel specimen-input" spellcheck="false"> </div> <div class="specimen-settings" id="editor-settings"><h2> </h2> <p> </p> <!></div>`,1);function j(l,f){S(f,!0);let j=Object.keys(D),M=i(`code`),N=i(void 0),P=i(!0),F=a(()=>f.ligatures&&g(P)?f.ligatureFeatures:void 0),ne=a(()=>JSON.stringify({"editor.fontFamily":w(f.name),...f.ligatures?{"editor.fontLigatures":g(F)??g(P)}:{}},null,2)),I=i(!1),L;m(()=>{r(I,!0)});function R(e){r(M,e,!0),L.innerText=e===`custom`?g(N)??``:D[e]}var z=A(),B=n(z),V=u(B),H=s(V,!0),U=_(V,2),W=u(U);p(W,17,()=>j,v,(e,n)=>{var r=te(),i=s(r,!0);o(()=>{y(r,`data-preset`,g(n)),y(r,`aria-pressed`,g(M)===g(n)),h(i,f.copy[g(n)])}),t(`click`,r,()=>R(g(n))),x(e,r)});var G=_(W,2),K=e=>{var n=O(),r=s(n,!0);o(()=>{y(n,`aria-pressed`,g(M)===`custom`),h(r,f.copy.custom)}),t(`click`,n,()=>R(`custom`)),x(e,n)};b(G,e=>{g(N)!==void 0&&e(K)}),e(U);var q=_(U,2),J=e=>{var n=k(),i=s(n,!0);o(()=>{y(n,`aria-pressed`,g(P)),h(i,g(P)?f.copy.ligaturesOn:f.copy.ligaturesOff)}),t(`click`,n,()=>r(P,!g(P))),x(e,n)};b(q,e=>{f.ligatures&&e(J)}),e(B);var Y=_(B,2);let X;var re=s(Y,!0);ee(Y,e=>L=e,()=>L);var Z=_(Y,2),Q=u(Z),ie=s(Q,!0),$=_(Q,2),ae=s($,!0),oe=_($,2);C(oe,{id:`editorSnippet`,get value(){return g(ne)},get copy(){return f.clipboard}}),e(Z),o((e,t,n)=>{h(H,e),y(U,`aria-label`,f.copy.sample),y(Y,`contenteditable`,g(I)?`plaintext-only`:!1),y(Y,`role`,g(I)?`textbox`:void 0),y(Y,`aria-multiline`,g(I)?!0:void 0),y(Y,`aria-label`,t),X=d(Y,``,X,{"font-family":n,"font-variant-ligatures":f.ligatures?g(P)?`contextual`:`none`:void 0,"font-feature-settings":g(F)}),h(re,D.code),h(ie,f.setupTitle),h(ae,f.setupHelp)},[()=>E(f.copy.typeOwn,{name:f.name}),()=>E(f.copy.rendered,{name:f.name}),()=>T(f.name)]),t(`input`,Y,()=>{r(N,L.innerText,!0),r(M,`custom`)}),x(l,z),c()}l([`click`,`input`]);export{j as default};