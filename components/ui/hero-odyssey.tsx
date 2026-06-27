'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone, Droplets } from 'lucide-react';

interface ElasticHueSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

const ElasticHueSlider: React.FC<ElasticHueSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 360,
  step = 1,
  label = 'Lightning hue',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const progress = (value - min) / (max - min);
  const thumbPosition = progress * 100;

  return (
    <div className="relative w-full max-w-[200px] flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
      {label && (
        <label htmlFor="hue-slider-native" className="text-cyan/70 text-xs mb-1 font-rajdhani">
          {label}
        </label>
      )}
      <div className="relative w-full h-5 flex items-center">
        <input
          id="hue-slider-native"
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer z-20"
          style={{ WebkitAppearance: 'none' }}
        />
        <div className="absolute left-0 w-full h-1 bg-gray-700 rounded-full z-0" />
        <div
          className="absolute left-0 h-1 bg-cyan rounded-full z-10"
          style={{ width: `${thumbPosition}%` }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 z-30 w-3 h-3 rounded-full bg-cyan shadow-neon-sm"
          style={{ left: `${thumbPosition}%`, marginLeft: '-6px' }}
          animate={{ scale: isDragging ? 1.3 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: isDragging ? 20 : 30 }}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          className="text-xs text-cyan/50 mt-1"
        >
          {value}°
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

interface FeatureItemProps {
  name: string;
  value: string;
  position: string;
}

interface LightningProps {
  hue?: number;
  xOffset?: number;
  speed?: number;
  intensity?: number;
  size?: number;
}

const Lightning: React.FC<LightningProps> = ({
  hue = 195,
  xOffset = 0,
  speed = 1,
  intensity = 1,
  size = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vertexShaderSource = `
      attribute vec2 aPosition;
      void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
    `;

    const fragmentShaderSource = `
      precision mediump float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform float uHue;
      uniform float uXOffset;
      uniform float uSpeed;
      uniform float uIntensity;
      uniform float uSize;
      #define OCTAVE_COUNT 10
      vec3 hsv2rgb(vec3 c) {
        vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0,4.0,2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
        return c.z * mix(vec3(1.0), rgb, c.y);
      }
      float hash11(float p) {
        p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p);
      }
      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * .1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      mat2 rotate2d(float theta) {
        float c = cos(theta); float s = sin(theta);
        return mat2(c, -s, s, c);
      }
      float noise(vec2 p) {
        vec2 ip = floor(p); vec2 fp = fract(p);
        float a = hash12(ip); float b = hash12(ip + vec2(1.0, 0.0));
        float c = hash12(ip + vec2(0.0, 1.0)); float d = hash12(ip + vec2(1.0, 1.0));
        vec2 t = smoothstep(0.0, 1.0, fp);
        return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
      }
      float fbm(vec2 p) {
        float value = 0.0; float amplitude = 0.5;
        for (int i = 0; i < OCTAVE_COUNT; ++i) {
          value += amplitude * noise(p);
          p *= rotate2d(0.45); p *= 2.0; amplitude *= 0.5;
        }
        return value;
      }
      void mainImage(out vec4 fragColor, in vec2 fragCoord) {
        vec2 uv = fragCoord / iResolution.xy;
        uv = 2.0 * uv - 1.0;
        uv.x *= iResolution.x / iResolution.y;
        uv.x += uXOffset;
        uv += 2.0 * fbm(uv * uSize + 0.8 * iTime * uSpeed) - 1.0;
        float dist = abs(uv.x);
        vec3 baseColor = hsv2rgb(vec3(uHue / 360.0, 0.85, 0.9));
        vec3 col = baseColor * pow(mix(0.0, 0.07, hash11(iTime * uSpeed)) / dist, 1.0) * uIntensity;
        col = pow(col, vec3(1.0));
        fragColor = vec4(col, 1.0);
      }
      void main() { mainImage(gl_FragColor, gl_FragCoord.xy); }
    `;

    const compileShader = (source: string, type: number) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const iResolutionLocation = gl.getUniformLocation(program, 'iResolution');
    const iTimeLocation = gl.getUniformLocation(program, 'iTime');
    const uHueLocation = gl.getUniformLocation(program, 'uHue');
    const uXOffsetLocation = gl.getUniformLocation(program, 'uXOffset');
    const uSpeedLocation = gl.getUniformLocation(program, 'uSpeed');
    const uIntensityLocation = gl.getUniformLocation(program, 'uIntensity');
    const uSizeLocation = gl.getUniformLocation(program, 'uSize');

    const startTime = performance.now();
    let frameId: number;

    const render = () => {
      resizeCanvas();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(iResolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(iTimeLocation, (performance.now() - startTime) / 1000.0);
      gl.uniform1f(uHueLocation, hue);
      gl.uniform1f(uXOffsetLocation, xOffset);
      gl.uniform1f(uSpeedLocation, speed);
      gl.uniform1f(uIntensityLocation, intensity);
      gl.uniform1f(uSizeLocation, size);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameId = requestAnimationFrame(render);
    };
    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(frameId);
    };
  }, [hue, xOffset, speed, intensity, size]);

  return <canvas ref={canvasRef} className="w-full h-full relative" />;
};

const FeatureItem: React.FC<FeatureItemProps> = ({ name, value, position }) => (
  <div className={`absolute ${position} z-10 group transition-all duration-300 hover:scale-110 hidden md:block`}>
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="w-2 h-2 bg-cyan rounded-full group-hover:animate-pulse" />
        <div className="absolute -inset-1 bg-cyan/30 rounded-full blur-sm opacity-70 group-hover:opacity-100" />
      </div>
      <div className="text-white">
        <div className="font-orbitron text-sm font-medium">{name}</div>
        <div className="text-cyan/70 text-xs">{value}</div>
      </div>
    </div>
  </div>
);

export interface HeroSectionProps {
  phone?: string;
  tagline?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  phone = '+91 9534813159',
  tagline = 'Pure Water at Every Doorstep',
}) => {
  const [lightningHue, setLightningHue] = useState(195);
  const phoneHref = `tel:${phone.replace(/\s/g, '')}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full bg-[#0A1628] text-white overflow-hidden min-h-[calc(100vh-4rem)]">
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full relative min-h-[520px] md:min-h-[600px]"
        >
          <motion.div variants={itemVariants}>
            <FeatureItem name="RO" value="Reverse Osmosis" position="left-0 lg:left-4 top-24 lg:top-32" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureItem name="UV + UF" value="Ultra purification" position="left-[12%] top-8" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureItem name="Zn + Cu + Alk" value="3X mineral power" position="right-[12%] top-8" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureItem name="Free Install" value="Patna & all India" position="right-0 lg:right-4 top-24 lg:top-32" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-30 flex flex-col items-center text-center max-w-4xl mx-auto pt-4 md:pt-8"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <ElasticHueSlider value={lightningHue} onChange={setLightningHue} label="Glow hue" />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                href="/shop?cat=domestic-ro"
                className="inline-flex items-center gap-2 px-4 py-2 bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 rounded-full text-sm text-cyan transition-all group"
              >
                <Droplets size={16} />
                <span>Premium RO Purifiers</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-orbitron text-4xl sm:text-5xl md:text-7xl font-bold mt-6 mb-2 bg-gradient-to-b from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent"
            >
              Aquamedi
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl md:text-4xl font-light text-cyan/90 font-rajdhani"
            >
              {tagline}
            </motion.h2>

            <motion.p variants={itemVariants} className="text-gray-400 mt-4 mb-8 max-w-xl text-base md:text-lg font-rajdhani px-4">
              8-stage RO purification with copper alkaline technology. Trusted across Bihar &amp; 50+ cities — 10+ years of pure water.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
              <Link href="/shop" className="btn-neon flex items-center gap-2 px-8 py-3">
                Shop Now <ArrowRight size={18} />
              </Link>
              <a href={phoneHref} className="btn-ghost flex items-center gap-2 px-8 py-3">
                <Phone size={18} /> {phone}
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0A1628]/90 to-[#0A1628]" />
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(800px,100vw)] h-[min(800px,100vw)] rounded-full bg-gradient-to-b from-cyan-500/15 to-transparent blur-3xl" />
        <div className="absolute top-0 w-full left-1/2 -translate-x-1/2 h-full opacity-80">
          <Lightning hue={lightningHue} xOffset={0} speed={1.4} intensity={0.55} size={2} />
        </div>

        {/* Product image — replaces planet sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[min(320px,85vw)] sm:w-[380px] md:w-[440px]"
        >
          <div className="relative">
            <div className="absolute -inset-8 bg-cyan-500/20 rounded-full blur-3xl" />
            <Image
              src="/images/hero-purifier.png"
              alt="Aquamedi Premium RO Water Purifier"
              width={440}
              height={560}
              priority
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_0_60px_rgba(0,212,255,0.35)]"
            />
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A1628] to-transparent z-20" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
