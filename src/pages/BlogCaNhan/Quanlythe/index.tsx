import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Input, Popconfirm, Space, Table, Tag, Tooltip } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormThe from './components/FormThe';

const QuanLyThe: React.FC = () => {
	const { danhSachThe, dangTai, taiDuLieu, themThe, suaThe, xoaThe } = useModel('blog.quanlythe');

	const [hienThiModal, setHienThiModal] = useState(false);
	const [theSua, setTheSua] = useState<Blog.The | null>(null);
	const [tuKhoa, setTuKhoa] = useState('');

	useEffect(() => {
		taiDuLieu();
	}, [taiDuLieu]);

	const moModalThem = () => {
		setTheSua(null);
		setHienThiModal(true);
	};

	const moModalSua = (record: Blog.The) => {
		setTheSua(record);
		setHienThiModal(true);
	};

	const dongModal = () => {
		setHienThiModal(false);
	};

	const xuLySubmit = (values: any) => {
		let thanhCong = false;
		if (theSua) {
			thanhCong = suaThe(theSua.id, values);
		} else {
			thanhCong = themThe(values);
		}

		if (thanhCong) {
			dongModal();
		}
	};

	const danhSachHienThi = danhSachThe.filter((t) =>
		t.ten.toLowerCase().includes(tuKhoa.toLowerCase()),
	);

	const cotTable: ColumnsType<Blog.The> = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			width: 150,
			render: (text) => <span style={{ color: '#6b7280' }}>{text}</span>,
		},
		{
			title: 'Tên thẻ',
			dataIndex: 'ten',
			key: 'ten',
			render: (text) => (
				<Tag color='blue' style={{ fontSize: 14, padding: '4px 12px' }}>
					{text}
				</Tag>
			),
		},
		{
			title: 'Số lượng bài viết',
			dataIndex: 'soLuongBaiViet',
			key: 'soLuongBaiViet',
			width: 150,
			align: 'right',
			render: (soLuong) => (
				<span style={{ fontWeight: 600, color: soLuong > 0 ? '#10b981' : '#9ca3af' }}>
					{soLuong} bài
				</span>
			),
		},
		{
			title: 'Thao tác',
			key: 'thaoTac',
			width: 120,
			align: 'center',
			render: (_, record) => (
				<Space>
					<Tooltip title='Chỉnh sửa'>
						<Button
							type='text'
							icon={<EditOutlined style={{ color: '#3b82f6' }} />}
							onClick={() => moModalSua(record)}
						/>
					</Tooltip>
					<Tooltip title={record.soLuongBaiViet > 0 ? 'Không thể xóa thẻ đang dùng' : 'Xóa'}>
						<Popconfirm
							title='Bạn có chắc chắn muốn xóa thẻ này?'
							onConfirm={() => xoaThe(record.id)}
							okText='Xóa'
							cancelText='Hủy'
							okButtonProps={{ danger: true }}
							disabled={record.soLuongBaiViet > 0}
						>
							<Button type='text' danger icon={<DeleteOutlined />} disabled={record.soLuongBaiViet > 0} />
						</Popconfirm>
					</Tooltip>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24, background: '#f3f4f6', minHeight: '100vh' }}>
			<Card
				title={<span style={{ fontSize: 20, fontWeight: 700 }}>Quản lý thẻ (Tags)</span>}
				bordered={false}
				style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', maxWidth: 1000, margin: '0 auto' }}
				extra={
					<Space>
						<Input
							placeholder='Tìm kiếm thẻ...'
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
							Thêm thẻ mới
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
						showTotal: (total) => `Tổng số ${total} thẻ`,
						showSizeChanger: false,
					}}
				/>
			</Card>

			<FormThe
				hienThiModal={hienThiModal}
				dongModal={dongModal}
				theSua={theSua}
				onFinish={xuLySubmit}
			/>
		</div>
	);
};

export default QuanLyThe;
