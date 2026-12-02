((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={ti:function ti(d,e,f){this.c=d
this.d=e
this.a=f},
qV(d){if(d<0.22)return"Quiet"
if(d<0.42)return"Low"
if(d<0.62)return"Steady"
if(d<0.8)return"Rising"
return"High"},
be4(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.d
if(a2<15)a2=28
x=C.k.aS(a4,1,a2)
w=A.aNO(x,a2,C.k.aS(a3.e,2,8))
v=A.b_e(x,a2)
if(w===C.bm)u=0.84
else u=w===C.cl?0.24:0.46
A:{t=C.cl!==w
if(!t||C.bR===w){s=0.82
break A}if(C.fQ===w||C.fR===w){s=0.58
break A}if(C.bQ===w||C.bm===w){s=0.34
break A}s=null}r=C.d.aS(0.5+A.aMW(w),0,1)
q=A.ML(w)
B:{if("High"===q){p=0.28
break B}if("Moderate"===q){p=0.5
break B}p=0.78
break B}C:{if(!t||C.bR===w){t=0.8
break C}if(C.fQ===w||C.fR===w){t=0.62
break C}if(C.bQ===w){t=0.36
break C}if(C.bm===w){t=0.4
break C}t=null}o=A.z(y.w,y.e)
n=a3.c
if(n)for(m=a3.dx,l=m.length,k=0;k<l;++k){j=m[k]
i=A.dw(j.a)
if(i==null||A.ef(a3,i).c!==w)continue
for(h=j.f,g=h.length,f=0;f<h.length;h.length===g||(0,A.w)(h),++f){e=h[f]
d=o.h(0,e)
o.n(0,e,(d==null?0:d)+1)}}a0=n?"These are textbook words, not your hormone levels.":"No period date is saved. These are textbook words, not your hormone levels."
if(o.a!==0){n=o.$ti.i("d4<1,2>")
a1=A.K(new A.d4(o,n),n.i("t.E"))
C.b.dB(a1,new B.aMu())
n=C.b.gS(a1)
m=C.b.gS(a1)
l=C.b.gS(a1).b===1?"time":"times"
a0=a0+" In this phase you have logged "+n.a+" "+m.b+" "+l+". That is a pattern, not a diagnosis."}n=new B.aMv()
m=v.a
l=v.b
h=v.c
g=v.d
d=y.B
return new B.asx(x,w,A.b([n.$3("Estrogen",B.qV(m),m),n.$3("Progesterone",B.qV(l),l),n.$3("Testosterone",B.qV(h),h),n.$3("Cortisol",B.qV(g),g)],d),A.b([n.$3("Cravings",B.qV(u),u),n.$3("Mood",B.qV(s),s),n.$3("Energy",B.qV(r),r),n.$3("Sleep quality",B.qV(p),p),n.$3("Recovery",B.qV(t),t)],d),a0)},
aMu:function aMu(){},
aMv:function aMv(){},
yy:function yy(d,e,f){this.a=d
this.b=e
this.c=f},
asx:function asx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h},
b9B(){return new B.GV(null)},
GV:function GV(d){this.a=d},
a4D:function a4D(){this.c=this.a=this.d=null},
aK9:function aK9(d){this.a=d},
aK8:function aK8(d,e){this.a=d
this.b=e},
aK7:function aK7(d,e){this.a=d
this.b=e},
I0:function I0(d,e){this.c=d
this.a=e},
XC:function XC(d,e){var _=this
_.d=$
_.dw$=d
_.ba$=e
_.c=_.a=null},
axL:function axL(d){this.a=d},
axK:function axK(d){this.a=d},
M_:function M_(){},
Sl:function Sl(){},
a_6:function a_6(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.a=m},
aD5:function aD5(d,e,f){this.a=d
this.b=e
this.c=f},
aD6:function aD6(d,e,f){this.a=d
this.b=e
this.c=f},
aD7:function aD7(){},
Dz:function Dz(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a_7:function a_7(d,e){var _=this
_.d=$
_.dw$=d
_.ba$=e
_.c=_.a=null},
aD8:function aD8(d,e){this.a=d
this.b=e},
aD3:function aD3(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.ch=d
_.CW=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t},
aD4:function aD4(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.ch=d
_.CW=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t},
M8:function M8(){},
b7E(d){var x
d.K(y.o)
x=A.E(d)
return x.b4}},D
J=c[1]
A=c[0]
C=c[2]
E=c[9]
B=a.updateHolder(c[5],B)
D=c[10]
B.ti.prototype={
B(d){var x=null,w=A.bP(x,x,C.x,x,x,new A.aT(this.c,x,x,x,x,x,C.b6),x,8,x,x,x,x,x,8)
return A.aW(A.b([w,C.nR,A.h(this.d,x,x,x,x,A.k(x,x,(A.E(d).ax.a===C.p?C.w:C.v).d,x,x,x,x,x,"Outfit",x,x,12,x,x,C.f,x,1.35,!0,x,0,x,x,x,x,x,x),x,x)],y.u),C.q,C.i,C.b7,0)}}
B.yy.prototype={}
B.asx.prototype={}
B.GV.prototype={
a2(){return new B.a4D()}}
B.a4D.prototype={
B(d){var x,w,v,u,t,s,r,q=this,p=null,o="Fraunces",n="Outfit",m=d.K(y.a).f,l=A.E(d).ax.a===C.p?C.w:C.v,k=A.fJ(m.d,m.c.$0()).Q,j=m.d,i=j.r||j.x==="menopause",h=j.c||i,g=q.d
if(g==null)g=h?k.a:1
x=B.be4(j,g)
j=l.c
w=y.u
v=A.aW(A.b([A.bt(A.h("A sketch of a cycle",p,p,p,p,A.k(p,p,j,p,p,p,p,p,o,p,p,30,p,p,C.y,p,1.05,!0,p,-0.7,p,p,p,p,p,p),p,p),1),C.b_,E.qU],w),C.q,C.i,C.j,0)
u=A.b_d(k.b)
t=h?k.a-1:-1
s=q.d==null?p:g-1
u=A.b([new B.I0(A.aUS(!1,240,i?p:new B.aK9(q),s,u,t),p),C.l,A.h("A sketch, not a lab.",p,p,p,p,A.k(p,p,j,p,p,p,p,p,n,p,p,14,p,p,C.B,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),C.a8,A.h("Not a blood test.",p,p,p,p,A.k(p,p,j,p,p,p,p,p,n,p,p,14,p,p,C.E,p,1.35,!0,p,0,p,p,p,p,p,p),p,p)],w)
if(!A.MM(m.d)){t=m.d.c?"A teal estimate stays off until a pattern is saved.":"Example. Save a period date to place this sketch on your cycle."
u.push(new A.aj(C.iK,A.h(t,p,p,p,p,A.k(p,p,j,p,p,p,p,p,n,p,p,14,p,p,C.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))}else u.push(new A.aj(C.iK,A.h(A.a6O(m.d,m.c.$0()).w+" "+C.b.aP(A.b_c(A.a6O(m.d,m.c.$0()).w),", ")+". These are not measurements. Estimate. Not contraception.",p,p,p,p,A.k(p,p,j,p,p,p,p,p,n,p,p,14,p,p,C.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))
u.push(C.l)
u.push(A.bO(C.N,A.b([new B.ti(l.w,"Estrogen",p),new B.ti(l.y,"Progesterone",p),new B.ti(l.Q,"Testosterone",p),new B.ti(l.z,"Cortisol",p)],w),C.T,6,14))
u=A.a6(u,C.t,p,C.i,C.j)
t=!h
if(t&&q.d==null)s="Not enough information yet"
else{s=x.b
r=""+x.a
s=h?"Textbook day "+r+" \xb7 "+A.vG(s):"Textbook day "+r+" \xb7 "+A.vG(s)}r=l.d
j=A.b([D.OF,C.a8,v,C.S,new A.bT(u,C.M,20,p,p,p),C.aD,A.h(s,p,p,p,p,A.k(p,p,j,p,p,p,p,p,o,p,p,28,p,p,C.y,p,1.05,!0,p,-0.7,p,p,p,p,p,p),p,p),C.l,A.h(x.f,p,p,p,p,A.k(p,p,r,p,p,p,p,p,n,p,p,14.5,p,p,C.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p)],w)
if(!t||q.d!=null)C.b.J(j,A.b([C.aD,q.TX(x.d),C.S,A.h("Typical associations",p,p,p,p,A.k(p,p,r,p,p,p,p,p,n,p,p,13,p,p,C.E,p,1.35,!0,p,0.5,p,p,p,p,p,p),p,p),C.l,q.TX(x.e)],w))
j.push(C.S)
j.push(A.h("Educational model. Not a diagnosis, a lab, or a reason to start or stop medication.",p,p,p,p,A.k(p,p,l.e,p,p,p,p,p,n,p,p,12.5,p,p,C.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p))
return A.fT(p,C.C,A.fg(!1,A.et(A.b([A.cw(new A.da(D.Gp,A.a6(j,C.t,p,C.i,C.j),p),p,p)],w),p,p,C.c1,C.h0,p,p,C.ab),C.a5,!0))},
TX(d){var x=this.c
x.toString
return A.aPW(new B.aK7(d,A.E(x).ax.a===C.p?C.w:C.v))}}
B.I0.prototype={
a2(){return new B.XC(null,null)}}
B.XC.prototype={
az(){var x,w=this
w.aO()
x=A.bS(null,D.M_,null,null,w)
w.d!==$&&A.bb()
w.d=x
$.ac.ok$.push(new B.axL(w))},
l(){var x=this.d
x===$&&A.c()
x.l()
this.a8S()},
B(d){var x=this.d
x===$&&A.c()
return A.fL(x,new B.axK(this),this.a.c)}}
B.M_.prototype={
l(){var x=this,w=x.ba$
if(w!=null)w.N(0,x.gf5())
x.ba$=null
x.aq()},
bG(){this.ci()
this.c7()
this.f6()}}
B.Sl.prototype={}
B.a_6.prototype={
aE(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.y
if(l==null)l=0
x=new B.aD5(m,e,d)
w=new B.aD7()
v=l/e.a
u=m.d
t=u==null?null:A.A(u,0,1)
if(t!=null){s=v>0?t+w.$2(t,v):0
if(s<1)x.$3$color$endFraction$startFraction(m.b,1,s)
w=m.x
if(w!=null&&w>0)new B.aD6(m,e,d).$0()
if(t>0)x.$3$color$endFraction$startFraction(m.c,t,0)
return}u=m.e
r=D.QV.ab(0,u)
q=D.QN.ab(0,u)
p=D.QM.ab(0,u)
o=D.QL.ab(0,u)
if(r<1-v){s=r>0?r+w.$2(r,v):0
x.$3$color$endFraction$startFraction(m.b,1,s)}if(r-q>0)x.$3$color$endFraction$startFraction(m.c,r,q)
if(q>v){s=p>0?p+w.$2(p,v):0
n=q<1?q-w.$2(1-q,v):1
x.$3$color$endFraction$startFraction(m.b,n,s)}if(p-o>0)x.$3$color$endFraction$startFraction(m.c,p,o)
if(o>v){n=o<1?o-w.$2(1-o,v):1
x.$3$color$endFraction$startFraction(m.b,n,0)}},
d6(d){var x=this
return!d.b.j(0,x.b)||!d.c.j(0,x.c)||d.d!=x.d||d.e!==x.e||d.f!==x.f||!J.e(d.r,x.r)||!J.e(d.w,x.w)||d.x!=x.x||d.y!=x.y}}
B.Dz.prototype={
a2(){return new B.a_7(null,null)}}
B.a_7.prototype={
az(){var x,w=this
w.aO()
x=A.bS(null,D.LP,null,null,w)
w.d!==$&&A.bb()
w.d=x
w.Xc()},
aQ(d){this.b6(d)
this.Xc()},
l(){var x=this.d
x===$&&A.c()
x.l()
this.a91()},
gHz(){var x,w=this
w.a.toString
w.c.E9(y.o)
w.c.KM(y.C)
x=w.d
x===$&&A.c()
return x},
Xc(){var x,w=this,v=w.a.c
A.A(v,0,1)
x=!1
if(x){v=w.d
v===$&&A.c()
v.Mv(0)}else{A.A(v,0,1)
v=w.d
v===$&&A.c()
v=v.r
v=v!=null&&v.a!=null
if(v){v=w.d
v===$&&A.c()
v.fF(0)}}},
Q7(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.b7E(d)
p.a.toString
A.E(d)
switch(!0){case!0:x=new B.aD4(d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
break
case!1:x=new B.aD3(d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
break
default:x=o}w=p.a
w.toString
w=w.d
v=w==null?n.b:w
if(v==null)v=x.gtf()
u=p.a.y
t=n.f
if(t==null)t=x.f
w=p.a
w.toString
x.ge5(x)
x=p.a
s=x.c
r=A.A(s,0,1)
w=A.eC(o,o,o,new B.a_6(v,w.e,r,e,f,t,o,o,o,o),C.U)
if(t!=null)A.A(s,0,1)
q=x.w
s=A.A(s,0,1)
q=""+C.d.aG(s*100)
x=x.r
return A.bB(o,o,new A.da(new A.ak(1/0,1/0,u,1/0),w,o),!1,o,o,o,!1,o,o,o,o,o,o,o,x,o,o,"100",o,"0",o,o,o,o,o,o,o,o,o,o,o,C.bXS,o,o,o,o,o,o,o,o,o,C.I,q)},
B(d){var x,w=this,v=d.K(y.n).w
A.A(w.a.c,0,1)
x=w.gHz().x
x===$&&A.c()
return w.Q7(d,x,v)
return A.fL(w.gHz(),new B.aD8(w,v),null)}}
B.aD3.prototype={
gvd(){var x,w=this,v=w.CW
if(v===$){x=A.E(w.ch)
w.CW!==$&&A.aV()
v=w.CW=x.ax}return v},
ge5(d){return this.gvd().b},
gtf(){var x=this.gvd(),w=x.au
return w==null?x.k2:w},
gwW(){return 4}}
B.aD4.prototype={
gvd(){var x,w=this,v=w.CW
if(v===$){x=A.E(w.ch)
w.CW!==$&&A.aV()
v=w.CW=x.ax}return v},
ge5(d){return this.gvd().b},
gtf(){var x=this.gvd(),w=x.Q
return w==null?x.y:w},
gwW(){return 4}}
B.M8.prototype={
l(){var x=this,w=x.ba$
if(w!=null)w.N(0,x.gf5())
x.ba$=null
x.aq()},
bG(){this.ci()
this.c7()
this.f6()}}
var z=a.updateTypes(["yy(n,n,I)"])
B.aMu.prototype={
$2(d,e){return C.k.bc(e.b,d.b)},
$S:46}
B.aMv.prototype={
$3(d,e,f){return new B.yy(d,"Sketch \xb7 "+e,f)},
$S:z+0}
B.aK9.prototype={
$1(d){var x=this.a
return x.R(new B.aK8(x,d))},
$S:13}
B.aK8.prototype={
$0(){return this.a.d=this.b+1},
$S:0}
B.aK7.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.b,k=l>640?4:2,j=(l-(k-1)*10)/k
l=y.u
x=A.b([],l)
for(w=this.a,v=w.length,u=this.b,t=u.r,s=u.w,r=u.c,u=u.d,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=A.h(p.a,m,m,m,m,new A.q(!0,u,m,"Outfit",m,m,12,C.f,m,0,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)
n=new A.aD(99,99)
x.push(new A.ci(j,m,new A.bT(A.a6(A.b([o,C.a1,A.h(p.b,m,m,m,m,new A.q(!0,r,m,"Fraunces",m,m,22,C.y,m,-0.7,m,m,1.05,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),C.l,new A.Bu(new A.bW(n,n,n,n),new B.Dz(4,C.d.aS(p.c,0,1),t,s,m,m,m,m),m)],l),C.t,m,C.i,C.j),C.h_,20,m,m,m),m))}return A.bO(C.N,x,C.T,10,10)},
$S:651}
B.axL.prototype={
$1(d){var x=this.a,w=x.c
if(w==null)return
w=A.aU(w,C.b1,y.x).w
x=x.d
if(w.ax){x===$&&A.c()
x.sp(0,1)}else{x===$&&A.c()
x.by(0)}},
$S:3}
B.axK.prototype={
$2(d,e){var x,w=this.a.d
w===$&&A.c()
w=w.x
w===$&&A.c()
if(w<=0)x=0.01
else x=w
return A.O_(new A.d8(C.b2,x,null,e,null),C.A)},
$S:231}
B.aD5.prototype={
$3$color$endFraction$startFraction(d,e,f){var x,w,v,u,t,s,r,q,p
if(e-f<=0)return
x=this.a
w=x.f
v=w===C.a9
u=v?f:1-e
t=this.b
s=t.a
r=v?e:1-f
q=new A.C(u*s,0,r*s,t.b)
$.a7()
p=A.ax()
p.r=d.gp(d)
x=x.r
u=this.c
if(x!=null)u.du(x.a7(w).dd(q),p)
else u.fs(q,p)},
$S:652}
B.aD6.prototype={
$0(){var x,w,v=this.b,u=v.b/2,t=this.a,s=t.x
s.toString
x=Math.min(s,u)
$.a7()
w=A.ax()
s=t.w
w.r=s.gp(s)
switch(t.f.a){case 0:v=new A.i(u,u)
break
case 1:v=new A.i(v.a-u,u)
break
default:v=null}this.c.cE(v,x,w)},
$S:0}
B.aD7.prototype={
$2(d,e){return e*A.A(d,0,0.01)/0.01},
$S:128}
B.aD8.prototype={
$2(d,e){var x=this.a,w=x.gHz().x
w===$&&A.c()
return x.Q7(d,w,this.b)},
$S:66};(function aliases(){var x=B.M_.prototype
x.a8S=x.l
x=B.M8.prototype
x.a91=x.l})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.ti,A.a_)
v(A.wk,[B.aMu,B.aK7,B.axK,B.aD7,B.aD8])
v(A.jx,[B.aMv,B.aK9,B.axL,B.aD5])
v(A.Z,[B.yy,B.asx])
v(A.R,[B.GV,B.I0,B.Sl])
v(A.X,[B.a4D,B.M_,B.M8])
v(A.oF,[B.aK8,B.aD6])
w(B.XC,B.M_)
w(B.a_6,A.wv)
w(B.Dz,B.Sl)
w(B.a_7,B.M8)
v(A.xE,[B.aD3,B.aD4])
x(B.M_,A.f0)
x(B.M8,A.f0)})()
A.a4J(b.typeUniverse,JSON.parse('{"ti":{"a_":[],"f":[]},"GV":{"R":[],"f":[]},"I0":{"R":[],"f":[]},"a4D":{"X":["GV"]},"XC":{"X":["I0"]},"Dz":{"R":[],"f":[]},"Sl":{"R":[],"f":[]},"a_6":{"an":[]},"a_7":{"X":["Dz"]},"b7B":{"dy":[],"br":[],"bf":[],"f":[]}}'))
var y={n:A.ao("hL"),a:A.ao("n4"),B:A.ao("x<yy>"),u:A.ao("x<f>"),x:A.ao("hT"),o:A.ao("b7B"),w:A.ao("n"),C:A.ao("uP"),e:A.ao("u")};(function constants(){D.Gp=new A.ak(0,860,0,1/0)
D.LP=new A.b2(18e5)
D.M_=new A.b2(8e5)
D.OF=new A.n8("Hormone twin",null)
D.KO=new A.e5(0.1,0,0.45,1)
D.QL=new A.hu(0.7038888888888889,1,D.KO)
D.KQ=new A.e5(0,0,0.65,1)
D.QM=new A.hu(0.5555555555555556,0.8705555555555555,D.KQ)
D.KP=new A.e5(0.4,0,1,1)
D.QN=new A.hu(0.185,0.6016666666666667,D.KP)
D.KS=new A.e5(0.2,0,0.8,1)
D.QV=new A.hu(0,0.4166666666666667,D.KS)})()};
(a=>{a["D/PEbUgep5gZHm1LEutBKXSMFOQ="]=a.current})($__dart_deferred_initializers__);