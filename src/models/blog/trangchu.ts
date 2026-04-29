import {
	layDanhSachThe,
	layTatCaBaiViet,
	luuDanhSachBaiViet,
} from '@/services/Blog/Trangchu';
import { useCallback, useRef, useState } from 'react';

const SO_LUONG_MOI_TRANG = 9;

export default () => {
	const [danhSachBaiViet, setDanhSachBaiViet] = useState<Blog.BaiViet[]>([]);
	const [danhSachThe, setDanhSachThe] = useState<Blog.The[]>([]);
	const [dangTai, setDangTai] = useState<boolean>(false);
	const [tongSoBaiViet, setTongSoBaiViet] = useState<number>(0);
	const [trangHienTai, setTrangHienTai] = useState<number>(1);
	const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState<string>('');
	const [tagDangChon, setTagDangChon] = useState<string>('');

	const thoiGianDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);

	const layBaiVietTheoId = (id: string): Blog.BaiViet | undefined => {
		return layTatCaBaiViet().find((bv) => bv.id === id);
	};

	const tangLuotXem = (id: string): void => {
		const danhSach = layTatCaBaiViet();
		const viTri = danhSach.findIndex((bv) => bv.id === id);
		if (viTri !== -1) {
			danhSach[viTri].luotXem += 1;
			luuDanhSachBaiViet(danhSach);
		}
	};

	const themBaiViet = (baiViet: Omit<Blog.BaiViet, 'id' | 'luotXem' | 'ngayDang'>): Blog.BaiViet => {
		const danhSach = layTatCaBaiViet();
		const baiVietMoi: Blog.BaiViet = {
			...baiViet,
			id: `bv-${Date.now()}`,
			luotXem: 0,
			ngayDang: new Date().toISOString().split('T')[0],
		};
		luuDanhSachBaiViet([...danhSach, baiVietMoi]);
		return baiVietMoi;
	};

	const suaBaiViet = (id: string, capNhat: Partial<Blog.BaiViet>): void => {
		const danhSach = layTatCaBaiViet();
		const viTri = danhSach.findIndex((bv) => bv.id === id);
		if (viTri !== -1) {
			danhSach[viTri] = { ...danhSach[viTri], ...capNhat };
			luuDanhSachBaiViet(danhSach);
		}
	};

	const xoaBaiViet = (id: string): void => {
		const danhSach = layTatCaBaiViet().filter((bv) => bv.id !== id);
		luuDanhSachBaiViet(danhSach);
	};

	const layBaiVietCoLoc = (thamSo: Blog.ThamSoTimKiem): Blog.KetQuaPhanTrang => {
		const { tuKhoa = '', tagId = '', trang = 1, soLuongMoiTrang = 9 } = thamSo;
		const tatCa = layTatCaBaiViet().filter((bv) => bv.trangThai === ('da_dang' as Blog.TrangThaiBaiViet));

		const danhSachLoc = tatCa.filter((bv) => {
			const khopTuKhoa = tuKhoa ? bv.tieuDe.toLowerCase().includes(tuKhoa.toLowerCase()) : true;
			const khopTag = tagId ? bv.cacThe.some((t) => t.id === tagId) : true;
			return khopTuKhoa && khopTag;
		});

		const batDau = (trang - 1) * soLuongMoiTrang;
		const ketThuc = batDau + soLuongMoiTrang;

		return {
			danhSachBaiViet: danhSachLoc.slice(batDau, ketThuc),
			tongSo: danhSachLoc.length,
			trang,
			soLuongMoiTrang,
		};
	};

	const taiDanhSachBaiViet = useCallback(
		(thamSo?: Partial<Blog.ThamSoTimKiem>) => {
			setDangTai(true);
			const ketQua = layBaiVietCoLoc({
				tuKhoa: thamSo?.tuKhoa ?? tuKhoaTimKiem,
				tagId: thamSo?.tagId ?? tagDangChon,
				trang: thamSo?.trang ?? trangHienTai,
				soLuongMoiTrang: SO_LUONG_MOI_TRANG,
			});
			setDanhSachBaiViet(ketQua.danhSachBaiViet);
			setTongSoBaiViet(ketQua.tongSo);
			setDangTai(false);
		},
		[tuKhoaTimKiem, tagDangChon, trangHienTai],
	);

	const taiDanhSachThe = useCallback(() => {
		const cacThe = layDanhSachThe();
		setDanhSachThe(cacThe);
	}, []);

	const timKiemVoiDebounce = useCallback(
		(tuKhoa: string) => {
			setTuKhoaTimKiem(tuKhoa);
			setTrangHienTai(1);
			if (thoiGianDebounce.current) clearTimeout(thoiGianDebounce.current);
			thoiGianDebounce.current = setTimeout(() => {
				taiDanhSachBaiViet({ tuKhoa, trang: 1, tagId: tagDangChon });
			}, 300);
		},
		[tagDangChon, taiDanhSachBaiViet],
	);

	const locTheoTag = useCallback(
		(tagId: string) => {
			const tagMoi = tagId === tagDangChon ? '' : tagId;
			setTagDangChon(tagMoi);
			setTrangHienTai(1);
			taiDanhSachBaiViet({ tagId: tagMoi, trang: 1, tuKhoa: tuKhoaTimKiem });
		},
		[tagDangChon, tuKhoaTimKiem, taiDanhSachBaiViet],
	);

	const chuyenTrang = useCallback(
		(trang: number) => {
			setTrangHienTai(trang);
			taiDanhSachBaiViet({ trang });
		},
		[taiDanhSachBaiViet],
	);

	const datLaiBoLoc = useCallback(() => {
		setTuKhoaTimKiem('');
		setTagDangChon('');
		setTrangHienTai(1);
		taiDanhSachBaiViet({ tuKhoa: '', tagId: '', trang: 1 });
	}, [taiDanhSachBaiViet]);

	return {
		danhSachBaiViet,
		danhSachThe,
		dangTai,
		tongSoBaiViet,
		trangHienTai,
		tuKhoaTimKiem,
		tagDangChon,
		soLuongMoiTrang: SO_LUONG_MOI_TRANG,
		layBaiVietTheoId,
		tangLuotXem,
		themBaiViet,
		suaBaiViet,
		xoaBaiViet,
		taiDanhSachBaiViet,
		taiDanhSachThe,
		timKiemVoiDebounce,
		locTheoTag,
		chuyenTrang,
		datLaiBoLoc,
	};
};
