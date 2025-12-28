import React from 'react';
import { StudentsReviewShimmer } from '../UI/Shimmer';

type Review = {
	name: string;
	quote: string;
	rating: number;
	avatar: string;
};

const reviews: Review[] = [
	{
		name: 'Krishnaliza Zulfasha',
		quote:
			'Layanan pengaduan ini sangat membantu! Saya bisa melaporkan masalah fasilitas dengan mudah, dan responnya cepat',
		rating: 5,
		avatar:
			'/lisa.jpg',
	},
	{
		name: 'Nadhira Ulya Nisa',
		quote:
			'Proses pelacakan pengaduan sangat transparan, jadi saya tahu laporan saya sedang diproses',
		rating: 5,
		avatar:
			'/nara.jpg',
	},
];

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 20 20"
		fill="currentColor"
		className={className}
	>
		<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.175 3.617a1 1 0 00.95.69h3.8c.969 0 1.371 1.24.588 1.81l-3.076 2.235a1 1 0 00-.364 1.118l1.175 3.617c.3.921-.755 1.688-1.54 1.118l-3.076-2.235a1 1 0 00-1.176 0l-3.076 2.235c-.784.57-1.838-.197-1.539-1.118l1.175-3.617a1 1 0 00-.364-1.118L2.536 9.044c-.783-.57-.38-1.81.588-1.81h3.8a1 1 0 00.95-.69l1.175-3.617z" />
	</svg>
);

type StudentsReviewProps = {
	loading?: boolean;
};

const StudentsReview: React.FC<StudentsReviewProps> = ({ loading = false }) => {
	if (loading) {
		return <StudentsReviewShimmer />;
	}

	return (
		<section className="bg-white px-4 md:px-14 py-20 md:py-2 pb-10">
			<div className="mx-auto max-w-7xl space-y-12 pb-10">
				<h2 className="text-center text-3xl md:text-4xl lg:text-3xl font-bold text-gray-900">
					WHAT STUDENTS SAY
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
					{reviews.map((review) => (
						<article
							key={review.name}
							className="bg-white rounded-md shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-gray-100 p-8 md:p-10 flex flex-col gap-6"
						>
							<div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
								<div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-brand-red flex items-center justify-center overflow-hidden shrink-0">
									<img
										src={review.avatar}
										alt={review.name}
										className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-full"
									/>
								</div>

								<div className="flex-1 space-y-2 w-full">
									<div className="flex items-start justify-between gap-3">
										<div>
											<h3 className="text-lg md:text-xl font-semibold text-gray-900">{review.name}</h3>
											<div className="flex items-center gap-1 mt-1 text-amber-400">
												{Array.from({ length: review.rating }).map((_, index) => (
													<StarIcon key={index} className="w-5 h-5" />
												))}
											</div>
										</div>
										<span className="text-2xl text-gray-700">“</span>
									</div>

									<p className="text-base md:text-lg text-gray-800 leading-relaxed pt-2">{review.quote}</p>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default StudentsReview;
