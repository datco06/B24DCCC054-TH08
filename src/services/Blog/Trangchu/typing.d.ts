declare namespace Blog {
	const enum TrangThaiBaiViet {
		NHAP = 'nhap',
		DA_DANG = 'da_dang',
	}

	interface The {
		id: string;
		ten: string;
		soLuongBaiViet: number;
	}

	interface BaiViet {
		id: string;
		tieuDe: string;
		slug: string;
		tomTat: string;
		noiDung: string;
		anhDaiDien: string;
		tacGia: string;
		ngayDang: string;
		trangThai: TrangThaiBaiViet;
		cacThe: The[];
		luotXem: number;
	}

	interface ThamSoTimKiem {
		tuKhoa?: string;
		tagId?: string;
		trang?: number;
		soLuongMoiTrang?: number;
	}

	interface KetQuaPhanTrang {
		danhSachBaiViet: BaiViet[];
		tongSo: number;
		trang: number;
		soLuongMoiTrang: number;
	}
}
