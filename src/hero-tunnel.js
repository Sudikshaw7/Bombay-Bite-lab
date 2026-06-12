(function() {
// ====================== 3D ENGINE ======================
function project3D(x,y,z,vars){
	var p,d;
	x-=vars.camX; y-=vars.camY; z-=vars.camZ;
	p=Math.atan2(x,z); d=Math.sqrt(x*x+z*z);
	x=Math.sin(p-vars.yaw)*d; z=Math.cos(p-vars.yaw)*d;
	p=Math.atan2(y,z); d=Math.sqrt(y*y+z*z);
	y=Math.sin(p-vars.pitch)*d; z=Math.cos(p-vars.pitch)*d;
	var rx1=-9,ry1=1,rx2=9,ry2=1,rx3=0,ry3=0,rx4=x,ry4=z;
	var uc=(ry4-ry3)*(rx2-rx1)-(rx4-rx3)*(ry2-ry1);
	var ua=((rx4-rx3)*(ry1-ry3)-(ry4-ry3)*(rx1-rx3))/uc;
	var ub=((rx2-rx1)*(ry1-ry3)-(ry2-ry1)*(rx1-rx3))/uc;
	if(!z)z=1e-9;
	if(ua>0&&ua<1&&ub>0&&ub<1){
		return {x:vars.cx+(rx1+ua*(rx2-rx1))*vars.scale, y:vars.cy+y/z*vars.scale, d:(x*x+y*y+z*z)};
	}
	return {d:-1};
}

function segVert(x,y,z){this.x=x;this.y=y;this.z=z;}
function Seg(x1,y1,z1,x2,y2,z2){this.a=new segVert(x1,y1,z1);this.b=new segVert(x2,y2,z2);}

function elevation(x,y,z){
	var d=Math.sqrt(x*x+y*y+z*z);
	if(d&&z/d>=-1&&z/d<=1)return Math.acos(z/d);
	return 1e-8;
}

function colorString(arr){
	var r=Math.min(15,Math.max(0,parseInt(arr[0])));
	var g=Math.min(15,Math.max(0,parseInt(arr[1])));
	var b=Math.min(15,Math.max(0,parseInt(arr[2])));
	return "#"+r.toString(16)+g.toString(16)+b.toString(16);
}

function interpolateColors(a,b,t){
	var w2=t,w1=1-w2;
	return [w1*a[0]+w2*b[0],w1*a[1]+w2*b[1],w1*a[2]+w2*b[2]];
}

// ====================== SHAPES ======================
function loadDosaSegment(rOuter, rInner, angle, span, height){
	var s={segs:[],type:'dosa'};
	var a1=angle, a2=angle+span;
	var ca1=Math.cos(a1), sa1=Math.sin(a1);
	var ca2=Math.cos(a2), sa2=Math.sin(a2);
	var h=height||0.2;
	var ax=rInner*ca1, ay=rInner*sa1;
	var bx=rOuter*ca1, by=rOuter*sa1;
	var cx=rOuter*ca2, cy=rOuter*sa2;
	var dx=rInner*ca2, dy=rInner*sa2;
	s.segs.push(new Seg(ax,ay,0, bx,by,0));
	s.segs.push(new Seg(bx,by,0, cx,cy,0));
	s.segs.push(new Seg(cx,cy,0, dx,dy,0));
	s.segs.push(new Seg(dx,dy,0, ax,ay,0));
	s.segs.push(new Seg(ax,ay,h, bx,by,h));
	s.segs.push(new Seg(bx,by,h, cx,cy,h));
	s.segs.push(new Seg(cx,cy,h, dx,dy,h));
	s.segs.push(new Seg(dx,dy,h, ax,ay,h));
	s.segs.push(new Seg(ax,ay,0, ax,ay,h));
	s.segs.push(new Seg(bx,by,0, bx,by,h));
	s.segs.push(new Seg(cx,cy,0, cx,cy,h));
	s.segs.push(new Seg(dx,dy,0, dx,dy,h));
	return s;
}

function loadPav(size){
	var s={segs:[],type:'pav'};
	var h=size||0.7;
	var pts=[
		[-h,-h,-h],[h,-h,-h],[h,h,-h],[-h,h,-h],
		[-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h]
	];
	var edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
	for(var i=0;i<edges.length;i++){
		var p1=pts[edges[i][0]],p2=pts[edges[i][1]];
		s.segs.push(new Seg(p1[0],p1[1],p1[2],p2[0],p2[1],p2[2]));
	}
	return s;
}

function loadChutney(radius){
	var s={segs:[],type:'chutney'};
	var r=radius||0.2,n=6,h=0.1;
	var pts=[];
	for(var i=0;i<n;i++){
		var a=Math.PI*2*i/n;
		pts.push([Math.cos(a)*r,Math.sin(a)*r]);
	}
	for(var i=0;i<n;i++){
		var j=(i+1)%n;
		s.segs.push(new Seg(pts[i][0],pts[i][1],0,pts[j][0],pts[j][1],0));
		s.segs.push(new Seg(pts[i][0],pts[i][1],h,pts[j][0],pts[j][1],h));
		s.segs.push(new Seg(pts[i][0],pts[i][1],0,pts[i][0],pts[i][1],h));
	}
	return s;
}

// ====================== COLOR PALETTES ======================
var dosaColors=[
	[14,10,3],[15,13,5],[10,7,2],[8,5,1]
];
var bhajiColors=[
	[14,4,2],[15,8,3],[13,12,4],[10,3,1]
];

function getDosaColor(t,time){
	t=((t%1)+1)%1;
	var ci=parseInt(t*4)%4;
	var cj=(ci+1)%4;
	var c=interpolateColors(dosaColors[ci],dosaColors[cj],t*4-ci);
	c[0]+=Math.sin(time/25)*0.5;
	c[1]+=Math.sin(time/30+1)*0.5;
	return c;
}

function getBhajiColor(t,time){
	t=((t%1)+1)%1;
	var ci=parseInt(t*4)%4;
	var cj=(ci+1)%4;
	var c=interpolateColors(bhajiColors[ci],bhajiColors[cj],t*4-ci);
	c[0]+=Math.sin(time/20)*1;
	c[1]+=Math.cos(time/25)*0.5;
	return c;
}

// ====================== MAIN LOOP ======================
function initHeroTunnel(){
	var canvas = document.getElementById('heroCanvas');
	if(!canvas) return;
	var ctx = canvas.getContext('2d');

	var vars = {
		canvas: canvas,
		ctx: ctx,
		frameNo: 0,
		camX: 0, camY: 0, camZ: -50,
		pitch: 0, yaw: 0,
		scale: 500,
		shapes: [],
		offset: 0
	};

	function resize(){
		var hero = document.getElementById('hero');
		var w = hero ? hero.clientWidth : window.innerWidth;
		var h = hero ? hero.clientHeight : window.innerHeight;
		canvas.width = w;
		canvas.height = h;
		vars.cx = w/2;
		vars.cy = h/2;
		vars.scale = Math.min(w, h) * 0.65;
	}
	resize();
	window.addEventListener('resize', resize);

	function process(){
		var p,d,t;
		p=Math.atan2(vars.camX, vars.camZ);
		d=Math.sqrt(vars.camX*vars.camX+vars.camZ*vars.camZ);
		t=Math.cos(vars.frameNo/50)/70;
		vars.camX=Math.sin(p+t)*d;
		vars.camZ=Math.cos(p+t)*d;
		vars.yaw=Math.PI+p+t;
		t=vars.frameNo/60;
		vars.camY=-6-Math.cos(p+t)*8;
		vars.pitch=elevation(vars.camX,vars.camZ,vars.camY)-Math.PI/2;

		if(!vars.offset){
			var numSegs=28;
			var innerR=4,outerR=14,height=0.3;
			for(var i=0;i<numSegs;i++){
				var angle=Math.PI*2*i/numSegs;
				var span=Math.PI*2/numSegs*0.9;
				var seg=loadDosaSegment(outerR,innerR,angle,span,height);
				seg.angle=i/numSegs;
				seg.x=0;seg.y=0;seg.z=100;
				vars.shapes.push(seg);
			}
			for(var i=0;i<6;i++){
				var a=Math.random()*Math.PI*2;
				var r=innerR+Math.random()*(outerR-innerR)*0.7;
				var pav=loadPav(0.5+Math.random()*0.3);
				pav.x=Math.cos(a)*r;
				pav.y=Math.sin(a)*r;
				pav.z=100+Math.random()*6-3;
				pav.rx=Math.random();
				vars.shapes.push(pav);
			}
			for(var i=0;i<10;i++){
				var a=Math.random()*Math.PI*2;
				var r=innerR+Math.random()*(outerR-innerR);
				var ch=loadChutney(0.12+Math.random()*0.12);
				ch.x=Math.cos(a)*r;
				ch.y=Math.sin(a)*r;
				ch.z=100+Math.random()*6-3;
				vars.shapes.push(ch);
			}
		}

		var speed=1.6+Math.sin(vars.frameNo/25)*0.8;
		vars.offset-=speed;
		for(var i=0;i<vars.shapes.length;i++){
			vars.shapes[i].z-=speed;
			if(vars.shapes[i].z<-120)vars.shapes.splice(i,1);
		}
		if(vars.offset<-12)vars.offset=0;
	}

	function draw(){
		ctx.globalAlpha=0.82;
		ctx.fillStyle="#000";
		ctx.fillRect(0,0,canvas.width,canvas.height);

		var time=vars.frameNo;
		for(var i=vars.shapes.length-1;i>=0;i--){
			var s=vars.shapes[i];
			for(var j=0;j<s.segs.length;j++){
				var x=s.x+s.segs[j].a.x;
				var y=s.y+s.segs[j].a.y;
				var z=s.z+s.segs[j].a.z;
				var pa=project3D(x,y,z,vars);
				if(pa.d==-1)continue;
				x=s.x+s.segs[j].b.x;
				y=s.y+s.segs[j].b.y;
				z=s.z+s.segs[j].b.z;
				var pb=project3D(x,y,z,vars);
				if(pb.d==-1)continue;

				var col;
				var zPhase=(((s.z+200)%30)/30+1)%1;
				var blend=Math.sin(zPhase*Math.PI*2+time/35)*0.5+0.5;

				if(s.type=='dosa'){
					var dc=getDosaColor(s.angle+Math.sin(time/40+z/60)/6,time);
					var bc=getBhajiColor(s.angle+z/80+time/50,time);
					col=interpolateColors(dc,bc,blend*0.6);
				}else if(s.type=='pav'){
					col=[12+Math.sin(time/20+s.rx*10), 8+Math.cos(time/25+s.rx*10), 3+Math.sin(time/30)*0.5];
				}else{
					var gb=Math.sin(time/20+z/20)*0.5+0.5;
					col=[2+gb*2, 12+gb*3, 3+gb];
				}

				ctx.strokeStyle=colorString(col);
				var distFactor=1-Math.pow(Math.max(0,Math.min(1,(s.z+100)/160)),2);
				ctx.globalAlpha=Math.max(0.03,distFactor);
				ctx.lineWidth=1+1200/(1+pa.d);
				ctx.beginPath();
				ctx.moveTo(pa.x,pa.y);
				ctx.lineTo(pb.x,pb.y);
				ctx.stroke();
			}
		}
	}

	function frame(){
		vars.frameNo++;
		requestAnimationFrame(frame);
		process();
		draw();
	}
	frame();
}

// Start when DOM is ready
if(document.readyState==='loading'){
	document.addEventListener('DOMContentLoaded', initHeroTunnel);
}else{
	initHeroTunnel();
}

})();
