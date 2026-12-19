// A parameter grid wrapped around a curve. No frame loop or texture downloads.
// The poster and the interactive version share coordinates with scripts/art.mjs.
const vertex = `#version 300 es
precision highp float;
precision highp int;
uniform int form;
uniform float turn;
out vec3 normal, tangent;
out float phase, depth;
const float TAU=6.2831853;
vec3 path(float t) {
 if(form==1) return vec3(2.65*cos(t),2.37*sin(t),1.35*sin(3.*t));
 if(form==2) return vec3(2.8*cos(t),1.5*sin(2.*t),1.25*sin(t));
 return vec3(sin(t)+2.*sin(2.*t),cos(t)-2.*cos(2.*t),-1.13*sin(3.*t));
}
vec3 rotate(vec3 p){
 vec3 q=vec3(p.x*.905+p.y*.425,p.y*.905-p.x*.425,p.z);
 return vec3(q.x*cos(turn)+q.z*sin(turn),q.y,q.z*cos(turn)-q.x*sin(turn));
}
void main(){
 float t=float(gl_VertexID/49)*TAU/320.;
 float v=float(gl_VertexID%49)*TAU/48.;
 vec3 d=normalize(path(t+.001)-path(t-.001));
 vec3 u=normalize(cross(d,vec3(0,0,1)));
 vec3 n=u*cos(v)+cross(d,u)*sin(v);
 vec3 p=rotate(path(t)+n*(form==1?1.18:.868));
 normal=rotate(n); tangent=rotate(d);phase=t;depth=p.z;
 gl_Position=vec4(p.x*.18611,-(p.y+(form==0?.19:0.))*.24815,-p.z*.22,1.);
}`
const fragment = `#version 300 es
precision highp float;
precision highp int;
uniform int form;
uniform float ribs;
in vec3 normal, tangent;
in float phase, depth;
out vec4 color;
float band(float x,float k){return exp(-x*x*k);}
void main(){
 float a=phase*ribs;
 float detail=1.-smoothstep(1.7,4.5,fwidth(a));
 vec3 n=normalize(normal+.66*sin(a)*tangent*detail);
 vec3 r=reflect(vec3(0,0,-1),n);
 float edge=pow(max(0.,1.-abs(n.z)),3.);
 float strip=.8*band(r.y+r.x*.44+.54,55.)+.6*band(r.y+r.x*.47+.75,800.)+.6*band(r.x+.85,145.)+band(r.x-.78,330.);
 float lum=(strip+edge*.48)*(.75+.25*r.z);
 float ao=clamp(.61+depth*.28,.15,1.);
 float blue=.4+.45*band(r.y+r.x*.44+.54,5.)+.25*band(r.x-.72,14.)+.2*edge+.15*cos(a)*detail;
 vec3 b=ao*vec3(12.+175.*lum*lum+edge*70.,31.+blue*45.+lum*153.+edge*87.,blue*306.+lum*160.+edge*155.)/255.;
 color=vec4(form==1?b.bgr*vec3(1.,.88,.85):form==2?vec3(b.g*1.6,b.g,b.b):b,1.);
}`

export function sculpture(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const indices = new Uint16Array(320 * 48 * 6)
  for (let i = 0; i < 320; i++)
    for (let j = 0; j < 48; j++) {
      const k = i * 49 + j
      indices.set([k, k + 49, k + 1, k + 1, k + 49, k + 50], (i * 48 + j) * 6)
    }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(11 / 255, 12 / 255, 16 / 255, 1)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const a = uniform('turn'),
    n = uniform('ribs'),
    mode = uniform('form')
  return (index: number, angle: number, ridges: number) => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform1i(mode, index)
    gl.uniform1f(a, (angle * Math.PI) / 180)
    gl.uniform1f(n, ridges)
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
  }
}
