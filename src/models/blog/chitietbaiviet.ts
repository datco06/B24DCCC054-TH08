import { layTatCaBaiViet, luuDanhSachBaiViet } from '@/services/Blog/Trangchu';
import { useCallback, useState } from 'react';

export default () => {
	const [baiViet, setBaiViet] = useState<Blog.BaiViet>();
	const [baiVietLienQuan, setBaiVietLienQuan] = useState<Blog.BaiViet[]>([]);
	const [dangTai, setDangTai] = useState<boolean>(false);

	const taiChiTietBaiViet = useCallback((id: string) => {
		setDangTai(true);
		const danhSach = layTatCaBaiViet();
		const viTri = danhSach.findIndex((bv) => bv.id === id);

		if (viTri !== -1) {
			// Tăng lượt xem
			danhSach[viTri].luotXem += 1;
			luuDanhSachBaiViet(danhSach);

			const baiVietHienTai = danhSach[viTri];
			setBaiViet(baiVietHienTai);

			// Lấy bài viết liên quan (cùng thẻ, khác bài hiện tại, đang xuất bản)
			const tagIds = baiVietHienTai.cacThe.map((t) => t.id);
			const lienQuan = danhSach
				.filter(
					(bv) =>
						bv.id !== id && bv.trangThai === ('da_dang' as Blog.TrangThaiBaiViet) && bv.cacThe.some((t) => tagIds.includes(t.id)),
				)
				.slice(0, 3);

			setBaiVietLienQuan(lienQuan);
		} else {
			setBaiViet(undefined);
			setBaiVietLienQuan([]);
		}

		setDangTai(false);
	}, []);

	return {
		baiViet,
		baiVietLienQuan,
		dangTai,
		taiChiTietBaiViet,
	};
};
