import {
	FacebookOutlined,
	GithubOutlined,
	LinkedinOutlined,
	MailOutlined,
	TwitterOutlined,
} from '@ant-design/icons';
import { Spin, Tooltip } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import styles from './index.less';

const TrangGioiThieu: React.FC = () => {
	const { thongTinTacGia, dangTai, taiThongTin } = useModel('blog.gioithieu');

	useEffect(() => {
		taiThongTin();
	}, [taiThongTin]);

	return (
		<div className={styles.trangGioiThieu}>
			<Spin spinning={dangTai}>
				{thongTinTacGia && (
					<div className={styles.khungGioiThieu}>

						<div className={styles.phanHeader}></div>

						{/* Phần nội dung chi tiết */}
						<div className={styles.phanNoiDung}>
							{/* Ảnh đại diện */}
							<div className={styles.khungAnhDaiDien}>
								<img
									className={styles.anhDaiDien}
									src={thongTinTacGia.anhDaiDien}
									alt={thongTinTacGia.ten}
									onError={(e) => {
										(e.target as HTMLImageElement).src =
											'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400';
									}}
								/>
							</div>

							<div className={styles.tenTacGia}>{thongTinTacGia.ten}</div>
							<div className={styles.chucDanh}>{thongTinTacGia.chucDanh}</div>

							{/* Mạng xã hội */}
							<div className={styles.mangXaHoi}>
								<Tooltip title='GitHub'>
									<a
										href={thongTinTacGia.mangXaHoi.github}
										target='_blank'
										rel='noreferrer'
										className={styles.iconMangXaHoi}
									>
										<GithubOutlined />
									</a>
								</Tooltip>
								<Tooltip title='LinkedIn'>
									<a
										href={thongTinTacGia.mangXaHoi.linkedin}
										target='_blank'
										rel='noreferrer'
										className={styles.iconMangXaHoi}
									>
										<LinkedinOutlined />
									</a>
								</Tooltip>
								<Tooltip title='Facebook'>
									<a
										href={thongTinTacGia.mangXaHoi.facebook}
										target='_blank'
										rel='noreferrer'
										className={styles.iconMangXaHoi}
									>
										<FacebookOutlined />
									</a>
								</Tooltip>
								<Tooltip title='Twitter'>
									<a
										href={thongTinTacGia.mangXaHoi.twitter}
										target='_blank'
										rel='noreferrer'
										className={styles.iconMangXaHoi}
									>
										<TwitterOutlined />
									</a>
								</Tooltip>
								<Tooltip title='Email'>
									<a href={thongTinTacGia.mangXaHoi.email} className={styles.iconMangXaHoi}>
										<MailOutlined />
									</a>
								</Tooltip>
							</div>

							{/* Tiểu sử */}
							<div className={styles.mucThongTin}>
								<div className={styles.tieuDeMuc}>Giới thiệu bản thân</div>
								<div className={styles.tieuSu}>{thongTinTacGia.tieuSu}</div>
							</div>

							{/* Kỹ năng */}
							<div className={styles.mucThongTin}>
								<div className={styles.tieuDeMuc}>Kỹ năng chuyên môn</div>
								<div className={styles.danhSachKyNang}>
									{thongTinTacGia.kyNang.map((kn, index) => (
										<span key={index} className={styles.kyNangItem}>
											{kn}
										</span>
									))}
								</div>
							</div>
						</div>
					</div>
				)}
			</Spin>
		</div>
	);
};

export default TrangGioiThieu;

