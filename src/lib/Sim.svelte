<script module lang="ts">
	type Draw = (g: CanvasRenderingContext2D, w: number, h: number, t: number, c: string) => void;
	const { sin, cos, exp, PI, min, max } = Math;
	const TAU = PI * 2;
	// Repeatable pseudo-random number in 0..1, so every sim is a pure function of time.
	const rnd = (i: number) => {
		const x = sin(i * 127.1 + 11.7) * 43758.5453;
		return x - Math.floor(x);
	};
	const dot = (g: CanvasRenderingContext2D, x: number, y: number, r: number, a = 1) => {
		g.globalAlpha = a;
		g.beginPath();
		g.arc(x, y, r, 0, TAU);
		g.fill();
	};
	const seg = (g: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, a = 1) => {
		g.globalAlpha = a;
		g.beginPath();
		g.moveTo(x1, y1);
		g.lineTo(x2, y2);
		g.stroke();
	};
	const curve = (g: CanvasRenderingContext2D, w: number, f: (x: number) => number, a = 1) => {
		g.globalAlpha = a;
		g.beginPath();
		for (let x = 0; x <= w; x += 2) g.lineTo(x, f(x));
		g.stroke();
	};

	const sims: Record<string, Draw> = {
		// A clock pitching on the swell while its laser reference stays level.
		sea(g, w, h, t) {
			const swell = (x: number, k: number) =>
				h * (0.62 + k * 0.09) + sin(x / (90 + k * 30) + t * (0.9 - k * 0.15) + k * 2) * h * 0.06;
			g.lineWidth = 2;
			seg(g, 0, h * 0.3, w, h * 0.3, 0.9);
			g.lineWidth = 10;
			seg(g, 0, h * 0.3, w, h * 0.3, 0.12);
			const x = w * 0.5;
			g.save();
			g.translate(x, swell(x, 0) - h * 0.1);
			g.rotate((swell(x + 30, 0) - swell(x - 30, 0)) / 60);
			g.lineWidth = 2;
			g.globalAlpha = 1;
			g.strokeRect(-h * 0.2, -h * 0.11, h * 0.4, h * 0.2);
			for (let i = 0; i < 5; i++) dot(g, h * (i * 0.07 - 0.14), 0, h * 0.017, Math.floor(t * 2) % 5 === i ? 1 : 0.25);
			g.restore();
			for (let k = 0; k < 4; k++) {
				g.globalAlpha = 0.16;
				g.beginPath();
				g.moveTo(0, h);
				for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, swell(x, k));
				g.lineTo(w, h);
				g.fill();
				g.lineWidth = 1.5;
				curve(g, w, (x) => swell(x, k), 0.7 - k * 0.15);
			}
		},
		// Dipoles standing side by side in thin layers, keeping their distance.
		dipoles(g, w, h, t) {
			for (let l = 0; l < 3; l++) {
				const y = h * (0.27 + l * 0.25);
				g.globalAlpha = 0.13;
				g.beginPath();
				g.ellipse(w / 2, y, w * 0.42, h * 0.085, 0, 0, TAU);
				g.fill();
				for (let i = 0; i < 9; i++) {
					const x = w * (0.16 + i * 0.085) + sin(t * (0.8 + rnd(i + l * 9)) + i * 2) * w * 0.013;
					const dy = sin(t * 1.3 + i + l) * h * 0.02;
					const s = h * 0.055;
					g.lineWidth = 2;
					seg(g, x, y + dy + s, x, y + dy - s, 0.95);
					seg(g, x, y + dy - s, x - s * 0.4, y + dy - s * 0.45, 0.95);
					seg(g, x, y + dy - s, x + s * 0.4, y + dy - s * 0.45, 0.95);
				}
			}
		},
		// Atoms spiralling into the crossing point of three beam pairs, then released.
		mot(g, w, h, t) {
			const cx = w / 2, cy = h / 2, u = t % 9;
			const on = min(1, (9 - u) * 2);
			g.lineWidth = h * 0.13;
			for (const a of [0, PI / 3, -PI / 3])
				seg(g, cx - cos(a) * w, cy - sin(a) * w, cx + cos(a) * w, cy + sin(a) * w, 0.09 * on);
			for (let i = 0; i < 130; i++) {
				const a = rnd(i) * TAU + u * (0.5 + rnd(i + 200));
				const far = (0.25 + rnd(i + 400)) * w * 0.55 * exp(-u * (0.45 + rnd(i + 600) * 0.5));
				const r = far + h * 0.075 * rnd(i + 800) + max(0, u - 8.4) * h * 0.5 * rnd(i);
				dot(g, cx + cos(a) * r + sin(t * 9 + i) * 0.8, cy + sin(a) * r * 0.8 + cos(t * 8 + i) * 0.8, 1.6, 0.85 * min(1, u * 2) * on);
			}
		},
		// Light runs along a waveguide and is thrown upward to meet at one point.
		chip(g, w, h, t) {
			const y = h * 0.82, fx = w / 2, fy = h * 0.3;
			g.lineWidth = 2;
			seg(g, 0, y, w, y, 0.6);
			g.globalAlpha = 0.12;
			g.fillRect(0, y, w, h * 0.09);
			for (let i = 0; i < 6; i++) {
				const x = w * (0.14 + i * 0.144);
				g.lineWidth = h * 0.055;
				seg(g, x, y, fx + (fx - x) * 0.35, fy + (fy - y) * 0.35, 0.13);
				g.lineWidth = 1.5;
				for (let k = -3; k <= 3; k++) seg(g, x + k * 4, y - 4, x + k * 4, y + 4, 0.8);
				const p = (t * 0.45 + i * 0.17) % 1;
				dot(g, x + (fx - x) * p, y + (fy - y) * p, 2.4, 1 - p * 0.4);
			}
			for (let i = 0; i < 26; i++) {
				const a = rnd(i) * TAU + t * (1 + rnd(i + 50));
				dot(g, fx + cos(a) * h * 0.06 * rnd(i + 90), fy + sin(a) * h * 0.06 * rnd(i + 90), 1.5, 0.9);
			}
			dot(g, w * ((t * 0.3) % 1), y, 3, 1);
		},
		// A narrow laser pulse broadening into a comb of evenly spaced lines.
		comb(g, w, h, t) {
			const n = 41, spread = 0.1 + 0.16 * (1 - cos(t * 0.6));
			g.lineWidth = 2;
			for (let i = 0; i < n; i++) {
				const f = i / (n - 1) - 0.5;
				const a = exp(-((f / spread) ** 2)) * (0.8 + 0.2 * sin(i * 1.9 + t * 2));
				const x = w * (0.5 + f * 0.9);
				seg(g, x, h * 0.84, x, h * (0.84 - 0.66 * a), 0.25 + 0.75 * a);
			}
			g.lineWidth = 1;
			seg(g, 0, h * 0.84, w, h * 0.84, 0.4);
		},
		// Two stations trading pulses of light.
		transfer(g, w, h, t) {
			const a = w * 0.12, b = w * 0.88, y = h * 0.5;
			g.lineWidth = 1.5;
			for (const x of [a, b]) {
				g.globalAlpha = 1;
				g.beginPath();
				g.arc(x, y, h * 0.1, 0, TAU);
				g.stroke();
				seg(g, x, y, x + sin(t * 2) * h * 0.075, y - cos(t * 2) * h * 0.075);
			}
			for (const [dir, off] of [[1, -0.05], [-1, 0.05]]) {
				const p = (t * 0.28) % 1;
				const c = w * (0.5 + dir * (p - 0.5) * 0.6);
				g.globalAlpha = 1;
				g.beginPath();
				for (let x = a + h * 0.13; x <= b - h * 0.13; x += 1.5) {
					const d = (x - c) / 16;
					g.lineTo(x, y + h * off + sin(d * 5) * exp(-d * d) * h * 0.13);
				}
				g.stroke();
			}
		},
		// A vapor cell with laser beams crossing it both ways; atoms flash as they pass through the light.
		vapor(g, w, h, t) {
			const x0 = w * 0.22, cw = w * 0.56, y0 = h * 0.26, ch = h * 0.48, y = h / 2, b = h * 0.05;
			g.lineWidth = b * 2;
			seg(g, 0, y, w, y, 0.14);
			g.lineWidth = 2;
			g.globalAlpha = 0.9;
			g.strokeRect(x0, y0, cw, ch);
			for (const k of [-1, 1])
				for (let i = 0; i < 5; i++) {
					const p = (t * 0.16 + i / 5) % 1;
					dot(g, w * (k > 0 ? p : 1 - p), y + k * b * 0.5, 2.2, 1);
				}
			// Straight flight with bounces off the walls: a triangle wave in each direction.
			const tri = (v: number) => 1 - Math.abs((v % 2) - 1);
			for (let i = 0; i < 80; i++) {
				const x = x0 + 5 + (cw - 10) * tri(rnd(i) * 2 + t * (0.05 + 0.16 * rnd(i + 100)));
				const ay = y0 + 5 + (ch - 10) * tri(rnd(i + 200) * 2 + t * (0.08 + 0.22 * rnd(i + 300)));
				const lit = Math.abs(ay - y) < b;
				dot(g, x, ay, lit ? 2.8 : 1.6, lit ? 1 : 0.4);
			}
		},
		// Cold atoms settling into the layers of a standing wave of light.
		lattice(g, w, h, t) {
			const n = 13, cx = w / 2, cy = h / 2, u = t % 9;
			const waist = (x: number) => h * (0.17 + 0.16 * ((x - cx) / (w / 2)) ** 2);
			const load = 1 - exp(-u * 0.9), show = min(1, u * 2, (9 - u) * 2);
			g.lineWidth = 1.5;
			for (const k of [-1, 1]) curve(g, w, (x) => cy + k * waist(x), 0.4);
			for (let i = 0; i < n; i++) {
				const x = w * ((i + 0.5) / n);
				g.globalAlpha = 0.16;
				g.beginPath();
				g.ellipse(x, cy, w * 0.022, waist(x), 0, 0, TAU);
				g.fill();
			}
			for (let i = 0; i < 150; i++) {
				const site = 2 + Math.floor(rnd(i) * (n - 4)), a = rnd(i + 100) * TAU;
				const r = rnd(i + 300) * h * 0.13;
				const sx = w * ((site + 0.5) / n) + sin(t * 5 + i) * w * 0.006, sy = cy + sin(a + t * 0.8) * r;
				const fx = cx + cos(a) * w * 0.3 * rnd(i + 500), fy = cy + sin(a) * h * 0.42 * rnd(i + 700);
				dot(g, fx + (sx - fx) * load, fy + (sy - fy) * load, 1.6, 0.9 * show);
			}
		},
		// Fast atoms from the left braked twice, then caught.
		slowing(g, w, h, t) {
			const tx = w * 0.78, y = h / 2;
			g.lineWidth = h * 0.1;
			seg(g, tx - w * 0.2, y - h * 0.5, tx, y + h * 0.1, 0.12);
			seg(g, tx - w * 0.2, y + h * 0.5, tx, y - h * 0.1, 0.12);
			for (let i = 0; i < 90; i++) {
				const p = (t * 0.22 + rnd(i)) % 1;
				const x = tx * (1 - (1 - p) ** 2.6);
				const fan = (rnd(i + 100) - 0.5) * h * 0.55 * sin(min(1, x / tx) * PI * 0.94);
				g.lineWidth = 1.5;
				seg(g, x, y + fan, x - (1 - p) ** 1.6 * w * 0.07, y + fan * 0.97, 0.75 * min(1, (1 - p) * 6));
			}
			for (let i = 0; i < 60; i++) {
				const a = rnd(i) * TAU + t * (0.6 + rnd(i + 9)), r = h * 0.1 * rnd(i + 30);
				dot(g, tx + cos(a) * r, y + sin(a) * r, 1.6, 0.9);
			}
		},
		// Two atoms in every lattice well, flipping between two spin states.
		mott(g, w, h, t) {
			const s = h / 5, n = Math.ceil(w / s);
			g.lineWidth = 1.5;
			for (let r = 0; r < 4; r++) {
				const y0 = s * (r + 0.95);
				curve(g, w, (x) => y0 + s * 0.3 * cos((x / s) * TAU + PI), 0.28);
				for (let i = 0; i < n; i++)
					for (const k of [-1, 1]) {
						const x = s * (i + 0.5 + k * 0.14) - s * 0.5 + sin(t * 3 + i * 3 + r) * 0.8;
						const up = sin(t * 0.9 + rnd(i * 7 + r * 31 + k) * TAU) > 0;
						g.globalAlpha = 0.95;
						g.beginPath();
						g.arc(x + s * 0.5, y0 - s * 0.3 + s * 0.42, s * 0.1, 0, TAU);
						up ? g.fill() : g.stroke();
					}
			}
		},
		// A condensate pumped from both ends throws out ordered momentum peaks.
		bec(g, w, h, t) {
			const cx = w / 2, cy = h / 2, u = (t * 0.22) % 1, d = h * 0.36 * u ** 0.7;
			g.lineWidth = h * 0.05;
			seg(g, 0, cy, w, cy, 0.1);
			for (let i = -3; i <= 3; i++)
				for (let j = -1; j <= 1; j++) {
					if ((i + j) % 2) continue;
					const pop = exp(-(i * i + j * j * 2) * 0.22);
					for (let k = 0; k < 26 * pop; k++) {
						const a = rnd(k + i * 50 + j * 170) * TAU, r = rnd(k * 3 + i) * h * (0.03 + 0.05 * u);
						dot(g, cx + i * d + cos(a) * r * 1.5, cy + j * d + sin(a) * r, 1.6, 0.9 * min(1, (1 - u) * 4));
					}
				}
		},
		// A shaped double pulse passing a molecule and knocking an electron out.
		pulse(g, w, h, t) {
			const u = (t * 0.2) % 1, c = w * (u * 1.5 - 0.25), gap = w * 0.13, mx = w * 0.62, y = h * 0.52;
			const env = (x: number) => exp(-(((x - c) / (w * 0.045)) ** 2)) + 0.6 * exp(-(((x - c + gap) / (w * 0.045)) ** 2));
			g.lineWidth = 2;
			curve(g, w, (x) => y + sin((x - c) * 0.32) * env(x) * h * 0.34, 0.95);
			g.lineWidth = 1;
			curve(g, w, (x) => y - env(x) * h * 0.36, 0.35);
			const hit = max(0, (c - mx) / w);
			const shake = env(mx) * 5;
			dot(g, mx - 6 + sin(t * 40) * shake, y, 5, 1);
			dot(g, mx + 6 - sin(t * 40) * shake, y, 5, 1);
			if (hit > 0) dot(g, mx + hit * w * 0.5, y - hit * h * 1.9, 2.4, max(0, 1 - hit * 1.6));
		},
		// The first harmonics of a string, one after another.
		string(g, w, h, t) {
			const n = 1 + (Math.floor(t / 3) % 5), fade = min(1, (t % 3) * 3, (3 - (t % 3)) * 3);
			for (let k = 0; k < 9; k++) {
				g.lineWidth = k ? 1 : 3;
				const amp = cos(t * 9 - k * 0.22) * h * 0.32 * fade;
				curve(g, w, (x) => h / 2 + sin((n * PI * x) / w) * amp, k ? 0.32 - k * 0.032 : 1);
			}
			for (let i = 0; i <= n; i++) dot(g, (w * i) / n, h / 2, 4, 1);
		}
	};
</script>

<script lang="ts">
	let { kind, color }: { kind: string; color: string } = $props();
	let el: HTMLCanvasElement;

	$effect(() => {
		const g = el.getContext('2d')!;
		const draw = sims[kind];
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let raf = 0;
		const frame = (ms: number) => {
			const w = el.clientWidth, h = el.clientHeight, d = min(devicePixelRatio, 2);
			if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) {
				el.width = Math.round(w * d);
				el.height = Math.round(h * d);
			}
			g.setTransform(d, 0, 0, d, 0, 0);
			g.clearRect(0, 0, w, h);
			g.fillStyle = g.strokeStyle = color;
			g.lineCap = 'round';
			draw(g, w, h, ms / 1000, color);
			if (!still) raf = requestAnimationFrame(frame);
		};
		// Only animate while on screen.
		const io = new IntersectionObserver(([e]) => {
			cancelAnimationFrame(raf);
			if (e.isIntersecting) raf = requestAnimationFrame(still ? () => frame(2600) : frame);
		});
		io.observe(el);
		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	});
</script>

<canvas bind:this={el} aria-hidden="true"></canvas>

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
