import { layThongTinTacGia } from '@/services/Blog/Gioithieu';
import { useCallback, useState } from 'react';

export default () => {
	const [thongTinTacGia, setThongTinTacGia] = useState<Blog.ThongTinTacGia>();
	const [dangTai, setDangTai] = useState<boolean>(false);

	const taiThongTin = useCallback(() => {
		setDangTai(true);
		// Mô phỏng độ trễ network nếu cần
		const thongTin = layThongTinTacGia();
		setThongTinTacGia(thongTin);
		setDangTai(false);
	}, []);

	return {
		thongTinTacGia,
		dangTai,
		taiThongTin,
	};
};
