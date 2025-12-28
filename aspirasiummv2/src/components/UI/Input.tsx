import React from 'react';

type InputProps = {
	label: string;
	name: string;
	placeholder?: string;
	type?: string;
	value: string;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	className?: string;
};

const Input: React.FC<InputProps> = ({
	label,
	name,
	placeholder = '',
	type = 'text',
	value,
	onChange,
	className = '',
}) => {
	return (
		<label className={`flex flex-col gap-2 text-gray-700 text-sm ${className}`}>
			<span className="font-medium">{label}</span>
			<input
				name={name}
				type={type}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red"
				required
			/>
		</label>
	);
};

export default Input;
