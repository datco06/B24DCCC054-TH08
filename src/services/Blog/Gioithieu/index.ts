const thongTinTacGiaMacDinh: Blog.ThongTinTacGia = {
	anhDaiDien: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
	ten: 'Nguyễn Quang Đạt',
	chucDanh: 'Fullstack Developer / Tech Blogger',
	tieuSu:
		'Xin chào! Mình là Nguyễn Quang Đạt, một lập trình viên đam mê với việc xây dựng các ứng dụng web tối ưu và đẹp mắt. Với hơn 3 năm kinh nghiệm làm việc với các công nghệ hiện đại như React, Node.js và TypeScript, mình luôn mong muốn chia sẻ những kiến thức thực tế và kinh nghiệm lập trình thông qua blog này. Ngoài việc viết code, mình cũng rất thích đọc sách về công nghệ, thiết kế UI/UX và tham gia các cộng đồng mã nguồn mở.',
	kyNang: [
		'React.js',
		'TypeScript',
		'UmiJS',

	],
	mangXaHoi: {
		github: 'https://github.com/nguyenquangdat',
		linkedin: 'https://linkedin.com/in/nguyenquangdat',
		facebook: 'https://facebook.com/nguyenquangdat',
		twitter: 'https://twitter.com/nguyenquangdat',
		email: 'mailto:datco@gmail.com',
	},
};

export const layThongTinTacGia = (): Blog.ThongTinTacGia => {
	// Giả lập gọi API hoặc lấy từ localStorage nếu muốn
	return thongTinTacGiaMacDinh;
};
