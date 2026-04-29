
const KHOA_LUU_TRU_BAI_VIET = 'blog_danh_sach_bai_viet';
const KHOA_LUU_TRU_THE = 'blog_danh_sach_the';

const danhSachTheMacDinh: Blog.The[] = [
	{ id: 'the-1', ten: 'React', soLuongBaiViet: 2 },
	{ id: 'the-2', ten: 'TypeScript', soLuongBaiViet: 1 },
	{ id: 'the-3', ten: 'UmiJS', soLuongBaiViet: 1 },
	{ id: 'the-4', ten: 'CSS', soLuongBaiViet: 1 },
	{ id: 'the-5', ten: 'JavaScript', soLuongBaiViet: 1 },
];

const danhSachBaiVietMacDinh: Blog.BaiViet[] = [
	{
		id: 'bv-1',
		tieuDe: 'Bắt đầu với React và UmiJS',
		slug: 'bat-dau-voi-react-va-umijs',
		tomTat: 'Hướng dẫn khởi tạo dự án React sử dụng framework UmiJS, cấu hình routes và layout cơ bản.',
		noiDung:
			'# Bắt đầu với React và UmiJS\n\nUmiJS là một framework React mạnh mẽ...\n\n## Cài đặt\n\n```bash\nnpm create umi@latest\n```\n\n## Cấu hình routes\n\nRoutes được khai báo trong `config/routes.ts`.',
		anhDaiDien: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-03-01',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[0], danhSachTheMacDinh[2]],
		luotXem: 128,
	},
	{
		id: 'bv-2',
		tieuDe: 'TypeScript nâng cao: Generic và Utility Types',
		slug: 'typescript-nang-cao-generic-utility-types',
		tomTat: 'Khám phá các tính năng nâng cao của TypeScript như Generic, Conditional Types và các Utility Types phổ biến.',
		noiDung:
			'# TypeScript nâng cao\n\n## Generic\n\nGeneric cho phép viết code linh hoạt hơn...\n\n```typescript\nfunction identity<T>(arg: T): T {\n  return arg;\n}\n```',
		anhDaiDien: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-03-10',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[1], danhSachTheMacDinh[4]],
		luotXem: 95,
	},
	{
		id: 'bv-3',
		tieuDe: 'Thiết kế UI đẹp với Ant Design',
		slug: 'thiet-ke-ui-dep-voi-ant-design',
		tomTat: 'Tổng hợp các component và pattern thiết kế giao diện chuyên nghiệp sử dụng thư viện Ant Design.',
		noiDung:
			'# Ant Design\n\nAnt Design là thư viện UI component cho React...\n\n## Cài đặt\n\n```bash\nnpm install antd\n```',
		anhDaiDien: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-03-18',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[0], danhSachTheMacDinh[3]],
		luotXem: 210,
	},
	{
		id: 'bv-4',
		tieuDe: 'CSS Grid Layout toàn tập',
		slug: 'css-grid-layout-toan-tap',
		tomTat: 'Hướng dẫn đầy đủ về CSS Grid từ cơ bản đến nâng cao, giúp bố cục trang web linh hoạt và responsive.',
		noiDung:
			'# CSS Grid Layout\n\nCSS Grid là một hệ thống bố cục 2 chiều mạnh mẽ...\n\n```css\n.container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}\n```',
		anhDaiDien: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-04-01',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[3]],
		luotXem: 74,
	},
	{
		id: 'bv-5',
		tieuDe: 'Quản lý State với useModel trong UmiJS',
		slug: 'quan-ly-state-voi-usemodel-umijs',
		tomTat: 'Hướng dẫn sử dụng useModel hook trong UmiJS để quản lý state toàn cục một cách đơn giản và hiệu quả.',
		noiDung: '# useModel trong UmiJS\n\nuseModel là hook cho phép share state giữa các component...',
		anhDaiDien: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-04-10',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[0], danhSachTheMacDinh[2]],
		luotXem: 156,
	},
	{
		id: 'bv-6',
		tieuDe: 'JavaScript ES2024 - Những tính năng mới nhất',
		slug: 'javascript-es2024-tinh-nang-moi',
		tomTat: 'Tổng hợp các tính năng mới được giới thiệu trong ES2024, bao gồm Array grouping, Promise.withResolvers và nhiều hơn nữa.',
		noiDung: '# JavaScript ES2024\n\nCác tính năng mới trong ES2024...',
		anhDaiDien: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-04-20',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[4]],
		luotXem: 88,
	},
	{
		id: 'bv-7',
		tieuDe: 'Tối ưu hiệu năng React App',
		slug: 'toi-uu-hieu-nang-react-app',
		tomTat: 'Các kỹ thuật tối ưu hiệu năng React: memo, useMemo, useCallback, lazy loading và code splitting.',
		noiDung: '# Tối ưu hiệu năng React\n\n## React.memo\n\nNgăn component re-render không cần thiết...',
		anhDaiDien: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-05-01',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[0]],
		luotXem: 302,
	},
	{
		id: 'bv-8',
		tieuDe: 'Xây dựng REST API với Node.js và Express',
		slug: 'xay-dung-rest-api-nodejs-express',
		tomTat: 'Hướng dẫn từng bước xây dựng REST API với Node.js, Express, kết nối MongoDB và xác thực JWT.',
		noiDung: '# REST API với Node.js\n\n## Cài đặt\n\n```bash\nnpm init -y\nnpm install express mongoose\n```',
		anhDaiDien: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-05-12',
		trangThai: 'nhap' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[4]],
		luotXem: 0,
	},
	{
		id: 'bv-9',
		tieuDe: 'Làm chủ Git và GitHub',
		slug: 'lam-chu-git-va-github',
		tomTat: 'Hướng dẫn toàn diện Git từ cơ bản: commit, branch, merge, rebase đến các workflow chuyên nghiệp.',
		noiDung: '# Git và GitHub\n\n## Lệnh cơ bản\n\n```bash\ngit init\ngit add .\ngit commit -m "init"\n```',
		anhDaiDien: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-05-20',
		trangThai: 'da_dang' as Blog.TrangThaiBaiViet,
		cacThe: [danhSachTheMacDinh[4]],
		luotXem: 441,
	},
	{
		id: 'bv-10',
		tieuDe: 'Docker cho Developers: Từ Zero đến Hero',
		slug: 'docker-cho-developers',
		tomTat: 'Học Docker từ cơ bản: container, image, Docker Compose và triển khai ứng dụng thực tế.',
		noiDung: '# Docker\n\n## Container là gì?\n\nContainer là môi trường chạy ứng dụng độc lập...',
		anhDaiDien: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400',
		tacGia: 'Nguyễn Quang Đạt',
		ngayDang: '2024-06-01',
		trangThai: 'nhap' as Blog.TrangThaiBaiViet,
		cacThe: [],
		luotXem: 0,
	},
];

export const layDanhSachThe = (): Blog.The[] => {
	const duLieuLuu = localStorage.getItem(KHOA_LUU_TRU_THE);
	if (duLieuLuu) return JSON.parse(duLieuLuu);
	localStorage.setItem(KHOA_LUU_TRU_THE, JSON.stringify(danhSachTheMacDinh));
	return danhSachTheMacDinh;
};

export const layTatCaBaiViet = (): Blog.BaiViet[] => {
	const duLieuLuu = localStorage.getItem(KHOA_LUU_TRU_BAI_VIET);
	if (duLieuLuu) return JSON.parse(duLieuLuu);
	localStorage.setItem(KHOA_LUU_TRU_BAI_VIET, JSON.stringify(danhSachBaiVietMacDinh));
	return danhSachBaiVietMacDinh;
};

export const luuDanhSachBaiViet = (danhSach: Blog.BaiViet[]): void => {
	localStorage.setItem(KHOA_LUU_TRU_BAI_VIET, JSON.stringify(danhSach));
};

export const luuDanhSachThe = (danhSach: Blog.The[]): void => {
	localStorage.setItem(KHOA_LUU_TRU_THE, JSON.stringify(danhSach));
};
