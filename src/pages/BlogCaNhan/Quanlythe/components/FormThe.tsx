import { Form, Input, Modal } from 'antd';
import React, { useEffect } from 'react';

const FormThe: React.FC<Blog.FormTheProps> = ({ hienThiModal, dongModal, theSua, onFinish }) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (hienThiModal) {
			if (theSua) {
				form.setFieldsValue({
					ten: theSua.ten,
				});
			} else {
				form.resetFields();
			}
		}
	}, [hienThiModal, theSua, form]);

	return (
		<Modal
			title={
				<div style={{ fontSize: 18, fontWeight: 600 }}>
					{theSua ? 'Cập nhật thẻ' : 'Thêm thẻ mới'}
				</div>
			}
			visible={hienThiModal}
			onCancel={dongModal}
			onOk={() => form.submit()}
			width={500}
			okText={theSua ? 'Cập nhật' : 'Thêm mới'}
			cancelText='Hủy'
			maskClosable={false}
		>
			<Form form={form} layout='vertical' onFinish={onFinish} style={{ marginTop: 24 }}>
				<Form.Item
					name='ten'
					label='Tên thẻ'
					rules={[
						{ required: true, message: 'Vui lòng nhập tên thẻ!' },
						{ max: 50, message: 'Tên thẻ không được quá 50 ký tự!' },
					]}
				>
					<Input placeholder='Ví dụ: ReactJS, TypeScript...' size='large' />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default FormThe;
