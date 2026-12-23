<script lang="ts">
	import { lines } from './papers';
	// Spectral lines that behave like plucked strings. `lit` dims every other species.
	let { lit = null }: { lit?: string | null } = $props();
	let el: HTMLCanvasElement;
	let wake = () => {};

	$effect(() => {
		void lit;
		wake();
	});

	$effect(() => {
		const g = el.getContext('2d')!;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const strings = lines.map((l) => ({ ...l, x: (l.nm - 405) / 308, amp: 0, at: 0.5, t0: 0, glow: 1, told: -1e9 }));
		let raf = 0;
		let last: number | null = null;

		// Ideal string plucked at `at`: mode n starts at sin(nπ·at)/n² and higher modes die faster.
		const shape = (s: (typeof strings)[0], y: number, t: number) => {
			let d = 0;
			for (let n = 1; n <= 7; n++)
				d += (Math.sin(n * Math.PI * s.at) / (n * n)) * Math.sin(n * Math.PI * y) *
					Math.cos(n * (13 + (700 - s.nm) / 40) * t) * Math.exp(-(0.7 + n * 0.35) * t);
			return d * s.amp;
		};

		const frame = (ms: number) => {
			raf = 0;
			const w = el.clientWidth, h = el.clientHeight, d = Math.min(devicePixelRatio, 2);
			if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) {
				el.width = Math.round(w * d);
				el.height = Math.round(h * d);
			}
			g.setTransform(d, 0, 0, d, 0, 0);
			g.clearRect(0, 0, w, h);
			g.globalCompositeOperation = 'lighter';
			let busy = false;
			for (const s of strings) {
				const t = (ms - s.t0) / 1000;
				const moving = s.amp > 0 && t < 5;
				const target = lit && lit !== s.atom ? 0.14 : 1;
				s.glow += (target - s.glow) * (still ? 1 : 0.14);
				if (moving || Math.abs(target - s.glow) > 0.01) busy = true;
				g.strokeStyle = s.color;
				g.beginPath();
				for (let i = 0; i <= 60; i++) g.lineTo(s.x * w + (moving ? shape(s, i / 60, t) : 0), (i / 60) * h);
				for (const [lw, a] of [[34, 0.05], [16, 0.09], [6, 0.25], [2, 1]]) {
					g.lineWidth = lw;
					g.globalAlpha = a * s.glow;
					g.stroke();
				}
			}
			// Wavelength labels, stepped down so neighbors don't collide: just the reds, or all on a phone.
			g.globalCompositeOperation = 'source-over';
			g.font = '600 18px Archivo, sans-serif';
			g.textBaseline = 'middle';
			g.lineJoin = 'round';
			g.lineWidth = 6;
			strings.forEach((s, i) => {
				const age = (ms - s.told) / 1000;
				if (age > 2.4) return;
				busy = true;
				const x = s.x * w;
				const flip = i > 3; // the reds sit near the right edge
				const first = w < 600 ? 0 : 4;
				const y = Math.max(16, Math.min(h - 16 - (6 - first) * 25, s.at * h)) + Math.max(0, i - first) * 25;
				g.textAlign = flip ? 'right' : 'left';
				g.globalAlpha = Math.min(1, (2.4 - age) * 2);
				g.strokeStyle = '#0d0c10';
				g.strokeText(`${s.nm} nm`, x + (flip ? -16 : 16), y);
				g.fillStyle = s.color;
				g.fillText(`${s.nm} nm`, x + (flip ? -16 : 16), y);
			});
			if (busy) raf = requestAnimationFrame(frame);
		};
		wake = () => (raf ||= requestAnimationFrame(frame));

		const pluck = (s: (typeof strings)[0], amp: number, at: number) => {
			s.at = Math.min(0.92, Math.max(0.08, at));
			if (!still) {
				s.amp = amp;
				s.t0 = performance.now();
			}
			wake();
		};
		const move = (e: PointerEvent) => {
			const r = el.getBoundingClientRect(), x = e.clientX - r.left;
			if (last !== null)
				for (const s of strings) {
					const sx = s.x * r.width;
					if ((last - sx) * (x - sx) <= 0 && last !== x) {
						s.told = performance.now();
						pluck(s, Math.min(46, 14 + Math.abs(x - last)), (e.clientY - r.top) / r.height);
					}
				}
			last = x;
		};
		const leave = () => (last = null);

		const ro = new ResizeObserver(wake);
		ro.observe(el);
		el.addEventListener('pointermove', move);
		el.addEventListener('pointerleave', leave);
		// One strum on arrival.
		const timers = strings.map((s, i) => setTimeout(() => pluck(s, 26, 0.3), 350 + i * 90));
		return () => {
			ro.disconnect();
			timers.forEach(clearTimeout);
			cancelAnimationFrame(raf);
			el.removeEventListener('pointermove', move);
			el.removeEventListener('pointerleave', leave);
		};
	});
</script>

<canvas bind:this={el} aria-hidden="true"></canvas>

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		touch-action: pan-y;
	}
</style>
