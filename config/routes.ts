export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},

	// BLOG CÁ NHÂN
	{
		name: 'BlogCaNhan',
		path: '/blog-ca-nhan',
		icon: 'ReadOutlined',
		routes: [
			{
				name: 'TrangChu',
				path: '/blog-ca-nhan/trang-chu',
				component: './BlogCaNhan/TrangChu',
				icon: 'HomeOutlined',
			},
			{
				name: 'ChiTietBaiViet',
				path: '/blog-ca-nhan/chi-tiet-bai-viet/:id',
				component: './BlogCaNhan/Chitietbaiviet',
				hideInMenu: true,
			},
			{
				name: 'GioiThieu',
				path: '/blog-ca-nhan/gioi-thieu',
				component: './BlogCaNhan/Tranggioithieu',
				icon: 'UserOutlined',
			},
			{
				name: 'QuanLyBaiViet',
				path: '/blog-ca-nhan/quan-ly-bai-viet',
				component: './BlogCaNhan/Quanlybaiviet',
				icon: 'FileTextOutlined',
			},
			{
				name: 'QuanLyThe',
				path: '/blog-ca-nhan/quan-ly-the',
				component: './BlogCaNhan/Quanlythe',
				icon: 'TagsOutlined',
			},
		],
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
