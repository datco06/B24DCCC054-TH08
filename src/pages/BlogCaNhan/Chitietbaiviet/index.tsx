import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Col, Empty, Row, Spin } from 'antd';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { history, useModel, useParams } from 'umi';
import styles from './index.less';

const ChiTietBaiViet: React.FC = () => {
	const params = useParams<{ id: string }>();
	const { baiViet, baiVietLienQuan, dangTai, taiChiTietBaiViet } = useModel('blog.chitietbaiviet');

	useEffect(() => {
		if (params.id) {
			taiChiTietBaiViet(params.id);
		}
	}, [params.id, taiChiTietBaiViet]);

	const quayLaiDanhSach = () => {
		history.push('/blog-ca-nhan/trang-chu');
	};

	const dinhDangNgay = (ngay: string) => {
		return new Date(ngay).toLocaleDateString('vi-VN', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
		});
	};

	const diChiTietBaiVietLienQuan = (id: string) => {
		history.push(`/blog-ca-nhan/chi-tiet-bai-viet/${id}`);
		window.scrollTo(0, 0);
	};

	return (
		<div className={styles.trangChiTiet}>
			<div className={styles.noiDungChinh}>
				<div className={styles.nutQuayLai} onClick={quayLaiDanhSach}>
					<ArrowLeftOutlined /> Quay lại danh sách
				</div>

				<Spin spinning={dangTai}>
					{!baiViet && !dangTai ? (
						<div className={styles.loiKhongTimThay}>
							<Empty
								description='Bài viết không tồn tại hoặc đã bị xóa'
								image={Empty.PRESENTED_IMAGE_SIMPLE}
							>
								<Button type='primary' onClick={quayLaiDanhSach}>
									Về trang chủ
								</Button>
							</Empty>
						</div>
					) : (
						baiViet && (
							<div className={styles.cardBaiViet}>
								<img
									className={styles.anhBia}
									src={baiViet.anhDaiDien}
									alt={baiViet.tieuDe}
									onError={(e) => {
										(e.target as HTMLImageElement).src =
											'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800';
									}}
								/>
								<div className={styles.phanNoiDung}>
									{baiViet.cacThe.length > 0 && (
										<div className={styles.nhomTag}>
											{baiViet.cacThe.map((the) => (
												<span key={the.id} className={styles.tagItem}>
													{the.ten}
												</span>
											))}
										</div>
									)}

									<h1 className={styles.tieuDe}>{baiViet.tieuDe}</h1>

									<div className={styles.thongTinTacGia}>
										<div className={styles.thongTinItem}>
											<UserOutlined className={styles.icon} />
											<span>{baiViet.tacGia}</span>
										</div>
										<div className={styles.thongTinItem}>
											<CalendarOutlined className={styles.icon} />
											<span>{dinhDangNgay(baiViet.ngayDang)}</span>
										</div>
										<div className={styles.thongTinItem}>
											<EyeOutlined className={styles.icon} />
											<span>{baiViet.luotXem.toLocaleString('vi-VN')} lượt xem</span>
										</div>
									</div>

									<div className={styles.noiDungMarkdown}>
										<ReactMarkdown remarkPlugins={[remarkGfm]}>{baiViet.noiDung}</ReactMarkdown>
									</div>
								</div>
							</div>
						)
					)}
				</Spin>

				{baiVietLienQuan.length > 0 && !dangTai && (
					<div className={styles.baiVietLienQuan}>
						<h2 className={styles.tieuDeLienQuan}>Bài viết liên quan</h2>
						<div className={styles.luoiLienQuan}>
							<Row gutter={[20, 20]}>
								{baiVietLienQuan.map((bv) => (
									<Col key={bv.id} xs={24} sm={8}>
										<div
											className={styles.theBaiViet}
											onClick={() => diChiTietBaiVietLienQuan(bv.id)}
										>
											<img
												className={styles.anhLienQuan}
												src={bv.anhDaiDien}
												alt={bv.tieuDe}
												onError={(e) => {
													(e.target as HTMLImageElement).src =
														'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400';
												}}
											/>
											<div className={styles.noiDungCard}>
												<div className={styles.tieuDeCard}>{bv.tieuDe}</div>
												<div className={styles.ngayDangCard}>{dinhDangNgay(bv.ngayDang)}</div>
											</div>
										</div>
									</Col>
								))}
							</Row>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ChiTietBaiViet;
