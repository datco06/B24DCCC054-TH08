import {
	DeleteOutlined,
	EditOutlined,
	EyeOutlined,
	PlusOutlined,
	SearchOutlined,
} from '@ant-design/icons';
import { Button, Card, Input, Popconfirm, Space, Table, Tag, Tooltip } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import React, { useEffect, useState } from 'react';
import { history, useModel } from 'umi';
import FormBaiViet from './components/FormBaiViet';

const QuanLyBaiViet: React.FC = () => {
	const { danhSachBaiViet, danhSachThe, dangTai, taiDuLieu, themBaiViet, suaBaiViet, xoaBaiViet } =
		useModel('blog.quanlybaiviet');

	const [hienThiModal, setHienThiModal] = useState(false);
	const [baiVietSua, setBaiVietSua] = useState<Blog.BaiViet | null>(null);
	const [tuKhoa, setTuKhoa] = useState('');

	useEffect(() => {
		taiDuLieu();
	}, [taiDuLieu]);

	const moModalThem = () => {
		setBaiVietSua(null);
		setHienThiModal(true);
	};

	const moModalSua = (record: Blog.BaiViet) => {
		setBaiVietSua(record);
		setHienThiModal(true);
	};

	const dongModal = () => {
		setHienThiModal(false);
	};

	const xuLySubmit = (values: any) => {
		if (baiVietSua) {
			suaBaiViet(baiVietSua.id, values);
		} else {
			// Tự động tạo slug từ tiêu đề nếu không nhập
			if (!values.slug) {
				values.slug = values.tieuDe
					.toLowerCase()
					.normalize('NFD')
					.replace(/[\u0300-\u036f]/g, '')
					.replace(/đ/g, 'd')
					.replace(/[^a-z0-9 -]/g, '')
					.replace(/\s+/g, '-')
					.replace(/-+/g, '-');
			}
			themBaiViet(values);
		}
		dongModal();
	};

	const danhSachHienThi = danhSachBaiViet.filter((bv) =>
		bv.tieuDe.toLowerCase().includes(tuKhoa.toLowerCase()),
	);

	const cotTable: ColumnsType<Blog.BaiViet> = [
		{
			title: 'Ảnh',
			dataIndex: 'anhDaiDien',
			key: 'anhDaiDien',
			width: 100,
			render: (anh) => (
				<img
					src={anh}
					alt='ảnh'
					style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
					onError={(e) => {
						(e.target as HTMLImageElement).src =
							'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100';
					}}
				/>
			),
		},
		{
			title: 'Tiêu đề',
			dataIndex: 'tieuDe',
			key: 'tieuDe',
			render: (text, record) => (
				<div>
					<div style={{ fontWeight: 600, color: '#1a1a2e' }}>{text}</div>
					<div style={{ fontSize: 12, color: '#6b7280' }}>/{record.slug}</div>
				</div>
			),
		},
		{
			title: 'Thẻ',
			key: 'cacThe',
			dataIndex: 'cacThe',
			render: (_, record) => (
				<Space size={[0, 4]} wrap>
					{record.cacThe.map((tag) => (
						<Tag color='blue' key={tag.id}>
							{tag.ten}
						</Tag>
					))}
				</Space>
			),
		},
		{
			title: 'Ngày đăng',
			dataIndex: 'ngayDang',
			key: 'ngayDang',
			width: 120,
			render: (ngay) =>
				new Date(ngay).toLocaleDateString('vi-VN', {
					day: '2-digit',
					month: '2-digit',
					year: 'numeric',
				}),
		},
		{
			title: 'Lượt xem',
			dataIndex: 'luotXem',
			key: 'luotXem',
			width: 100,
			align: 'right',
			render: (luotXem) => luotXem.toLocaleString('vi-VN'),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			width: 120,
			render: (trangThai: Blog.TrangThaiBaiViet) => {
				const laDaDang = trangThai === ('da_dang' as Blog.TrangThaiBaiViet);
				return <Tag color={laDaDang ? 'success' : 'default'}>{laDaDang ? 'Đã đăng' : 'Bản nháp'}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'thaoTac',
			width: 150,
			align: 'center',
			render: (_, record) => (
				<Space>
					<Tooltip title='Xem chi tiết'>
						<Button
							type='text'
							icon={<EyeOutlined style={{ color: '#10b981' }} />}
							onClick={() => history.push(`/blog-ca-nhan/chi-tiet-bai-viet/${record.id}`)}
						/>
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button
							type='text'
							icon={<EditOutlined style={{ color: '#3b82f6' }} />}
							onClick={() => moModalSua(record)}
						/>
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							title='Bạn có chắc chắn muốn xóa bài viết này?'
							onConfirm={() => xoaBaiViet(record.id)}
							okText='Xóa'
							cancelText='Hủy'
							okButtonProps={{ danger: true }}
						>
							<Button type='text' danger icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24, background: '#f3f4f6', minHeight: '100vh' }}>
			<Card
				title={<span style={{ fontSize: 20, fontWeight: 700 }}>Quản lý bài viết</span>}
				bordered={false}
				style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
				extra={
					<Space>
						<Input
							placeholder='Tìm kiếm bài viết...'
							prefix={<SearchOutlined />}
							value={tuKhoa}
							onChange={(e) => setTuKhoa(e.target.value)}
							style={{ width: 250, borderRadius: 6 }}
							allowClear
						/>
						<Button
							type='primary'
							icon={<PlusOutlined />}
							onClick={moModalThem}
							style={{ borderRadius: 6, background: '#667eea', borderColor: '#667eea' }}
						>
							Thêm bài viết
						</Button>
					</Space>
				}
			>
				<Table
					columns={cotTable}
					dataSource={danhSachHienThi}
					rowKey='id'
					loading={dangTai}
					pagination={{
						pageSize: 10,
						showTotal: (total) => `Tổng số ${total} bài viết`,
						showSizeChanger: false,
					}}
				/>
			</Card>

			<FormBaiViet
				hienThiModal={hienThiModal}
				dongModal={dongModal}
				baiVietSua={baiVietSua}
				danhSachThe={danhSachThe}
				onFinish={xuLySubmit}
			/>
		</div>
	);
};

export default QuanLyBaiViet;

