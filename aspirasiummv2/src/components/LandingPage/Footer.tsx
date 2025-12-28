import React from 'react';
import { FooterShimmer } from '../UI/Shimmer';

const contactItems = [
	{
		label: 'Jl. Raya Tlogomas No.246, Babatan, Tegalgondo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65144',
		icon: (
			<svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor" aria-hidden>
				<path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 112.5-2.5A2.5 2.5 0 0112 11.5z" />
			</svg>
		),
	},
	{
		label: '0341-712899',
		icon: (
			<svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor" aria-hidden>
				<path d="M20.487 16.868l-3.18-.364a2 2 0 00-1.663.571l-1.845 1.846a14.92 14.92 0 01-6.72-6.72l1.846-1.845a2 2 0 00.571-1.663l-.364-3.18A2 2 0 007.15 3H5.01A2 2 0 003 5.154 17 17 0 0020.846 23a2 2 0 002.154-2.01v-2.14a2 2 0 00-2.513-1.982z" />
			</svg>
		),
	},
	{
		label: 'aspirasikita.umm@webmail.umm.ac.id',
		icon: (
			<svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor" aria-hidden>
				<path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.236l-8 4.5-8-4.5V6l8 4.5L20 6z" />
			</svg>
		),
	},
];

type FooterProps = {
	loading?: boolean;
};

const Footer: React.FC<FooterProps> = ({ loading = false }) => {
	if (loading) {
		return <FooterShimmer />;
	}

	return (
		<footer className="bg-brand-blue text-white px-6 md:px-12 lg:px-20 py-12 md:py-16">
			<div className="max-w-6xl mx-auto space-y-8">
				<h2 className="text-center text-xl md:text-2xl font-bold tracking-wide">GET IN TOUCH</h2>

				<div className="relative">
					<div className="hidden md:block absolute left-4 right-4 top-7 h-px bg-white/40" />
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative">
						{contactItems.map((item) => (
							<div key={item.label} className="flex flex-col items-center text-center space-y-3">
								<div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
									{item.icon}
								</div>
								<p className="text-sm md:text-base leading-relaxed max-w-xs">{item.label}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
