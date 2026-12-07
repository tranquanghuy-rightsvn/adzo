# Nhật ký theo dõi SEO adzo.vn

Mỗi lần sửa site hoặc đo lại thì ghi vào đây (mới nhất ở dưới). Lần sau kiểm tra đọc file này trước.
Kế hoạch bài viết: `ke-hoach-noi-dung-2026-12.md`. Báo cáo khám gốc: `smart_report/bao-cao-seo-adzo-2026-12`.
Search Console: tài khoản web100.vn, thuộc tính `https://www.adzo.vn/` (không có quyền sc-domain).

## Số gốc (khám 07/12/2026, dữ liệu 23/10 → 06/12)

| Chỉ số | Gốc |
|---|---|
| Nhấp (3 tháng) | 12 (≈ 5/tháng) |
| Lần hiển thị (3 tháng) | 1.060 |
| Vị trí trung bình | 58,3 |
| Trang đã lập chỉ mục | 1.440 |
| "Duplicate, Google chose different canonical" | 120 |
| Liên kết từ site khác | 0 |
| Trang chủ | không có H1, LCP mobile 13,1s |

## Lịch sử thay đổi

| Ngày | Commit | Việc đã làm |
|---|---|---|
| 07/12/2026 | f8e2b64db | Gộp 24 sản phẩm trùng (301). Mô tả sản phẩm tự sinh khi mô tả cũ lỗi. Title danh mục "Tên: N mẫu, giá từ X", phân trang "- Trang N", đoạn giới thiệu danh mục tự sinh. Sitemap có lastmod. Trang chủ có H1 + nội dung dựng sẵn. Feed Google Merchant `/google-merchant-feed.xml`. Thay số 0933110083 + "Alolaco.com" ở 35 sản phẩm. Dừng Smart content tự động cho sản phẩm (để 1 bài viết/đêm, nhưng 15/15 bài đã có nên thực tế không chạy). Gửi lại sitemap + yêu cầu lập chỉ mục trang chủ. |
| 07/12/2026 | 02f624629 | Kế hoạch nội dung 12/2026 – 01/2027. |
| 07/12/2026 | f0a7c2653 | Gộp thêm 21 bản ghi sai slug / trùng nội dung vào sản phẩm đúng (301). Tổng 46 luật trong `_redirects` (giới hạn 100). |
| 07/12/2026 | e8ca74eca | Thay số 0986 838 090 bằng hotline 0903 88 91 02 ở 2 trang điện mặt trời Megasun. |
| 07/12/2026 | 4c3424db6 | Sửa giá 6 bồn Tân Á Gold theo giá thị trường (386759d54, 593217795). Thêm link giữa 10 bài viết (15/15 bài có link sang bài khác) + link tới Bồn Sơn Hà 1000L từ 2 bài bồn nước. Danh mục /bon-tu-hoai/: H1 "Bồn tự hoại (bể phốt nhựa)", title "Bồn tự hoại, bể phốt nhựa: N mẫu…", mô tả mới. Hwata 10m3: title "(10.000 lít) … - giá", mô tả mới. Gộp 29 cặp sản phẩm trùng tên (Deko/Sơn Hà, Maro, Dragonsea…; Deko 10000L lấy giá 18.300.000đ), đặt tên phân biệt 2 chậu 9048. 301 cho /do-gia-dung/may-bom/ và /do-gia-dung/may-bom-hitachi/. Mô tả trang phân trang thêm "(trang N)". 58 sản phẩm không giá bỏ schema Product. Ảnh chính sản phẩm fetchpriority=high. Kết quả: 0 title trùng, 0 mô tả trùng, 0 sản phẩm trùng tên, 77 luật 301. |
| 07/12/2026 | a328615d5 | Bỏ "thương hiệu Nhật Bản, Phạm Gia Cát phân phối độc quyền": trang Giới thiệu (mô tả + đoạn mở đầu viết lại thành "trang bán hàng online…" có link 6 danh mục; mục công ty và người sáng lập bỏ chữ "độc quyền"/"Adzo Nhật Bản"), title trang chủ "Adzo - Bồn nước, máy bơm, thiết bị công nghiệp chính hãng", dòng chữ thanh trên cùng. Nguồn trang Giới thiệu: `html/_dev/data/site.json`. |
| 07/12/2026 | a98111897 | Chủ site xác nhận đơn vị đúng là Công Ty TNHH Alo Mua Bán. Thay Phạm Gia Cát ở trang chính sách bảo hành / đổi trả / bảo mật / đại lý. Trang thanh toán: bỏ 3 số tài khoản đứng tên Phạm Gia Cát, thay bằng "gọi hotline để nhận số tài khoản Alo Mua Bán". Trang Giới thiệu: bỏ các mục giải thưởng, công ty Phạm Gia Cát, hành trình 2009, người sáng lập (của công ty khác); thêm mục "Đơn vị vận hành Adzo.vn" (tên, MST, địa chỉ, hotline). Nguồn các trang này: `html/_dev/data/site.json`. |

Cố ý để nguyên (có thể là mẫu khác nhau nhưng chép chung nội dung, cần viết lại mô tả riêng trong CMS): HANNA BL5 / BL1-5, TECHRUMI CM8-30 / SP-370, Maro 200W & 800W (chép từ 600W), EWALA CM4-60 / CM4-60T.

## Việc còn treo

- [x] Tên công ty: Công Ty TNHH Alo Mua Bán (đã sửa mọi trang).
- [ ] Số tài khoản ngân hàng của Alo Mua Bán cho trang Chính sách thanh toán (hiện để "gọi hotline").
- [ ] 58 sản phẩm "Liên hệ" (không giá): có giá thì nhập vào CMS để lên Merchant + rich result.
- [ ] GA4 G-1KJK81JVB8: cấp quyền xem cho tài khoản web100.vn để đo chuyển đổi.
- [ ] Giới hạn _redirects: 77/100 luật. Lần gộp sau phải gom hoặc xoá luật cũ (sau khi Google đã nhận chuyển hướng).

- [x] Giá Bồn Tân Á 5000 lít đứng Gold: 1.384.000đ → 10.550.000đ (07/12, theo giá đại lý trên mạng 9,85–10,85 triệu).
- [x] Sửa giá bồn Tân Á Gold theo giá đại lý trên mạng (07/12): 500L đứng 3.985.000 → 1.550.000; 500L ngang 2.648.000 → 1.650.000; 2000L đứng 6.540.000 → 4.100.000; 3000L đứng 1.050.000 → 5.660.000; 10000L đứng 1.930.000 → 20.700.000. Giữ 1000L ngang 2.480.000.
- [x] Bồn Deko 10000L: gộp với bản ghi trùng, lấy giá 18.300.000đ. Deko 5000L, Đại Thành 4000L Gold đã gộp.
- [ ] Tài khoản Google Merchant Center + gửi feed (chủ site làm).
- [ ] Hồ sơ Google Maps (GBP) (chủ site làm).
- [ ] Liên kết từ site khác: hiện 0.
- [ ] (Không bắt buộc) Ảnh thật hàng trong kho / giao hàng, các câu khách hay gọi hỏi: dùng làm nội dung riêng cho bài viết.

## Lịch đo

Trước các mốc này không sửa thêm các trang đã đổi, để số đo không bị lẫn.

| Mốc | Xem gì | Điều kiện hoàn tác | Kết quả |
|---|---|---|---|
| 10/12/2026 | GSC: 45 URL đã 301 được ghi nhận (Page indexing → Page with redirect); sitemap đọc lại; trang chủ Last crawl có H1; lỗi 404/5xx mới | Lỗi 404/5xx mới trên trang sản phẩm | |
| 21/12/2026 | Số URL "Duplicate, Google chose different canonical" (gốc 120); lần hiển thị/tuần so với 2 tuần trước | Hiển thị toàn site giảm > 20% | |
| 04/01/2027 | Vị trí trung bình (gốc 58,3); nhấp/tháng (gốc 5); CTR các danh mục có title mới; bài viết mới đã lên top 30 chưa | Nhấp nhóm danh mục giảm > 20% | |

## Kết quả các lần đo

(ghi ngày, số liệu, nhận xét, việc làm tiếp)
