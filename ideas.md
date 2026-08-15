# Design brainstorm: Langgraph-Toolkit Docs

## Approach 1: Graphite Blueprint

**Very Brief Intro:** Một workspace tài liệu kỹ thuật lấy cảm hứng từ bản vẽ kiến trúc và bảng điều khiển runtime. Nền than đậm, đường kẻ blueprint, accent xanh lục điện tạo cảm giác chính xác, có cấu trúc và hơi hướng toolchain.

**Probability:** 0.07

## Approach 2: Field Notes / Warm Editorial

**Very Brief Intro:** Tài liệu như một cuốn sổ kỹ thuật của graph engineer: nền giấy ngà, chữ serif cho phần mở đầu, các ghi chú bên lề và màu mực xanh rêu. Cảm giác gần gũi, có chiều sâu, nhưng vẫn giữ nhịp đọc của developer docs.

**Probability:** 0.04

## Approach 3: Signal Archive

**Very Brief Intro:** Một kho lưu trữ tín hiệu dành cho builders, với nền trắng lạnh, typography condensed, các nhãn dữ liệu nhỏ và đường nối giống execution trace. Visual ưu tiên thông tin, phân lớp mạnh và chuyển động rất tiết chế.

**Probability:** 0.03

## Chosen direction: Signal Archive

### Design Movement

Swiss International Typographic Style gặp technical editorial và interface của observability tooling. Bố cục không tập trung đơn điệu mà dùng sidebar cố định, content rail lệch trái và các annotation rail để làm cho kiến trúc nội dung được nhìn thấy.

### Core Principles

1. **Navigation as instrumentation.** Sidebar không chỉ là menu mà là bản đồ tiến trình đọc, có section number, short labels và trạng thái active rõ ràng.
2. **Editorial hierarchy over decoration.** Tương phản giữa display sans condensed và body sans trung tính, cùng khoảng trắng có chủ ý, thay cho card dày đặc.
3. **Traceable examples.** Mọi code sample có header, ngôn ngữ, copy action và line-number gutter để đọc như trace output.
4. **Quiet motion.** Hover, active state và entrance transition ngắn, ưu tiên transform/opacity, không làm chậm việc tra cứu.

### Color Philosophy

Nền porcelain lạnh (#f4f6f5) giúp trang có cảm giác như một field manual được in trên giấy kỹ thuật. Màu signature là verdigris xanh lục (#0e7c70), đại diện cho graph state đã được kiểm soát và signal đi qua hệ thống. Ink navy (#14242d) giữ khả năng đọc; orange signal (#dc6b38) chỉ xuất hiện cho các điểm cảnh báo, risk và interrupt.

### Layout Paradigm

Một shell 3 lớp: rail trái 250px cho navigation, content column khoảng 760px cho văn bản, rail phải 180px cho “on this page” và các metadata nhỏ. Trên mobile, sidebar biến thành top drawer và rail phải ẩn, giữ content làm trục chính.

### Signature Elements

- Monogram biểu tượng node-link dạng chữ L và dấu chấm signal, dùng ở header/favicon.
- Section marker dạng `01 / 13` và đường dọc mảnh nối các mục trong sidebar.
- Code blocks màu ink đậm với top bar mô phỏng trace terminal, badge ngôn ngữ và nút copy.

### Interaction Philosophy

Mỗi tương tác phải giúp người đọc định vị hoặc lấy code nhanh hơn. Sidebar tự đánh dấu mục đang đọc, nút copy phản hồi bằng label “Copied”, search palette lọc section tức thời, còn mọi link anchor đều có focus ring rõ ràng.

### Animation

Page entrance chỉ dùng opacity + translateY nhỏ trong 180ms, stagger section markers 40ms. Sidebar active indicator chuyển bằng transform 160ms. Code copy badge đổi trạng thái trong 140ms. Tắt animation không cần thiết với `prefers-reduced-motion`.

### Typography System

Display: **Barlow Condensed**, 600/700, dùng cho hero title, section numbers và nav labels. Body: **DM Sans**, 400/500, line-height 1.65 cho đọc dài. Code: **JetBrains Mono**, 400/500, giữ nhịp monospace rõ ràng. Không dùng Inter.

### Brand Essence

Một field manual có thể tra cứu cho builders đang biến graph design thành runtime an toàn, portable và có thể kiểm thử. Personality: **precise, observant, pragmatic**.

### Brand Voice

Headline ngắn, có động từ và nói như một technical lead; CTA trực tiếp, không marketing filler; microcopy mô tả trạng thái bằng từ ngữ đo được.

Example lines:

- “Build once. Trace every edge.”
- “Pick a section. Ship the pattern.”

### Wordmark & Logo

Wordmark là chữ `Langgraph-Toolkit` với dấu slash signal nhỏ trước Toolkit. Các package `@langgraph/*` chỉ xuất hiện như technical identifiers trong code và package references. Mark là hai node hình vuông nối bằng một đoạn line gấp khúc tạo thành chữ L, kèm một chấm verdigris ở đầu ra. Mark không dùng text, có thể làm favicon và icon header.

### Signature Brand Color

**Signal Verdigris** `#0e7c70`.

## Style Decisions

- Use Signal Archive as the only visual direction for the first release.
- Keep the documentation page light, high-contrast, and utilitarian rather than using a dark neon developer aesthetic.
- Use generated abstract graph trace artwork only as a restrained hero texture; the content remains the primary visual.
- Treat every major documentation section as an indexed archive record with a visible record marker, source/status metadata, or trace divider.
- Use the right annotation rail as a record inspector with page identity, record status, source signal, path scope, adjacent signal, and local section anchors where available.
- Make homepage route cards read as archive records through record IDs, source labels, and trace-like connector logic rather than generic feature marketing.
- Reserve Signal Orange `#dc6b38` for risk, unresolved routes, interrupt states, and warnings; use Signal Verdigris for ordinary navigation and decision labels.
