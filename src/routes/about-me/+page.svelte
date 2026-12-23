<script lang="ts">
	const history = [
		['Present', 'Senior Staff Applied Scientist', 'IonQ', 'https://www.ionq.com'],
		['2023–2026', 'CTO', 'Delfi Labs'],
		['2020–2023', 'Senior Physicist', 'Vector Atomic', 'https://vectoratomic.com'],
		['2020', 'PhD in Physics', 'MIT', 'https://web.mit.edu'],
		['2013–2019', 'Research Assistant', 'MIT'],
		['2013', 'BSc in Physics and Astronomy', 'Stony Brook University', 'https://www.stonybrook.edu'],
		['2010–2013', 'Research Assistant', 'Stony Brook University']
	];
</script>

<svelte:head>
	<title>About | Will Lunden</title>
	<meta name="description" content="Background, education and experience of Will Lunden, PhD" />
</svelte:head>

<div class="split band">
	<h1>About me</h1>
	<div class="text short">
		<p>
			I am a senior staff applied scientist at IonQ. My background is in atomic physics, from quantum
			gases to next-generation optical clocks, and in software development and machine learning.
		</p>
		<p>
			Before IonQ, I was CTO at Delfi Labs, building software for financial risk management and
			algorithmic hedging. I have also worked as a technical consultant.
		</p>
		<p>
			I am also a guitarist and composer. I have released several albums of original progressive metal
			and death metal, including one featuring Joe Satriani, and given lectures and masterclasses on
			guitar technique and the physics of the guitar. Much of that physics is now online at
			<a href="https://www.physicsofshred.com" target="_blank" rel="noopener">Physics of Shred</a>.
		</p>
		<p>
			In my free time, I have pursued photography and videography/computer animation. Most recently, I
			have been diving into the rich history and craft of whisk(e)y.
		</p>
	</div>
</div>

<section class="split band history">
	<h2>Experience and education</h2>
	<ol>
		{#each history as [when, what, where, href]}
			<li>
				<span class="when">{when}</span>
				<strong>{what}</strong>
				<span>{#if href}<a {href} target="_blank" rel="noopener">{where}</a>{:else}{where}{/if}</span>
			</li>
		{/each}
	</ol>
</section>

<section class="split band">
	<h2>The longer story</h2>
	<div class="text">
	<p>As a teenager, I was obsessed with tinkering with circuits, building small guitar effects pedals and poring over schematics and electronics textbooks in an effort to learn how all the technology around me <i>worked</i>.</p>
	<p>An initial decision to pursue a degree in electrical engineering quickly led me down the road of studying physics and astronomy, where mathematics is brought to bear against some of the most fundamental questions one can ask. I had the opportunity to operate, develop control software for, and prototype novel equipment for a particle accelerator during my undergraduate years at Stony Brook University. I also pursued what became my first original research publications under the incredible Professor Tom Weinacht, studying how high-energy "ultrafast" laser pulses interacted with molecules. During these years, I learned my programming and Unix fundamentals, cobbling together various PHP and C++ applications for friends (usually hosted on rogue servers in the Physics Department basement) to hone my skills.</p>
	<p>I then moved up to Boston to pursue my PhD in atomic physics at MIT, under Nobel laureate Wolfgang Ketterle. I spent the first several years helping to bring up a new lab studying the properties of interacting quantum systems using quantum degenerate lithium gases—dilute gases of lithium atoms cooled to near absolute zero. After a few years and several interesting results, I joined a newly formed team within Ketterle's group building another lab to study quantum degenerate dysprosium. By late 2019, we were creating our first Bose-Einstein condensates of dysprosium. Identifying some of the recurring challenges in the field of ultracold atomic physics, I spent a portion of my PhD exploring novel technologies; most significantly, I developed a high-bandwidth FPGA-based analog voltage control system for our experiments that delivered low noise and roughly 1 ppm voltage stability. Another highlight was control software that allowed for online optimization of our experiments using metaheuristics such as genetic algorithms.</p>
	<p>During my time in Boston, I began taking music more seriously. Having played guitar and dabbled in other instruments most of my life, I started practicing in earnest after meeting local musicians and discovering Boston's rich music community. I spent much of my free time writing, recording, and touring with <a href="https://www.thebeastofnod.com" target="_blank" rel="noopener">The Beast of Nod</a>, a technical/progressive death metal group. Through the band, I had the opportunity to welcome a few guitar legends as guest artists, including <a href="https://www.satriani.com" target="_blank" rel="noopener">Joe Satriani</a> and <a href="https://michaelangelobatio.com" target="_blank" rel="noopener">Michael Angelo Batio</a>, and to perform around the country, including at <a href="https://www.namm.org" target="_blank" rel="noopener">NAMM</a>. I also began giving lectures and masterclasses on guitar technique and the physics of the guitar, and developed a few pieces of <a href="https://www.guitarworld.com/news/scale-the-summit-jackhammer-ballet" target="_blank" rel="noopener">guitar-related technology.</a></p>
	<p>Following graduation, I moved to the Bay Area and joined <a href="https://vectoratomic.com" target="_blank" rel="noopener">Vector Atomic</a> as a scientist. For several years, I focused on R&D for a suite of new optical atomic clocks. In collaboration with a team at <a href="https://www.nist.gov" target="_blank" rel="noopener">NIST Boulder</a>, we developed a low-power ultracold strontium clock platform that integrated metasurface optics. I also filed a patent for a novel approach to designing the electromagnetics for this platform, using a simulated annealing algorithm and a Monte Carlo simulation of strontium atom trajectories. On another project, we developed first-in-class iodine vapor clocks, ultimately deploying them on a <a href="https://www.nzdf.mil.nz/navy" target="_blank" rel="noopener">New Zealand Navy</a> vessel off the coast of Hawaii for the <a href="https://www.cpf.navy.mil/rimpac" target="_blank" rel="noopener">RIMPAC 2022</a> exercises. To ensure these complex systems remained locked and healthy without technical staff, I developed and deployed deep learning models to identify and correct for common issues in the clock systems.</p>
	<p>Spending more time in the Bay Area, I began exploring startups and entrepreneurship. Having self-studied machine learning for about a year, I looked for full-time roles combining ML and software development. I connected with the founding team at Delfi Labs, focused on financial risk management and algorithmic hedging. I joined as CTO in 2023, leading the technical development of the platform, and we launched the company's first product during a five-month "incubation" sprint in Seoul, South Korea. I left Delfi in 2026 and am now a senior staff applied scientist at <a href="https://www.ionq.com" target="_blank" rel="noopener">IonQ</a>. Along the way, I have also taken on technical consulting work.</p>
	<p>Though I relocated from the Bay Area to Las Vegas, I maintain a heavy travel schedule to the EU, Japan, and other global locations.</p>
	</div>
</section>

<style>
	.split {
		display: grid;
		gap: 1.5rem 4rem;
	}
	.text {
		display: grid;
		gap: 1.1rem;
		max-width: 44rem;
	}
	.short p:first-child {
		font-size: clamp(1.3rem, 2.2vw, 1.75rem);
		line-height: 1.35;
	}
	.history {
		background: var(--panel);
	}
	li {
		display: grid;
		gap: 0 1.5rem;
		padding: 0.85rem 0;
		border-bottom: 1px solid #ffffff1f;
	}
	strong {
		font-weight: 600;
	}
	.when {
		color: var(--dim);
	}
	@media (min-width: 900px) {
		.split {
			grid-template-columns: 1fr 2fr;
		}
		li {
			grid-template-columns: 8rem 1.3fr 1fr;
		}
	}
</style>
