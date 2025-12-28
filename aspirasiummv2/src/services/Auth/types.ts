export type User = {
	 id: number;
	 name: string;
	 nim: string;
	 email?: string;
	 role?: string;
	 avatar?: string;
};

export type AuthResponse = {
	 token: string;
	 user: User;
};
