import { LOW_POWER } from './quality';
import { Color, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three';

export const SHEET = 36;
export const CELL = 1.5;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uWave;
  uniform float uCurl;
  varying vec2 vLocal;
  varying float vDepth;
  void main() {
    vec3 p = position;
    vLocal = p.xz;
    float h = sin(uTime * 0.8 + p.x * 0.21 + p.z * 0.17) * 0.42 * uWave;
    vec3 q = vec3(p.x, h, p.z);
    float k = uCurl * 6.2831853 / ${SHEET.toFixed(1)};
    if (abs(k) > 1e-4) {
      float a = p.x * k;
      q = vec3(sin(a) / k - sin(a) * h, (1.0 - cos(a)) / k + cos(a) * h, p.z);
    }
    vec4 mv = modelViewMatrix * vec4(q, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uLine;
  uniform float uOpacity;
  uniform float uLight;
  uniform float uFlow;
  uniform float uTime;
  varying vec2 vLocal;
  varying float vDepth;

  float dotMatrix(vec2 g) {
    vec2 f = fract(g) - 0.5;
    float d = length(f);
    return 1.0 - smoothstep(0.035, 0.085, d);
  }

  float softGrid(vec2 g) {
    vec2 w = fwidth(g) * 1.2;
    vec2 d = abs(fract(g) - 0.5);
    vec2 aa = smoothstep(0.5 - w, 0.5 - w * 0.5, d);
    return max(aa.x, aa.y);
  }

  void main() {
    vec2 g = vLocal / ${CELL.toFixed(1)};
    g.y += uFlow;
    float r = length(vLocal / ${(SHEET / 2).toFixed(1)});
    float fade = 1.0 - smoothstep(0.32, 0.98, r);
    fade *= smoothstep(0.6, 3.0, vDepth);
    float dots = dotMatrix(g) * 0.42;
    float grid = softGrid(g) * 0.07;
    float a = max(dots, grid) * fade * uOpacity;
    if (a < 0.003) discard;
    float waveMix = 0.5 + 0.5 * sin(vLocal.x * 0.14 + vLocal.y * 0.11 + uTime * 0.35);
    vec3 gBlue = vec3(0.26, 0.52, 0.96);
    vec3 gViolet = vec3(0.61, 0.45, 0.80);
    vec3 tint = mix(gBlue, gViolet, waveMix);
    vec3 col = mix(uLine, tint, 0.45);
    gl_FragColor = vec4(col, a);
  }
`;

export function sheetHeight(x, z, time, wave) {
  return Math.sin(time * 0.8 + x * 0.21 + z * 0.17) * 0.42 * wave;
}

export function createSheet() {
  const geometry = new PlaneGeometry(SHEET, SHEET, LOW_POWER ? 64 : 144, LOW_POWER ? 64 : 144);
  geometry.rotateX(-Math.PI / 2);
  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uWave: { value: 0.5 },
      uCurl: { value: 0 },
      uFlow: { value: 0 },
      uLine: { value: new Color('#ffffff') },
      uOpacity: { value: 1 },
      uLight: { value: 0 },
    },
  });
  const mesh = new Mesh(geometry, material);
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  const sheet = new Group();
  sheet.add(mesh);
  sheet.userData.mesh = mesh;
  return sheet;
}
