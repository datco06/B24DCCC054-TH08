import {
	CalendarOutlined,
	CloseCircleOutlined,
	EyeOutlined,
	SearchOutlined,
	UserOutlined,
} from '@ant-design/icons';
import { Col, Empty, Input, Pagination, Row, Spin, Tooltip } from 'antd';
import { useEffect } from 'react';
import { history, useModel } from 'umi';
import styles from './index.less';

const TrangChuBlog: React.FC = () => {
	const {
		danhSachBaiViet,
		danhSachThe,
		dangTai,
		tongSoBaiViet,
		trangHienTai,
		tuKhoaTimKiem,
		tagDangChon,
		soLuongMoiTrang,
		taiDanhSachBaiViet,
		taiDanhSachThe,
		timKiemVoiDebounce,
		locTheoTag,
		chuyenTrang,
		datLaiBoLoc,
	} = useModel('blog.trangchu');

	useEffect(() => {
		taiDanhSachThe();
		taiDanhSachBaiViet({});
	}, []);

	const diChiTietBaiViet = (id: string) => {
		history.push(`/blog-ca-nhan/chi-tiet-bai-viet/${id}`);
	};

	const dinhDangNgay = (ngay: string) => {
		return new Date(ngay).toLocaleDateString('vi-VN', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
		});
	};

	return (
		<div className={styles.trangChuBlog}>
			<h1 className={styles.tieuDeTrang}> Blog Cá Nhân</h1>


			<div className={styles.khungTimKiemVaLoc}>
				<div className={styles.timKiem}>
					<Input
						placeholder='Tìm kiếm bài viết...'
						prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
						value={tuKhoaTimKiem}
						onChange={(e) => timKiemVoiDebounce(e.target.value)}
						allowClear
						onClear={() => timKiemVoiDebounce('')}
					/>
				</div>

				<div className={styles.nhomTag}>
					<span className={styles.nhanLoc}>Lọc theo thẻ:</span>
					{danhSachThe.map((the) => (
						<span
							key={the.id}
							className={`${styles.tagItem} ${tagDangChon === the.id ? styles.dangChon : ''}`}
							onClick={() => locTheoTag(the.id)}
						>
							{the.ten}
							<span style={{ marginLeft: 4, opacity: 0.7 }}>({the.soLuongBaiViet})</span>
						</span>
					))}
					{(tuKhoaTimKiem || tagDangChon) && (
						<span className={styles.nutXoaLoc} onClick={datLaiBoLoc}>
							<CloseCircleOutlined /> Xóa bộ lọc
						</span>
					)}
				</div>
			</div>

			<Spin spinning={dangTai}>
				{danhSachBaiViet.length === 0 && !dangTai ? (
					<div className={styles.khongCoBaiViet}>
						<Empty description='Không tìm thấy bài viết nào' />
					</div>
				) : (
					<div className={styles.luoiBaiViet}>
						<Row gutter={[20, 20]}>
							{danhSachBaiViet.map((baiViet) => (
								<Col key={baiViet.id} xs={24} sm={12} lg={8}>
									<div className={styles.theBaiViet} onClick={() => diChiTietBaiViet(baiViet.id)}>
										<img
											className={styles.anhDaiDien}
											src={baiViet.anhDaiDien}
											alt={baiViet.tieuDe}
											onError={(e) => {
												(e.target as HTMLImageElement).src =
													'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400';
											}}
										/>
										<div className={styles.noiDungCard}>
											{baiViet.cacThe.length > 0 && (
												<div className={styles.nhomTag}>
													{baiViet.cacThe.slice(0, 3).map((the) => (
														<span key={the.id} className={styles.tagNho}>
															{the.ten}
														</span>
													))}
												</div>
											)}

											<div className={styles.tieuDe}>{baiViet.tieuDe}</div>

											<div className={styles.tomTat}>{baiViet.tomTat}</div>

											<div className={styles.thongTinDuoi}>
												<span className={styles.tacGia}>
													<UserOutlined />
													{baiViet.tacGia}
												</span>
												<div className={styles.thongKe}>
													<Tooltip title='Ngày đăng'>
														<span>
															<CalendarOutlined />
															{dinhDangNgay(baiViet.ngayDang)}
														</span>
													</Tooltip>
													<Tooltip title='Lượt xem'>
														<span>
															<EyeOutlined />
															{baiViet.luotXem.toLocaleString('vi-VN')}
														</span>
													</Tooltip>
												</div>
											</div>
										</div>
									</div>
								</Col>
							))}
						</Row>
					</div>
				)}

				{tongSoBaiViet > soLuongMoiTrang && (
					<div className={styles.khungPhanTrang}>
						<Pagination
							current={trangHienTai}
							total={tongSoBaiViet}
							pageSize={soLuongMoiTrang}
							onChange={chuyenTrang}
							showTotal={(tong) => `Tổng ${tong} bài viết`}
							showSizeChanger={false}
						/>
					</div>
				)}
			</Spin>
		</div>
	);
};

export default TrangChuBlog;
