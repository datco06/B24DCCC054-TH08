import { layDanhSachThe, layTatCaBaiViet, luuDanhSachThe } from '@/services/Blog/Trangchu';
import { message } from 'antd';
import { useCallback, useState } from 'react';

export default () => {
	const [danhSachThe, setDanhSachThe] = useState<Blog.The[]>([]);
	const [dangTai, setDangTai] = useState<boolean>(false);

	const taiDuLieu = useCallback(() => {
		setDangTai(true);
		const tatCaThe = layDanhSachThe();
		const tatCaBaiViet = layTatCaBaiViet();

		// Tự động tính toán số lượng bài viết đang dùng thẻ này
		const danhSachTheCapNhat = tatCaThe.map((the) => {
			const soLuong = tatCaBaiViet.filter((bv) => 
				bv.cacThe.some((t) => t.id === the.id)
			).length;
			return { ...the, soLuongBaiViet: soLuong };
		});

		setDanhSachThe(danhSachTheCapNhat);
		setDangTai(false);
	}, []);

	const themThe = useCallback(
		(the: Omit<Blog.The, 'id' | 'soLuongBaiViet'>) => {
			const danhSach = layDanhSachThe();
			// Kiểm tra trùng tên thẻ
			if (danhSach.some((t) => t.ten.toLowerCase() === the.ten.toLowerCase())) {
				message.error('Tên thẻ đã tồn tại!');
				return false;
			}

			const theMoi: Blog.The = {
				id: `tag-${Date.now()}`,
				ten: the.ten,
				soLuongBaiViet: 0,
			};

			luuDanhSachThe([...danhSach, theMoi]);
			message.success('Thêm thẻ thành công!');
			taiDuLieu();
			return true;
		},
		[taiDuLieu],
	);

	const suaThe = useCallback(
		(id: string, capNhat: Omit<Blog.The, 'id' | 'soLuongBaiViet'>) => {
			const danhSach = layDanhSachThe();
			const viTri = danhSach.findIndex((t) => t.id === id);

			if (viTri !== -1) {
				// Kiểm tra trùng lặp nếu đổi tên sang tên khác
				if (
					danhSach.some((t) => t.id !== id && t.ten.toLowerCase() === capNhat.ten.toLowerCase())
				) {
					message.error('Tên thẻ đã tồn tại!');
					return false;
				}

				const dS = [...danhSach];
				dS[viTri] = {
					...dS[viTri],
					ten: capNhat.ten,
				};

				luuDanhSachThe(dS);
				message.success('Cập nhật thẻ thành công!');
				taiDuLieu();
				return true;
			}
			return false;
		},
		[taiDuLieu],
	);

	const xoaThe = useCallback(
		(id: string) => {
			const danhSach = layDanhSachThe();
			const tatCaBaiViet = layTatCaBaiViet();
			
			// Tính lại số bài viết đang dùng thẻ này (để phòng trường hợp data từ localStorage chưa được đồng bộ)
			const dangSuDung = tatCaBaiViet.some((bv) => bv.cacThe.some((t) => t.id === id));
			
			if (dangSuDung) {
				message.error('Không thể xóa thẻ đang được sử dụng trong bài viết!');
				return false;
			}

			const dSMoi = danhSach.filter((t) => t.id !== id);
			luuDanhSachThe(dSMoi);
			message.success('Xóa thẻ thành công!');
			taiDuLieu();
			return true;
		},
		[taiDuLieu],
	);

	return {
		danhSachThe,
		dangTai,
		taiDuLieu,
		themThe,
		suaThe,
		xoaThe,
	};
};
