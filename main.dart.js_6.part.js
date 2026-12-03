((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,C={tk:function tk(d,e,f){this.c=d
this.d=e
this.a=f},
qX(d){if(d<0.22)return"Quiet"
if(d<0.42)return"Low"
if(d<0.62)return"Steady"
if(d<0.8)return"Rising"
return"High"},
bej(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.d
if(a2<15)a2=28
x=B.k.aS(a4,1,a2)
w=A.aO1(x,a2,B.k.aS(a3.e,2,8))
v=A.b_s(x,a2)
if(w===B.bp)u=0.84
else u=w===B.co?0.24:0.46
A:{t=B.co!==w
if(!t||B.bV===w){s=0.82
break A}if(B.fV===w||B.fW===w){s=0.58
break A}if(B.bU===w||B.bp===w){s=0.34
break A}s=null}r=B.d.aS(0.5+A.aN9(w),0,1)
q=A.MP(w)
B:{if("High"===q){p=0.28
break B}if("Moderate"===q){p=0.5
break B}p=0.78
break B}C:{if(!t||B.bV===w){t=0.8
break C}if(B.fV===w||B.fW===w){t=0.62
break C}if(B.bU===w){t=0.36
break C}if(B.bp===w){t=0.4
break C}t=null}o=A.z(y.w,y.e)
n=a3.c
if(n)for(m=a3.dx,l=m.length,k=0;k<l;++k){j=m[k]
i=A.dB(j.a)
if(i==null||A.eg(a3,i).c!==w)continue
for(h=j.f,g=h.length,f=0;f<h.length;h.length===g||(0,A.w)(h),++f){e=h[f]
d=o.h(0,e)
o.n(0,e,(d==null?0:d)+1)}}a0=n?"These are textbook words, not your hormone levels.":"No period date is saved. These are textbook words, not your hormone levels."
if(o.a!==0){n=o.$ti.i("d7<1,2>")
a1=A.K(new A.d7(o,n),n.i("t.E"))
B.b.dB(a1,new C.aMI())
n=B.b.gS(a1)
m=B.b.gS(a1)
l=B.b.gS(a1).b===1?"time":"times"
a0=a0+" In this phase you have logged "+n.a+" "+m.b+" "+l+". That is a pattern, not a diagnosis."}n=new C.aMJ()
m=v.a
l=v.b
h=v.c
g=v.d
d=y.B
return new C.asH(x,w,A.b([n.$3("Estrogen",C.qX(m),m),n.$3("Progesterone",C.qX(l),l),n.$3("Testosterone",C.qX(h),h),n.$3("Cortisol",C.qX(g),g)],d),A.b([n.$3("Cravings",C.qX(u),u),n.$3("Mood",C.qX(s),s),n.$3("Energy",C.qX(r),r),n.$3("Sleep quality",C.qX(p),p),n.$3("Recovery",C.qX(t),t)],d),a0)},
aMI:function aMI(){},
aMJ:function aMJ(){},
yy:function yy(d,e,f){this.a=d
this.b=e
this.c=f},
asH:function asH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h},
b9Q(){return new C.GZ(null)},
GZ:function GZ(d){this.a=d},
a4K:function a4K(){this.c=this.a=this.d=null},
aKj:function aKj(d){this.a=d},
aKi:function aKi(d,e){this.a=d
this.b=e},
aKh:function aKh(d,e){this.a=d
this.b=e},
I4:function I4(d,e){this.c=d
this.a=e},
XG:function XG(d,e){var _=this
_.d=$
_.dw$=d
_.bc$=e
_.c=_.a=null},
axV:function axV(d){this.a=d},
axU:function axU(d){this.a=d},
M3:function M3(){}},D
A=c[0]
B=c[2]
E=c[9]
C=a.updateHolder(c[5],C)
D=c[10]
C.tk.prototype={
A(d){var x=null,w=A.bF(x,x,B.x,x,x,new A.aP(this.c,x,x,x,x,x,B.aO),x,8,x,x,x,x,x,8)
return A.aS(A.b([w,B.k3,A.i(this.d,x,x,x,x,A.o(x,x,(A.E(d).ax.a===B.q?B.w:B.v).d,x,x,x,x,x,"Outfit",x,x,12,x,x,B.f,x,1.35,!0,x,0,x,x,x,x,x,x),x,x)],y.u),B.p,B.i,B.aL,0)}}
C.yy.prototype={}
C.asH.prototype={}
C.GZ.prototype={
a2(){return new C.a4K()}}
C.a4K.prototype={
A(d){var x,w,v,u,t,s,r,q=this,p=null,o="Outfit",n=d.K(y.a).f,m=A.E(d).ax.a===B.q?B.w:B.v,l=A.fM(n.d,n.c.$0()).Q,k=n.d,j=k.r||k.x==="menopause",i=k.c||j,h=q.d
if(h==null)h=i?l.a:1
x=C.bej(k,h)
k=m.c
w=y.u
v=A.aS(A.b([A.bp(A.i("A sketch of a cycle",p,p,p,p,A.bq(30,k,1.08,B.y),p,p),1),B.aV,E.r2],w),B.p,B.i,B.j,0)
u=A.b_r(l.b)
t=i?l.a-1:-1
s=q.d==null?p:h-1
u=A.b([new C.I4(A.aV4(!1,240,j?p:new C.aKj(q),s,u,t),p),B.l,A.i("A sketch, not a lab.",p,p,p,p,A.o(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.G,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),B.a8,A.i("Not a blood test.",p,p,p,p,A.o(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.z,p,1.35,!0,p,0,p,p,p,p,p,p),p,p)],w)
if(!A.Al(n.d)){t=n.d.c?"A teal estimate stays off until a pattern is saved.":"Example. Save a period date to place this sketch on your cycle."
u.push(new A.ai(B.iP,A.i(t,p,p,p,p,A.o(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))}else u.push(new A.ai(B.iP,A.i(A.a6W(n.d,n.c.$0()).w+" "+B.b.aP(A.b_q(A.a6W(n.d,n.c.$0()).w),", ")+". These are not measurements. Estimate. Not contraception.",p,p,p,p,A.o(p,p,k,p,p,p,p,p,o,p,p,14,p,p,B.f,p,1.35,!0,p,0,p,p,p,p,p,p),p,p),p))
u.push(B.l)
u.push(A.bR(B.P,A.b([new C.tk(m.w,"Estrogen",p),new C.tk(m.y,"Progesterone",p),new C.tk(m.Q,"Testosterone",p),new C.tk(m.z,"Cortisol",p)],w),B.U,6,14))
u=A.a0(u,B.t,p,B.i,B.j)
t=!i
if(t&&q.d==null)s="Not enough information yet"
else{s=x.b
r=""+x.a
s=i?"Textbook day "+r+" \xb7 "+A.vI(s):"Textbook day "+r+" \xb7 "+A.vI(s)}r=m.d
k=A.b([D.P5,B.a8,v,B.R,new A.bJ(u,B.O,26,p,p,p),B.ax,A.i(s,p,p,p,p,A.bq(28,k,1.08,B.y),p,p),B.l,A.i(x.f,p,p,p,p,A.o(p,p,r,p,p,p,p,p,o,p,p,14.5,p,p,B.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p)],w)
if(!t||q.d!=null)B.b.J(k,A.b([B.ax,q.U_(x.d),B.R,A.i("Typical associations",p,p,p,p,A.o(p,p,r,p,p,p,p,p,o,p,p,13,p,p,B.z,p,1.35,!0,p,0.5,p,p,p,p,p,p),p,p),B.l,q.U_(x.e)],w))
k.push(B.R)
k.push(A.i("Educational model. Not a diagnosis, a lab, or a reason to start or stop medication.",p,p,p,p,A.o(p,p,m.e,p,p,p,p,p,o,p,p,12.5,p,p,B.f,p,1.4,!0,p,0,p,p,p,p,p,p),p,p))
return A.fW(p,B.B,A.fh(!1,A.eG(A.b([A.cx(new A.dd(D.GD,A.a0(k,B.t,p,B.i,B.j),p),p,p)],w),p,p,B.c6,B.h6,p,p,B.aa),B.a4,!0))},
U_(d){var x=this.c
x.toString
return A.QM(new C.aKh(d,A.E(x).ax.a===B.q?B.w:B.v))}}
C.I4.prototype={
a2(){return new C.XG(null,null)}}
C.XG.prototype={
az(){var x,w=this
w.aO()
x=A.bV(null,D.Mo,null,null,w)
w.d!==$&&A.bd()
w.d=x
$.ac.ok$.push(new C.axV(w))},
l(){var x=this.d
x===$&&A.c()
x.l()
this.a8U()},
A(d){var x=this.d
x===$&&A.c()
return A.fO(x,new C.axU(this),this.a.c)}}
C.M3.prototype={
l(){var x=this,w=x.bc$
if(w!=null)w.N(0,x.gf5())
x.bc$=null
x.aq()},
bH(){this.cj()
this.c7()
this.f6()}}
var z=a.updateTypes(["yy(m,m,I)"])
C.aMI.prototype={
$2(d,e){return B.k.be(e.b,d.b)},
$S:45}
C.aMJ.prototype={
$3(d,e,f){return new C.yy(d,"Sketch \xb7 "+e,f)},
$S:z+0}
C.aKj.prototype={
$1(d){var x=this.a
return x.R(new C.aKi(x,d))},
$S:12}
C.aKi.prototype={
$0(){return this.a.d=this.b+1},
$S:0}
C.aKh.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.b,k=l>640?4:2,j=(l-(k-1)*10)/k
l=y.u
x=A.b([],l)
for(w=this.a,v=w.length,u=this.b,t=u.r,s=u.w,r=u.c,u=u.d,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=A.i(p.a,m,m,m,m,new A.p(!0,u,m,"Outfit",m,m,12,B.f,m,0,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)
n=new A.ay(99,99)
x.push(new A.cd(j,m,new A.bJ(A.a0(A.b([o,B.W,A.i(p.b,m,m,m,m,new A.p(!0,r,m,"Fraunces",m,m,22,B.y,m,-0.45,m,m,1.08,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m),B.l,new A.Bv(new A.bS(n,n,n,n),A.aVy(t,s,4,B.d.aS(p.c,0,1)),m)],l),B.t,m,B.i,B.j),B.h5,20,m,m,m),m))}return A.bR(B.P,x,B.U,10,10)},
$S:654}
C.axV.prototype={
$1(d){var x=this.a,w=x.c
if(w==null)return
w=A.aV(w,B.b3,y.x).w
x=x.d
if(w.ax){x===$&&A.c()
x.sp(0,1)}else{x===$&&A.c()
x.by(0)}},
$S:3}
C.axU.prototype={
$2(d,e){var x,w=this.a.d
w===$&&A.c()
w=w.x
w===$&&A.c()
if(w<=0)x=0.01
else x=w
return A.O2(new A.db(B.b4,x,null,e,null),B.C)},
$S:230};(function aliases(){var x=C.M3.prototype
x.a8U=x.l})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.tk,A.a_)
v(A.wl,[C.aMI,C.aKh,C.axU])
v(A.jy,[C.aMJ,C.aKj,C.axV])
v(A.Z,[C.yy,C.asH])
v(A.R,[C.GZ,C.I4])
v(A.X,[C.a4K,C.M3])
w(C.aKi,A.oH)
w(C.XG,C.M3)
x(C.M3,A.f1)})()
A.a4Q(b.typeUniverse,JSON.parse('{"tk":{"a_":[],"f":[]},"GZ":{"R":[],"f":[]},"I4":{"R":[],"f":[]},"a4K":{"X":["GZ"]},"XG":{"X":["I4"]}}'))
var y={a:A.aq("n8"),B:A.aq("x<yy>"),u:A.aq("x<f>"),x:A.aq("hU"),w:A.aq("m"),e:A.aq("u")};(function constants(){D.GD=new A.ak(0,860,0,1/0)
D.Mo=new A.b3(8e5)
D.P5=new A.lM("Hormone twin",null)})()};
(a=>{a["eRw3nrgxTNWIqAYb/karQ9CfY3M="]=a.current})($__dart_deferred_initializers__);