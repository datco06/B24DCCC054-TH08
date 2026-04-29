import { layDanhSachThe, layTatCaBaiViet, luuDanhSachBaiViet } from '@/services/Blog/Trangchu';
import { message } from 'antd';
import { useCallback, useState } from 'react';

export default () => {
	const [danhSachBaiViet, setDanhSachBaiViet] = useState<Blog.BaiViet[]>([]);
	const [danhSachThe, setDanhSachThe] = useState<Blog.The[]>([]);
	const [dangTai, setDangTai] = useState<boolean>(false);

	const taiDuLieu = useCallback(() => {
		setDangTai(true);
		const tatCa = layTatCaBaiViet();
		// Sắp xếp mới nhất lên đầu
		tatCa.sort((a, b) => new Date(b.ngayDang).getTime() - new Date(a.ngayDang).getTime());
		setDanhSachBaiViet(tatCa);
		setDanhSachThe(layDanhSachThe());
		setDangTai(false);
	}, []);

	const themBaiViet = useCallback(
		(baiViet: Omit<Blog.BaiViet, 'id' | 'luotXem' | 'ngayDang' | 'cacThe'> & { cacTheIds: string[] }) => {
			const danhSach = layTatCaBaiViet();
			const theDaChon = layDanhSachThe().filter((t) => baiViet.cacTheIds.includes(t.id));

			const baiVietMoi: Blog.BaiViet = {
				id: `bv-${Date.now()}`,
				tieuDe: baiViet.tieuDe,
				slug: baiViet.slug,
				tomTat: baiViet.tomTat,
				noiDung: baiViet.noiDung,
				anhDaiDien: baiViet.anhDaiDien,
				tacGia: baiViet.tacGia || 'Nguyễn Quang Đạt',
				ngayDang: new Date().toISOString().split('T')[0],
				trangThai: baiViet.trangThai,
				cacThe: theDaChon,
				luotXem: 0,
			};

			luuDanhSachBaiViet([...danhSach, baiVietMoi]);
			message.success('Thêm bài viết thành công!');
			taiDuLieu();
		},
		[taiDuLieu],
	);

	const suaBaiViet = useCallback(
		(
			id: string,
			capNhat: Partial<Omit<Blog.BaiViet, 'cacThe'>> & { cacTheIds?: string[] },
		) => {
			const danhSach = layTatCaBaiViet();
			const viTri = danhSach.findIndex((bv) => bv.id === id);

			if (viTri !== -1) {
				const theDaChon = capNhat.cacTheIds
					? layDanhSachThe().filter((t) => capNhat.cacTheIds!.includes(t.id))
					: danhSach[viTri].cacThe;

				const dS = [...danhSach];
				dS[viTri] = {
					...dS[viTri],
					...capNhat,
					cacThe: theDaChon,
				};

				luuDanhSachBaiViet(dS);
				message.success('Cập nhật bài viết thành công!');
				taiDuLieu();
			} else {
				message.error('Không tìm thấy bài viết!');
			}
		},
		[taiDuLieu],
	);

	const xoaBaiViet = useCallback(
		(id: string) => {
			const danhSach = layTatCaBaiViet().filter((bv) => bv.id !== id);
			luuDanhSachBaiViet(danhSach);
			message.success('Xóa bài viết thành công!');
			taiDuLieu();
		},
		[taiDuLieu],
	);

	return {
		danhSachBaiViet,
		danhSachThe,
		dangTai,
		taiDuLieu,
		themBaiViet,
		suaBaiViet,
		xoaBaiViet,
	};
};
