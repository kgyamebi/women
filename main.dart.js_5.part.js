((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={t6:function t6(d,e,f){this.c=d
this.d=e
this.a=f},
qL(d){if(d<0.22)return"Quiet"
if(d<0.42)return"Low"
if(d<0.62)return"Steady"
if(d<0.8)return"Rising"
return"High"},
bdo(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.d
if(a2<15)a2=28
x=B.k.b5(a4,1,a2)
w=A.aNl(x,a2,B.k.b5(a3.e,2,8))
v=A.aZI(x,a2)
if(w===B.bn)u=0.84
else u=w===B.cl?0.24:0.46
A:{t=B.cl!==w
if(!t||B.bT===w){s=0.82
break A}if(B.fQ===w||B.fR===w){s=0.58
break A}if(B.bS===w||B.bn===w){s=0.34
break A}s=null}r=B.d.b5(0.5+A.aMs(w),0,1)
q=A.Mr(w)
B:{if("High"===q){p=0.28
break B}if("Moderate"===q){p=0.5
break B}p=0.78
break B}C:{if(!t||B.bT===w){t=0.8
break C}if(B.fQ===w||B.fR===w){t=0.62
break C}if(B.bS===w){t=0.36
break C}if(B.bn===w){t=0.4
break C}t=null}o=A.y(y.w,y.e)
n=a3.c
if(n)for(m=a3.dx,l=m.length,k=0;k<l;++k){j=m[k]
i=A.dy(j.a)
if(i==null||A.eb(a3,i).c!==w)continue
for(h=j.f,g=h.length,f=0;f<h.length;h.length===g||(0,A.v)(h),++f){e=h[f]
d=o.h(0,e)
o.n(0,e,(d==null?0:d)+1)}}a0=n?"These are textbook words, not your hormone levels.":"No period date is saved. These are textbook words, not your hormone levels."
if(o.a!==0){n=o.$ti.i("d4<1,2>")
a1=A.I(new A.d4(o,n),n.i("r.E"))
B.b.dz(a1,new C.aM0())
n=B.b.gS(a1)
m=B.b.gS(a1)
l=B.b.gS(a1).b===1?"time":"times"
a0=a0+" In this phase you have logged "+n.a+" "+m.b+" "+l+". That is a pattern, not a diagnosis."}n=new C.aM1()
m=v.a
l=v.b
h=v.c
g=v.d
d=y.B
return new C.as7(x,w,A.a([n.$3("Estrogen",C.qL(m),m),n.$3("Progesterone",C.qL(l),l),n.$3("Testosterone",C.qL(h),h),n.$3("Cortisol",C.qL(g),g)],d),A.a([n.$3("Cravings",C.qL(u),u),n.$3("Mood",C.qL(s),s),n.$3("Energy",C.qL(r),r),n.$3("Sleep quality",C.qL(p),p),n.$3("Recovery",C.qL(t),t)],d),a0)},
aM0:function aM0(){},
aM1:function aM1(){},
ye:function ye(d,e,f){this.a=d
this.b=e
this.c=f},
as7:function as7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h},
b9_(){return new C.GF(null)},
GF:function GF(d){this.a=d},
a4h:function a4h(){this.c=this.a=this.d=null},
aJC:function aJC(d){this.a=d},
aJB:function aJB(d,e){this.a=d
this.b=e},
aJA:function aJA(d,e){this.a=d
this.b=e},
HK:function HK(d,e){this.c=d
this.a=e},
Xf:function Xf(d,e){var _=this
_.d=$
_.dD$=d
_.bj$=e
_.c=_.a=null},
axl:function axl(d){this.a=d},
axk:function axk(d){this.a=d},
LH:function LH(){}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[5],C)
D=c[9]
C.t6.prototype={
B(d){var x=null,w=A.bE(x,x,B.x,x,x,new A.aK(this.c,x,x,x,x,x,B.aK),x,8,x,x,x,x,x,8)
return A.aV(A.a([w,B.jV,A.f(this.d,x,x,x,x,A.m(x,x,(A.D(d).ax.a===B.q?B.w:B.v).d,x,x,x,x,x,"Outfit",x,x,12,x,x,B.f,x,1.35,!0,x,0,x,x,x,x,x,x),x,x)],y.u),B.p,B.i,B.aL,0)}}
C.ye.prototype={}
C.as7.prototype={}
C.GF.prototype={
a2(){return new C.a4h()}}
C.a4h.prototype={
B(d){var x,w,v,u,t,s,r,q=this,p=null,o="Outfit",n=d.K(y.a).f,m=A.D(d).ax.a===B.q?B.w:B.v,l=A.fG(n.d,n.c.$0()).Q,k=n.d,j=k.r||k.x==="menopause",i=k.c||j,h=q.d
if(h==null)h=i?l.a:1
x=C.bdo(k,h)
k=m.c
w=A.f("A sketch of a cycle",p,p,p,p,A.bn(30,k,1.08,B.y),p,p)
v=A.aZH(l.b)
u=i?l.a-1:-1
t=q.d==null?p:h-1
s=y.u
u=A.a([new C.HK(A.aUn(!1,240,j?p:new C.aJC(q),t,v,u),p),B.l,A.f("A sketch, not a lab.",p,p,p,p,A.m(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.G,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),B.a8,A.f("Not a blood test.",p,p,p,p,A.m(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.z,p,1.35,!0,p,0,p,p,p,p,p,p),p,p)],s)
if(!A.A2(n.d)){v=n.d.c?"A teal estimate stays off until a pattern is saved.":"Example. Save a period date to place this sketch on your cycle."
u.push(new A.ah(B.iI,A.f(v,p,p,p,p,A.m(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))}else u.push(new A.ah(B.iI,A.f(A.a6s(n.d,n.c.$0()).w+" "+B.b.aP(A.aZG(A.a6s(n.d,n.c.$0()).w),", ")+". These are not measurements. Estimate. Not contraception.",p,p,p,p,A.m(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))
u.push(B.l)
u.push(A.bP(B.O,A.a([new C.t6(m.w,"Estrogen",p),new C.t6(m.y,"Progesterone",p),new C.t6(m.Q,"Testosterone",p),new C.t6(m.z,"Cortisol",p)],s),B.S,6,14))
v=A.a_(u,B.t,p,B.i,B.j)
u=!i
if(u&&q.d==null)t="Not enough information yet"
else{t=x.b
r=""+x.a
t=i?"Textbook day "+r+" \xb7 "+A.vp(t):"Textbook day "+r+" \xb7 "+A.vp(t)}r=m.d
k=A.a([D.NN,B.a8,w,B.R,new A.bH(v,B.N,26,p,p,p),B.ay,A.f(t,p,p,p,p,A.bn(28,k,1.08,B.y),p,p),B.l,A.f(x.f,p,p,p,p,A.m(p,p,r,p,p,p,p,p,o,p,p,14.5,p,p,B.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p)],s)
if(!u||q.d!=null)B.b.J(k,A.a([B.ay,q.TM(x.d),B.R,A.f("Typical associations",p,p,p,p,A.m(p,p,r,p,p,p,p,p,o,p,p,13,p,p,B.z,p,1.35,!0,p,0.5,p,p,p,p,p,p),p,p),B.l,q.TM(x.e)],s))
k.push(B.R)
k.push(A.f("Educational model. Not a diagnosis, a lab, or a reason to start or stop medication.",p,p,p,p,A.m(p,p,m.e,p,p,p,p,p,o,p,p,12.5,p,p,B.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p))
return A.fP(p,B.B,A.f9(!1,A.ez(A.a([A.cs(new A.d9(D.FX,A.a_(k,B.t,p,B.i,B.j),p),p,p)],s),p,p,B.c3,B.h1,p,p,B.aa),B.a4,!0))},
TM(d){var x=this.c
x.toString
return A.Qo(new C.aJA(d,A.D(x).ax.a===B.q?B.w:B.v))}}
C.HK.prototype={
a2(){return new C.Xf(null,null)}}
C.Xf.prototype={
az(){var x,w=this
w.aO()
x=A.bU(null,D.Li,null,null,w)
w.d!==$&&A.ba()
w.d=x
$.aa.ok$.push(new C.axl(w))},
l(){var x=this.d
x===$&&A.b()
x.l()
this.a8M()},
B(d){var x=this.d
x===$&&A.b()
return A.fZ(x,new C.axk(this),this.a.c)}}
C.LH.prototype={
l(){var x=this,w=x.bj$
if(w!=null)w.N(0,x.gfl())
x.bj$=null
x.aq()},
bH(){this.cm()
this.cc()
this.fm()}}
var z=a.updateTypes(["ye(l,l,J)"])
C.aM0.prototype={
$2(d,e){return B.k.bd(e.b,d.b)},
$S:46}
C.aM1.prototype={
$3(d,e,f){return new C.ye(d,"Sketch \xb7 "+e,f)},
$S:z+0}
C.aJC.prototype={
$1(d){var x=this.a
return x.R(new C.aJB(x,d))},
$S:12}
C.aJB.prototype={
$0(){return this.a.d=this.b+1},
$S:0}
C.aJA.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.b,k=l>640?4:2,j=(l-(k-1)*10)/k
l=y.u
x=A.a([],l)
for(w=this.a,v=w.length,u=this.b,t=u.r,s=u.w,r=u.c,u=u.d,q=0;q<w.length;w.length===v||(0,A.v)(w),++q){p=w[q]
o=A.f(p.a,m,m,m,m,new A.o(!0,u,m,"Outfit",m,m,12,B.f,m,0,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)
n=new A.aw(99,99)
x.push(new A.cc(j,m,new A.bH(A.a_(A.a([o,B.V,A.f(p.b,m,m,m,m,new A.o(!0,r,m,"Fraunces",m,m,22,B.y,m,-0.45,m,m,1.08,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.l,new A.Bc(new A.bQ(n,n,n,n),A.aUR(t,s,4,B.d.b5(p.c,0,1)),m)],l),B.t,m,B.i,B.j),B.h0,20,m,m,m),m))}return A.bP(B.O,x,B.S,10,10)},
$S:648}
C.axl.prototype={
$1(d){var x=this.a,w=x.c
if(w==null)return
w=A.aT(w,B.b1,y.x).w
x=x.d
if(w.ax){x===$&&A.b()
x.sq(0,1)}else{x===$&&A.b()
x.bx(0)}},
$S:3}
C.axk.prototype={
$2(d,e){var x,w=this.a.d
w===$&&A.b()
w=w.x
w===$&&A.b()
if(w<=0)x=0.01
else x=w
return A.NF(new A.di(B.b2,x,null,e,null),B.C)},
$S:221};(function aliases(){var x=C.LH.prototype
x.a8M=x.l})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.t6,A.Z)
v(A.w2,[C.aM0,C.aJA,C.axk])
v(A.jp,[C.aM1,C.aJC,C.axl])
v(A.Y,[C.ye,C.as7])
v(A.Q,[C.GF,C.HK])
v(A.W,[C.a4h,C.LH])
w(C.aJB,A.ox)
w(C.Xf,C.LH)
x(C.LH,A.fa)})()
A.a4n(b.typeUniverse,JSON.parse('{"t6":{"Z":[],"e":[]},"GF":{"Q":[],"e":[]},"HK":{"Q":[],"e":[]},"a4h":{"W":["GF"]},"Xf":{"W":["HK"]}}'))
var y={a:A.ar("mX"),B:A.ar("x<ye>"),u:A.ar("x<e>"),x:A.ar("hP"),w:A.ar("l"),e:A.ar("t")};(function constants(){D.FX=new A.aj(0,860,0,1/0)
D.Li=new A.b5(8e5)
D.NN=new A.lB("Hormone twin",null)})()};
(a=>{a["qra5isFM28M8Gtc49TkYb7bwgJA="]=a.current})($__dart_deferred_initializers__);