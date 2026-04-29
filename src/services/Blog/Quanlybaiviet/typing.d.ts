declare namespace Blog {
	interface FormBaiVietProps {
		hienThiModal: boolean;
		dongModal: () => void;
		baiVietSua: BaiViet | null;
		danhSachThe: The[];
		onFinish: (values: any) => void;
	}
}
