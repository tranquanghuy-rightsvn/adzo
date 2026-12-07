# Kế hoạch nội dung adzo.vn: 12/2026 đến 01/2027

Lập 07/12/2026 theo kết quả khám SEO (báo cáo `smart_report/bao-cao-seo-adzo-2026-12`).
Adzo là cửa hàng bán, không thi công: không làm bài công trình. Nội dung riêng của Adzo (không bắt buộc): ảnh thật hàng trong kho, ảnh đóng gói/giao hàng, câu hỏi khách hay gọi hỏi.
Nguyên tắc: mỗi bài có lý do từ số liệu Search Console, không trùng trang đã có (`topic_check.py`), dẫn về danh mục/sản phẩm.
Nhịp: 2 lượt/tuần, Thứ 3 và Thứ 6 (1 bài mới + 1 cập nhật). Cùng cụm chủ đề cách nhau ≥ 2 tuần.
Smart content tự động ban đêm: đã dừng phần sản phẩm (07/12/2026). Phần bài viết để 1 bài/đêm nhưng cả 15 bài đã có Smart content, nên hiện không chạy gì; chỉ chạy lại khi có bài mới chưa làm.

| Ngày | Loại | Chủ đề / trang | Bằng chứng (GSC 3 tháng) | topic_check | Trạng thái |
|---|---|---|---|---|---|
| Thứ 6 11/12 | Cập nhật | Bài `/bon-tu-hoai-la-gi-huong-dan-chon-dung-tich-phu-hop/`: thêm cách gọi "bể phốt", bảng kích thước + giá theo dung tích (500 / 1000 / 1500 / 2000 lít, lấy từ sản phẩm đang bán), link sang `/bon-tu-hoai/` và 3 sản phẩm | "bể phốt nhựa 1000l" 28, "bồn tự hoại 1000l" 20, "giá bể phốt nhựa 2000l/1000l" 25, "kích thước bồn tự hoại 1000l/2000l" 3; bài đang ở vị trí ~317 | "kích thước bồn tự hoại" GẦN (0,56) → cập nhật, không viết mới | Chờ |
| Thứ 3 15/12 | Bài mới | "Giá bồn nước nhựa 500 đến 3.000 lít các hãng (12/2026)": bảng giá theo dung tích × hãng (Sơn Hà, Tân Á, Đại Thành, Đại Phú, Toàn Mỹ), đứng/ngang, cách chọn dung tích | "giá bồn nước nhựa 3000l" 30, "bồn nước nhựa 1000l" 25, "téc nước nhựa 1000l giá bao nhiêu" 24, "giá téc nước nhựa 1000l" 21, "giá bồn nước nhựa 1000 lít" 21 | "giá bồn nước nhựa 1000 lít" GẦN (0,64, trang sản phẩm lẻ): ý định so giá nhiều hãng khác trang sản phẩm → được viết, link qua lại | Chờ |
| Thứ 6 18/12 | Bài mới | Chủ đề chọn tại mốc đo 10/12 từ truy vấn Search Console có nhiều hiển thị mà site chưa có trang phù hợp (ưu tiên máy bơm, nhóm sản phẩm nhiều nhất) | Truy vấn GSC (lấy tại mốc 10/12) | Chạy khi chọn chủ đề | Chờ |
| Thứ 3 22/12 | Cập nhật | Bài `/kinh-nghiem-chon-mua-bon-nuoc-phu-hop-cho-gia-dinh/` và `/bon-nuoc-inox-hay-bon-nhua-nen-chon-loai-nao/`: thêm link sang bài bảng giá 15/12 | Liên kết nội bộ trong cụm bồn nước | ĐÃ CÓ | Chờ |
| Thứ 3 29/12 | Bài mới | "Máy nước nóng năng lượng mặt trời 130L, 160L, 180L: chọn dung tích theo số người, giá các hãng" | "máy năng lượng mặt trời tân á đại thành 160l" 40, "giá giàn năng lượng mặt trời tân á" 24, "năng lượng mặt trời tân á đại thành" 24 | Tên hãng ĐÃ CÓ (trang sản phẩm, 0,95): bài nhắm ý định "chọn dung tích", không nhắm tên model | Chờ |
| Thứ 6 08/01 | Bài mới | Chủ đề chọn tại mốc đo 04/01 (như 18/12) | Truy vấn GSC (lấy tại mốc 04/01) | Chạy khi chọn chủ đề | Chờ |

## Mỗi bài trước khi đăng

- Title ≤ 60 ký tự, 1 H1 khớp title, mô tả 140–160 ký tự, không "..." ở cuối.
- Ít nhất 2 link trong bài sang danh mục/sản phẩm; ít nhất 2 bài cũ cùng cụm thêm link về bài mới.
- Giá lấy từ sản phẩm đang bán trên Adzo, ghi rõ "giá tại Adzo tháng 12/2026"; không bịa thông số.
- Sau khi lên site: Request indexing 1 lần. Đo +3 ngày (đã lập chỉ mục?), +2 tuần (vị trí, trang cũ cùng cụm có tụt?), +4 tuần (nhấp).

## Mốc đo đợt sửa kỹ thuật 07/12/2026 (không sửa thêm các trang này trước mốc)

| Mốc | Xem gì | Điều kiện hoàn tác |
|---|---|---|
| 10/12 | GSC: 24 URL trùng đã chuyển hướng; sitemap đọc lại; trang chủ Last crawl | Lỗi 404/5xx mới trên trang sản phẩm |
| 21/12 | Số URL "Duplicate, Google chose different canonical" (gốc 120), lần hiển thị/tuần | Hiển thị toàn site giảm > 20% so với 2 tuần trước |
| 04/01 | Vị trí trung bình (gốc 58,3), nhấp/tháng (gốc 5), CTR danh mục có title mới | Nhấp nhóm danh mục giảm > 20% |
