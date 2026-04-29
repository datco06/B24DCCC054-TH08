declare namespace Blog {
	interface MangXaHoi {
		github: string;
		linkedin: string;
		facebook: string;
		twitter: string;
		email: string;
	}

	interface ThongTinTacGia {
		anhDaiDien: string;
		ten: string;
		chucDanh: string;
		tieuSu: string;
		kyNang: string[];
		mangXaHoi: MangXaHoi;
	}
}
