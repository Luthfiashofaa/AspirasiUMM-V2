const Line = ({ className = '' }: { className?: string }) => (
	<div className={`h-3 rounded bg-slate-100/70 ${className}`} />
);

const Block = ({ className = '' }: { className?: string }) => (
	<div className={`rounded bg-slate-100/70 ${className}`} />
);

const Avatar = ({ className = '' }: { className?: string }) => (
	<div className={`rounded-full bg-slate-100/70 ${className}`} />
);

// Hero Section shimmer — mirrors components/LandingPage/HeroSection.tsx
export const HeroSectionShimmer = () => (
	<section className="relative animate-pulse bg-cream-bg px-4 py-5 md:py-1 overflow-hidden">
		{/* Soft background blobs (represented as blocks) */}
		<div className="absolute inset-0 opacity-20 pointer-events-none">
			<Block className="absolute -top-40 -right-40 h-80 w-80 rounded-full" />
			<Block className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full" />
		</div>

		<div className="relative z-10 mx-auto max-w-7xl">
			{/* Main Hero Content */}
			<div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-0">
				{/* Left Content */}
				<div className="space-y-6 md:space-y-6 flex flex-col justify-center py-8 md:py-0 pr-0 md:pr-8 px-10">
					<div className="space-y-2 md:space-y-3">
						{/* Title split across 3 lines */}
						<Line className="h-8 md:h-10 w-56 md:w-80" />
						<Line className="h-8 md:h-10 w-56 md:w-80" />
						<Line className="h-8 md:h-10 w-56 md:w-80" />
					</div>

					{/* Description paragraph */}
					<div className="space-y-2">
						<Line className="h-4 w-4/5" />
						<Line className="h-4 w-3/5" />
						<Line className="h-4 w-2/5 hidden md:block" />
					</div>

					{/* CTA button */}
					<div>
						<Block className="h-10 w-48 rounded" />
					</div>
				</div>

				{/* Right Content - Student Image Full Height */}
				<div className="relative w-full h-96 md:h-[600px] flex items-end justify-end px-6 md:px-0">
					<Block className="h-full w-full max-w-[520px] rounded-lg" />
				</div>
			</div>

			{/* Feature Cards - Floating/Overlapping */}
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 -mt-24 md:-mt-16 relative z-20 px-4 md:px-12">
				{/* Card 1: Pengaduan */}
				<div className="bg-white rounded-lg shadow-xl p-10 md:p-12 flex flex-col items-center text-center border border-gray-100">
					<Avatar className="mb-6 h-16 md:h-20 w-16 md:w-20" />
					<Line className="h-5 w-48" />
				</div>

				{/* Card 2: Laporan Statistik Pengaduan */}
				<div className="bg-white rounded-lg shadow-xl p-10 md:p-12 flex flex-col items-center text-center border border-gray-100">
					<Avatar className="mb-6 h-16 md:h-20 w-16 md:w-20" />
					<Line className="h-5 w-72" />
				</div>
			</div>
		</div>
	</section>
);

// AboutUs Section shimmer — mirrors components/LandingPage/AboutUs.tsx
export const AboutUsShimmer = () => (
	<section className="animate-pulse bg-white px-14 py-16 md:py-24 overflow-hidden">
		<div className="mx-auto max-w-7xl">
			<div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
				{/* Left Content */}
				<div className="space-y-6">
					<div className="space-y-3">
						<Line className="h-10 w-64" />
					</div>

					<div className="space-y-3">
						<Line className="h-4 w-full" />
						<Line className="h-4 w-full" />
						<Line className="h-4 w-5/6" />
						<Line className="h-4 w-full" />
						<Line className="h-4 w-4/5" />
						<Line className="h-4 w-full" />
						<Line className="h-4 w-3/4" />
					</div>
				</div>

				{/* Right Content - Image */}
				<div className="relative flex justify-center">
					<Block className="w-full h-96 md:h-[500px] rounded-2xl shadow-xl" />
					<div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-100/50 rounded-2xl blur-2xl"></div>
				</div>
			</div>
		</div>
	</section>
);

// Layanan Section shimmer — mirrors components/LandingPage/Layanan.tsx
export const LayananShimmer = () => (
	<section className="animate-pulse bg-cream-bg px-14 py-16 md:py-24">
		<div className="mx-auto max-w-7xl">
			<div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
				{/* Left Content - Image */}
				<div className="flex justify-start">
					<Block className="w-full h-96 md:h-[500px] rounded-2xl" />
				</div>

				{/* Right Content - Text */}
				<div className="space-y-6">
					<div className="space-y-3">
						<Line className="h-10 w-80" />
						<Line className="h-10 w-72" />
						<Line className="h-10 w-64" />
					</div>

					<div className="space-y-3">
						<Line className="h-4 w-full" />
						<Line className="h-4 w-full" />
						<Line className="h-4 w-5/6" />
						<Line className="h-4 w-full" />
						<Line className="h-4 w-4/5" />
					</div>
				</div>
			</div>
		</div>
	</section>
);

// OurServices Section shimmer — mirrors components/LandingPage/OurServices.tsx
export const OurServicesShimmer = () => (
	<section className="animate-pulse bg-white px-14 py-16 md:py-24">
		<div className="mx-auto max-w-7xl">
			{/* Section Title */}
			<div className="text-center mb-16">
				<Line className="h-10 w-64 mx-auto" />
			</div>

			{/* Service Cards Grid */}
			<div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-12">
				{[1, 2, 3].map((item) => (
					<div
						key={item}
						className="bg-white border border-gray-200 rounded-lg p-8 shadow-xl flex flex-col items-center text-center"
					>
						{/* Icon */}
						<div className="mb-6">
							<Block className="w-12 h-12 rounded-lg" />
						</div>

						{/* Title */}
						<Line className="h-6 w-48 mb-4" />

						{/* Description */}
						<div className="space-y-2 w-full">
							<Line className="h-3 w-full" />
							<Line className="h-3 w-5/6 mx-auto" />
							<Line className="h-3 w-4/5 mx-auto" />
						</div>
					</div>
				))}
			</div>
		</div>
	</section>
);

// StudentsReview Section shimmer — mirrors components/LandingPage/StudentsReview.tsx
export const StudentsReviewShimmer = () => (
	<section className="animate-pulse bg-white px-4 md:px-14 py-20 md:py-2 pb-10">
		<div className="mx-auto max-w-7xl space-y-12 pb-10">
			<Line className="h-10 w-80 mx-auto" />

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
				{[1, 2].map((item) => (
					<article
						key={item}
						className="bg-white rounded-md shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-gray-100 p-8 md:p-10 flex flex-col gap-6"
					>
						<div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
							<Avatar className="w-28 h-28 md:w-32 md:h-32 shrink-0" />

							<div className="flex-1 space-y-2 w-full">
								<div className="flex items-start justify-between gap-3">
									<div className="space-y-2">
										<Line className="h-6 w-40" />
										<div className="flex items-center gap-1">
											{[1, 2, 3, 4, 5].map((star) => (
												<Block key={star} className="w-5 h-5 rounded" />
											))}
										</div>
									</div>
								</div>

								<div className="space-y-2 pt-2">
									<Line className="h-4 w-full" />
									<Line className="h-4 w-5/6" />
									<Line className="h-4 w-4/5" />
								</div>
							</div>
						</div>
					</article>
				))}
			</div>
		</div>
	</section>
);

// Footer shimmer — mirrors components/LandingPage/Footer.tsx
export const FooterShimmer = () => (
	<footer className="animate-pulse bg-brand-blue text-white px-6 md:px-12 lg:px-20 py-12 md:py-16">
		<div className="max-w-6xl mx-auto space-y-8">
			<Line className="h-8 w-64 mx-auto bg-white/30" />

			<div className="relative">
				<div className="hidden md:block absolute left-4 right-4 top-7 h-px bg-white/40" />
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative">
					{[1, 2, 3].map((item) => (
						<div key={item} className="flex flex-col items-center text-center space-y-3">
							<Avatar className="w-14 h-14 bg-white/30" />
							<div className="space-y-2 w-full">
								<Line className="h-3 w-5/6 mx-auto bg-white/30" />
								<Line className="h-3 w-4/5 mx-auto bg-white/30" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	</footer>
);

// Named export group for discoverability
export default {
	HeroSectionShimmer,
	AboutUsShimmer,
	LayananShimmer,
	OurServicesShimmer,
	StudentsReviewShimmer,
	FooterShimmer,
};

