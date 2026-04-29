import { Col, Form, Input, Modal, Row, Select } from 'antd';
import React, { useEffect } from 'react';

const FormBaiViet: React.FC<Blog.FormBaiVietProps> = ({
	hienThiModal,
	dongModal,
	baiVietSua,
	danhSachThe,
	onFinish,
}) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (hienThiModal) {
			if (baiVietSua) {
				form.setFieldsValue({
					...baiVietSua,
					cacTheIds: baiVietSua.cacThe.map((t) => t.id),
				});
			} else {
				form.resetFields();
				form.setFieldsValue({
					trangThai: 'nhap' as Blog.TrangThaiBaiViet,
				});
			}
		}
	}, [hienThiModal, baiVietSua, form]);

	return (
		<Modal
			title={
				<div style={{ fontSize: 18, fontWeight: 600 }}>
					{baiVietSua ? 'Cập nhật bài viết' : 'Thêm bài viết mới'}
				</div>
			}
			visible={hienThiModal}
			onCancel={dongModal}
			onOk={() => form.submit()}
			width={800}
			okText={baiVietSua ? 'Cập nhật' : 'Thêm mới'}
			cancelText='Hủy'
			destroyOnClose
			maskClosable={false}
		>
			<Form form={form} layout='vertical' onFinish={onFinish} style={{ marginTop: 24 }}>
				<Row gutter={16}>
					<Col span={24}>
						<Form.Item
							name='tieuDe'
							label='Tiêu đề bài viết'
							rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}
						>
							<Input placeholder='Nhập tiêu đề...' size='large' />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={16}>
					<Col span={12}>
						<Form.Item name='slug' label='Đường dẫn tĩnh (Slug)'>
							<Input placeholder='tu-dong-tao-neu-de-trong' />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							name='anhDaiDien'
							label='Link ảnh đại diện'
							rules={[{ required: true, message: 'Vui lòng nhập link ảnh!' }]}
						>
							<Input placeholder='https://...' />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={16}>
					<Col span={12}>
						<Form.Item
							name='cacTheIds'
							label='Gắn thẻ'
							rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thẻ!' }]}
						>
							<Select
								mode='multiple'
								placeholder='Chọn thẻ...'
								options={danhSachThe.map((t) => ({ label: t.ten, value: t.id }))}
							/>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='trangThai' label='Trạng thái'>
							<Select
								options={[
									{ label: 'Bản nháp', value: 'nhap' },
									{ label: 'Xuất bản ngay', value: 'da_dang' },
								]}
							/>
						</Form.Item>
					</Col>
				</Row>

				<Form.Item
					name='tomTat'
					label='Tóm tắt'
					rules={[{ required: true, message: 'Vui lòng nhập tóm tắt!' }]}
				>
					<Input.TextArea placeholder='Mô tả ngắn gọn nội dung bài viết...' rows={2} />
				</Form.Item>

				<Form.Item
					name='noiDung'
					label='Nội dung (Hỗ trợ Markdown)'
					rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}
				>
					<Input.TextArea
						placeholder='Nhập nội dung bài viết bằng Markdown...'
						rows={10}
						style={{ fontFamily: 'monospace' }}
					/>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default FormBaiViet;
