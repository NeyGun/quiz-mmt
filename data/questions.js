// Dữ liệu câu hỏi trắc nghiệm Mạng máy tính (CO3093) - Ưu tiên Đề mới HK251-HK252 + 8 Chương xếp theo trang Cheatsheet
window.quizData = {
  "🔥 [Đề mới HK251–252] Introduction & Security": [
    {
      "q": "[HK252] Tổng thời gian tính từ lúc một máy trạm phát đi một gói tin nhỏ đến khi nhận được phản hồi tương ứng từ máy chủ được gọi là gì?",
      "options": [
        "Thời gian khứ hồi (Round-Trip Time).",
        "Độ trễ hàng đợi (Queuing Delay).",
        "Độ trễ lan truyền (Propagation Delay).",
        "Độ trễ truyền (Transmission Delay)."
      ],
      "ans": 0,
      "explain": "RTT (Round-Trip Time) là tổng thời gian từ lúc máy trạm gửi một gói tin nhỏ đi cho tới khi nhận được phản hồi tương ứng từ máy chủ. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Một tệp được gửi qua nhiều liên kết nối tiếp. Thông lượng (throughput) của cả tuyến, và do đó thời điểm truyền xong tệp, bị quyết định bởi liên kết nào?",
      "options": [
        "Liên kết đầu tiên tính từ máy gửi.",
        "Liên kết có tốc độ lớn nhất trên tuyến.",
        "Liên kết thắt cổ chai, tức liên kết có tốc độ nhỏ nhất trên tuyến.",
        "Liên kết cuối cùng nối vào máy nhận."
      ],
      "ans": 2,
      "explain": "Thông lượng (throughput) của chuỗi liên kết nối tiếp bị giới hạn bởi liên kết thắt cổ chai (bottleneck link) có tốc độ nhỏ nhất. [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[HK252] Cần gửi F bit từ A tới B. Dữ liệu được cắt thành các segment dài S bit, mỗi segment gắn thêm 80 bit header, liên kết có tốc độ R bps. Tổng độ trễ truyền được tính bằng biểu thức nào?",
      "options": [
        "F/R",
        "F (S + 80)/(RS)",
        "(F + 80)/R",
        "(S + 80)/R"
      ],
      "ans": 1,
      "explain": "Số segment là F/S, mỗi segment dài (S + 80) bit ⇒ tổng độ trễ truyền là (F/S)×(S + 80)/R = F(S + 80)/(RS). [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Một router thông thường hiện thực đầy đủ các chức năng của những tầng nào trong chồng giao thức Internet?",
      "options": [
        "Chỉ tầng Vật lý và tầng Liên kết dữ liệu.",
        "Tầng Vật lý, tầng Liên kết dữ liệu và tầng Mạng.",
        "Cả năm tầng: Vật lý, Liên kết dữ liệu, Mạng, Vận chuyển và Ứng dụng.",
        "Chỉ tầng Mạng và tầng Vận chuyển."
      ],
      "ans": 1,
      "explain": "Router là thiết bị lớp 3 nên hiện thực đầy đủ 3 tầng dưới cùng: Vật lý (Physical), Liên kết dữ liệu (Data Link) và Mạng (Network). [Xem Cheatsheet Chương 1, trang 6–7]"
    },
    {
      "q": "[HK252] Một số công ty lớn tự xây dựng hạ tầng mạng riêng nối các trung tâm dữ liệu của mình và kết nối thẳng vào các ISP truy nhập để đưa nội dung tới người dùng cuối. Thành phần này trong cấu trúc Internet được gọi là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "ISP truy nhập nội vùng (local ISP)",
        "Mạng của nhà cung cấp nội dung (content provider network)"
      ],
      "ans": 3,
      "explain": "Các tập đoàn công nghệ lớn tự xây hạ tầng mạng riêng nối các Data Center và nối thẳng vào ISP truy nhập gọi là Content Provider Network. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] Một gói tin dài L đi từ nguồn tới đích qua một nút trung gian hoạt động theo cơ chế store-and-forward, hai liên kết có tốc độ R1 và R2. Bỏ qua các thành phần trễ khác, tổng độ trễ nút (nodal delay) là bao nhiêu?",
      "options": [
        "L/(R1 + R2)",
        "L/R1 + L/R2",
        "(R1 + R2)/L",
        "2L/(R1 + R2)"
      ],
      "ans": 1,
      "explain": "Theo cơ chế store-and-forward, nút trung gian phải nhận trọn gói (L/R1) rồi mới đẩy tiếp (L/R2) ⇒ tổng trễ = L/R1 + L/R2. [Xem Cheatsheet Chương 1, trang 2–4]"
    },
    {
      "q": "[HK252] Các ISP khu vực đều phải mua dịch vụ chuyển tiếp từ nhóm nhà cung cấp nằm ở đỉnh phân cấp Internet, có phạm vi phủ toàn cầu và không phải trả tiền cho ai. Nhóm này tên là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "Mạng truy nhập (access network)",
        "Nhà cung cấp nội dung (content provider)"
      ],
      "ans": 0,
      "explain": "Tier-1 ISP nằm ở đỉnh hệ thống phân cấp Internet, phủ toàn cầu và peering ngang hàng mà không phải trả tiền chuyển tiếp cho cấp cao hơn. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] Các host chạy ứng dụng nằm ở biên mạng. Trong mạng truy nhập không dây, host được nối vào phần còn lại của Internet bằng cách nào?",
      "options": [
        "Qua liên kết vô tuyến tới một trạm cơ sở (base station), trạm này lại được nối vào mạng của nhà cung cấp dịch vụ.",
        "Qua cáp đồng xoắn đôi nối trực tiếp tới router lõi của ISP cấp 1.",
        "Qua sợi quang nối thẳng từ host tới máy chủ đích.",
        "Qua một switch lớp 2 đặt tại điểm trao đổi Internet."
      ],
      "ans": 0,
      "explain": "Trong mạng truy nhập không dây, các host ở biên mạng kết nối qua sóng vô tuyến tới trạm cơ sở (Base Station / AP), trạm này nối vào mạng ISP. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] Gói tin đến một cổng ra của router nhanh hơn tốc độ mà đường truyền có thể phát đi. Điều gì xảy ra tại bộ đệm đầu ra?",
      "options": [
        "Gói tin phải xếp hàng trong bộ đệm, sinh ra độ trễ hàng đợi và bị loại bỏ khi bộ đệm đầy.",
        "Gói tin được trả ngược về cổng vào để chờ xử lý lại.",
        "Router tự nâng tốc độ đường truyền của cổng ra cho phù hợp.",
        "Gói tin được chuyển sang một cổng ra bất kỳ đang rảnh."
      ],
      "ans": 0,
      "explain": "Khi tốc độ đến vượt tốc độ cổng ra, gói tin phải xếp hàng trong bộ đệm (gây trễ hàng đợi) và bị loại bỏ (packet loss) khi bộ đệm đầy. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Một tuyến đường gồm ba liên kết có tốc độ lần lượt là 500 Mbps, 50 Mbps và 100 Mbps. Thông lượng tối đa mà tuyến này đạt được là bao nhiêu?",
      "options": [
        "500 Mbps",
        "100 Mbps",
        "50 Mbps",
        "650 Mbps"
      ],
      "ans": 2,
      "explain": "Thông lượng toàn tuyến = min(500, 50, 100) = 50 Mbps (bị giới hạn bởi chặng thắt cổ chai nhỏ nhất). [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[HK252] Gọi cường độ lưu lượng của một liên kết là La/R. Khi giá trị này tiến dần tới 1, điều gì xảy ra?",
      "options": [
        "Độ trễ hàng đợi tăng rất nhanh và tiến tới vô cùng vì liên kết gần bão hòa.",
        "Độ trễ hàng đợi giảm dần về 0 vì gói tin được phục vụ liên tục.",
        "Độ trễ lan truyền tăng theo tỉ lệ thuận với cường độ lưu lượng.",
        "Liên kết tự động tăng tốc độ truyền để hạ cường độ lưu lượng xuống."
      ],
      "ans": 0,
      "explain": "Khi cường độ lưu lượng ρ = La/R tiến dần tới 1, độ trễ hàng đợi tăng vọt theo hàm mũ và tiến tới vô cùng vì liên kết gần bão hòa. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Thời gian khứ hồi RTT (Round-Trip Time) được định nghĩa như thế nào?",
      "options": [
        "Khoảng thời gian tính từ lúc gửi một gói tin nhỏ đi cho tới khi nhận được phản hồi tương ứng quay về.",
        "Thời gian cần thiết để đẩy toàn bộ các bit của một gói tin lên đường truyền.",
        "Thời gian tín hiệu lan truyền một chiều từ đầu này tới đầu kia của liên kết.",
        "Thời gian một gói tin nằm chờ trong hàng đợi ở bộ đệm đầu ra của router."
      ],
      "ans": 0,
      "explain": "RTT (Round-Trip Time) là khoảng thời gian từ lúc gửi một gói tin nhỏ đi cho tới khi nhận được phản hồi tương ứng quay về. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Giao thức OSPF cho phép xác thực các bản tin định tuyến trao đổi giữa những router láng giềng. Hàm băm nào thường được dùng cho mục đích này?",
      "options": [
        "CRC-32",
        "MD5",
        "RSA",
        "AES"
      ],
      "ans": 1,
      "explain": "OSPF hỗ trợ xác thực bản tin định tuyến trao đổi giữa các router láng giềng thường bằng hàm băm MD5. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[HK252] Để tạo và kiểm tra một mã xác thực thông điệp HMAC, bên gửi và bên nhận phải cùng nắm giữ một chuỗi bit bí mật. Chuỗi bí mật đó đóng vai trò gì?",
      "options": [
        "Là một khóa đối xứng được chia sẻ trước giữa hai bên.",
        "Là khóa công khai của bên nhận, ai cũng có thể biết.",
        "Là khóa riêng của bên gửi, bên nhận không cần biết.",
        "Là giá trị băm của thông điệp gốc."
      ],
      "ans": 0,
      "explain": "HMAC kết hợp thông điệp với một khóa bí mật đối xứng chia sẻ trước giữa bên gửi và bên nhận để xác thực nguồn và toàn vẹn. [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "[HK252] Trong mật mã học, giải thuật mã hóa thường được công khai, vậy yếu tố nào quyết định việc bản mã có bị giải ra hay không?",
      "options": [
        "Khóa dùng để mã hóa và giải mã",
        "Độ dài của bản rõ",
        "Giao thức tầng vận chuyển được sử dụng",
        "Tốc độ đường truyền giữa hai bên"
      ],
      "ans": 0,
      "explain": "Theo nguyên lý Kerckhoffs, giải thuật mã hóa thường công khai; Khóa (Key) là yếu tố quyết định độ an toàn của bản mã. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK252] Khi cần ký số một thông điệp dài bằng RSA, cách làm đúng và hiệu quả là gì?",
      "options": [
        "Băm thông điệp để thu được một chuỗi ngắn có độ dài cố định, rồi ký lên giá trị băm bằng khóa riêng.",
        "Ký trực tiếp toàn bộ thông điệp bằng một khóa đối xứng chia sẻ trước.",
        "Ký trực tiếp toàn bộ thông điệp bằng khóa công khai của người nhận.",
        "Chỉ ký phần header của thông điệp để tiết kiệm thời gian tính toán."
      ],
      "ans": 0,
      "explain": "Vì RSA rất chậm với dữ liệu dài, cách làm đúng và hiệu quả là băm thông điệp ra chuỗi ngắn cố định rồi ký lên giá trị băm bằng khóa riêng. [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "[HK252] Kẻ tấn công liên tục gửi tới máy chủ một lượng lớn segment TCP mang cờ SYN nhưng không bao giờ hoàn tất bắt tay ba bước, khiến máy chủ cạn tài nguyên và không phục vụ được người dùng hợp lệ. Đây là kiểu tấn công nào?",
      "options": [
        "IP spoofing",
        "Tấn công từ chối dịch vụ kiểu SYN flooding",
        "Packet sniffing",
        "Man-in-the-middle"
      ],
      "ans": 1,
      "explain": "SYN Flooding là tấn công DoS gửi hàng loạt TCP SYN nhưng không hoàn tất bắt tay 3 bước, làm cạn tài nguyên kết nối half-open của server. [Xem Cheatsheet Chương 8, trang 5]"
    },
    {
      "q": "[HK252] Một tệp được truyền từ máy nguồn tới máy đích và phải đi qua một chuỗi liên kết có tốc độ khác nhau. Liên kết nào quyết định chủ yếu tổng thời gian truyền hết tệp?",
      "options": [
        "Liên kết nằm sát máy gửi nhất.",
        "Liên kết có tốc độ truyền nhỏ nhất trên tuyến đường.",
        "Liên kết có tốc độ truyền lớn nhất.",
        "Liên kết nằm sát máy nhận nhất."
      ],
      "ans": 1,
      "explain": "Tổng thời gian truyền hết tệp lớn qua nhiều liên kết nối tiếp bị quyết định bởi liên kết có tốc độ nhỏ nhất (bottleneck link). [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[HK252] Một gói tin dài L bit đi từ nguồn tới đích qua một switch hoạt động theo cơ chế store- and-forward; hai liên kết có tốc độ lần lượt là R1 và R2. Bỏ qua độ trễ xếp hàng, lan truyền và xử lý, tổng độ trễ truyền là bao nhiêu?",
      "options": [
        "L/(R1 + R2).",
        "L/R1 + L/R2.",
        "(R1 + R2)/L.",
        "2L/(R1 + R2)."
      ],
      "ans": 1,
      "explain": "Theo cơ chế store-and-forward qua 1 switch, tổng độ trễ truyền = L/R1 + L/R2. [Xem Cheatsheet Chương 1, trang 2–4]"
    },
    {
      "q": "[HK252] Một tệp dài F bit được gửi từ A tới B qua ba liên kết và hai switch. Tệp được cắt thành các segment dài S bit, mỗi segment gắn thêm 100 bit header. Mỗi liên kết có tốc độ R bps; bỏ qua độ trễ lan truyền. Biểu thức nào diễn tả độ trễ truyền tệp?",
      "options": [
        "F/R.",
        "(S + 100)/R.",
        "F (S + 100)/(RS).",
        "(F + 100)/R."
      ],
      "ans": 2,
      "explain": "Số segment là F/S, mỗi segment dài (S + 100) bit ⇒ độ trễ truyền tệp (bỏ qua phần điền ống pipeline cuối khi F >> S) là F(S + 100)/(RS). [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK252] Ký trực tiếp một tài liệu dung lượng lớn bằng RSA rất tốn thời gian tính toán. Trên thực tế, người ta tạo chữ ký số theo cách nào để hiệu quả hơn?",
      "options": [
        "Ký toàn bộ tài liệu bằng một khóa đối xứng dùng chung.",
        "Chỉ ký phần đầu của tài liệu để giảm khối lượng tính toán.",
        "Nén tài liệu lại rồi mới đưa vào thuật toán RSA.",
        "Tính giá trị băm của tài liệu rồi ký lên chính giá trị băm đó."
      ],
      "ans": 3,
      "explain": "Trên thực tế, chữ ký số được tạo bằng cách tính giá trị băm (message digest) của tài liệu rồi ký RSA lên chính giá trị băm đó để giảm chi phí tính toán. [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "[HK251] Đặc điểm nào sau đây mô tả đúng về phương pháp mã hóa đối xứng (Symmetric Encryption)?",
      "options": [
        "Sử dụng hai khóa khác nhau cho quá trình mã hóa và giải mã.",
        "Khóa mã hóa được công khai cho tất cả người dùng.",
        "Khóa dùng để mã hóa và giải mã là cùng một khóa và phải được giữ bí mật.",
        "Không cần sử dụng khóa trong quá trình mã hóa."
      ],
      "ans": 2,
      "explain": "Mã hóa đối xứng (Symmetric Encryption) dùng chung duy nhất một khóa bí mật cho cả quá trình mã hóa và giải mã. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Trong an toàn thông tin, thuộc tính Confidentiality nhằm đảm bảo điều gì?",
      "options": [
        "Dữ liệu không bị thay đổi trong quá trình truyền.",
        "Xác minh danh tính của người gửi.",
        "Chỉ các bên được phép mới có thể đọc và hiểu nội dung dữ liệu.",
        "Hệ thống luôn sẵn sàng phục vụ người dùng."
      ],
      "ans": 2,
      "explain": "Confidentiality (Tính bí mật) đảm bảo chỉ các bên được phép mới đọc và hiểu được nội dung dữ liệu (thường đạt được qua mã hóa). [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Thuộc tính bảo mật nào đảm bảo nội dung của một thông điệp chỉ có bên gửi và bên nhận hợp lệ mới có thể đọc được?",
      "options": [
        "Integrity.",
        "Authentication.",
        "Confidentiality / End-to-End Encryption.",
        "Availability."
      ],
      "ans": 2,
      "explain": "Confidentiality / End-to-End Encryption bảo vệ tính bí mật sao cho chỉ bên gửi và bên nhận hợp lệ mới đọc được nội dung. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Việc sử dụng private key để tạo chữ ký số (Digital Signature) chủ yếu cung cấp những thuộc tính bảo mật nào?",
      "options": [
        "Routing và Forwarding.",
        "Fragmentation và Reassembly.",
        "Authentication và Non-repudiation.",
        "Encryption và Multiplexing."
      ],
      "ans": 2,
      "explain": "Dùng Private Key ký số cung cấp tính Xác thực nguồn (Authentication) và Chống chối bỏ (Non-repudiation — khác với MAC). [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "[HK251] Một hàm băm H có tính chất Collision Resistance khi nào?",
      "options": [
        "Rất khó tìm x từ giá trị H(x).",
        "Rất khó tìm y ≠ x sao cho H(y) bằng một giá trị băm đã cho.",
        "Rất khó tìm hai giá trị khác nhau x ≠ y nhưng vẫn có H(x) = H(y).",
        "Không thể khôi phục khóa bí mật từ dữ liệu đã mã hóa."
      ],
      "ans": 2,
      "explain": "Collision Resistance (Kháng va chạm) nghĩa là về mặt tính toán rất khó tìm hai đầu vào khác nhau x ≠ y sao cho H(x) = H(y). [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "[HK251] Trong cơ chế mã hóa đối xứng, khóa được sử dụng ở phía gửi và phía nhận có đặc điểm như thế nào?",
      "options": [
        "Hai khóa hoàn toàn độc lập với nhau.",
        "Bên gửi sử dụng public key còn bên nhận sử dụng private key.",
        "Hai bên sử dụng cùng một khóa bí mật cho quá trình mã hóa và giải mã.",
        "Khóa giải mã được tự động tạo từ địa chỉ IP của bên nhận."
      ],
      "ans": 2,
      "explain": "Trong mã hóa đối xứng, hai bên gửi và nhận dùng chung một khóa bí mật duy nhất cho cả mã hóa và giải mã. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Xét các nhận định sau về Internet và mạng máy tính. Có bao nhiêu nhận định đúng?\n(a) Một host ở Việt Nam truy cập server đặt tại Mỹ: các gói tin có thể đi theo những đường khác nhau và đến đích không đúng thứ tự, vì lõi Internet sử dụng chuyển mạch gói phi kết nối.\n(b) Một gói tin có kích thước L = 8000 byte được truyền trên liên kết có tốc độ R = 100 Mbps. Khi đó, độ trễ truyền dẫn là 0,64 ms.\n(c) Một gói tin có kích thước 1000 byte, tốc độ truyền R = 1 Mbps, chiều dài liên kết 2500 km và tốc độ lan truyền 2,5 × 10^8 m/s. Khi đó d_trans = 8 ms và d_prop = 10 ms; nếu tăng R lên 10 Mbps thì d_prop giảm còn 1 ms.",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "ans": 2,
      "explain": "(a) Đúng (lõi Internet chuyển mạch gói phi kết nối). (b) Đúng: (8000×8)/10^8 = 0,64 ms. (c) Sai: d_prop = d/s không phụ thuộc tốc độ R (tăng R thì d_prop vẫn là 10 ms). ⇒ Có 2 nhận định đúng. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[HK251] Một gói tin đi từ host A đến host B qua đường sau:\nA → Hub → Switch Ethernet → Router R1 → Router R2 → Router R3 → Switch Ethernet → B Trên đường đi này, có bao nhiêu thiết bị cài đặt tầng IP (Network) và bao nhiêu thiết bị cài đặt tầng Link?",
      "options": [
        "5 thiết bị tầng IP – 8 thiết bị tầng Link",
        "5 thiết bị tầng IP – 7 thiết bị tầng Link",
        "3 thiết bị tầng IP – 7 thiết bị tầng Link",
        "8 thiết bị tầng IP – 8 thiết bị tầng Link"
      ],
      "ans": 1,
      "explain": "Tầng IP (Network): 2 Host + 3 Router = 5 thiết bị. Tầng Link: 2 Host + 2 Switch + 3 Router = 7 thiết bị (Hub chỉ ở tầng 1 Physical). [Xem Cheatsheet Chương 1, trang 6–7]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về các khía cạnh bảo mật mạng:\n(a) Tính bảo mật (confidentiality) đảm bảo chỉ bên gửi và bên nhận dự kiến mới hiểu được nội dung thông điệp, thường đạt được bằng cách mã hóa.\n(b) Tính xác thực (authentication) đảm bảo thông điệp không bị thay đổi trên đường truyền mà không bị phát hiện.\n(c) Tính toàn vẹn thông điệp (message integrity) yêu cầu bên gửi và bên nhận xác nhận đúng danh tính của nhau trước khi trao đổi dữ liệu.\n(d) Tính sẵn sàng và quyền truy cập (access and availability) bảo đảm dịch vụ vẫn có thể sử dụng được cho người dùng hợp lệ, và bị đe dọa bởi tấn công DoS/DDoS.\n(e) Một kênh truyền đã được mã hóa thì mặc nhiên bảo đảm luôn cả tính toàn vẹn và tính xác thực. Số phát biểu đúng là:",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 1,
      "explain": "Đúng 2 phát biểu: (a) Confidentiality và (d) Availability. Sai: (b) và (c) bị tráo định nghĩa giữa Authentication và Integrity; (e) mã hóa KHÔNG mặc nhiên đảm bảo toàn vẹn và xác thực. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Alice gửi thông điệp bí mật cho Bob bằng mã hóa khóa đối xứng. Xét các phát biểu sau:\n(a) Alice và Bob dùng chung một khóa K; Alice mã hóa bằng K_A(m), Bob giải mã bằng chính K đó để khôi phục m.\n(b) Vấn đề cốt lõi của hệ đối xứng là hai bên phải thống nhất khóa qua một kênh an toàn trước khi trao đổi dữ liệu.\n(c) DES và AES là các ví dụ của mã hóa khóa đối xứng; AES sử dụng khối 128 bit với khóa 128/192/256 bit.\n(d) Trong mã hóa khóa đối xứng, khóa mã hóa được công khai còn khóa giải mã được giữ bí mật.\n(e) Mã hóa khóa đối xứng thường nhanh hơn nhiều so với mã hóa khóa công khai, nên thực tế thường dùng khóa công khai để trao đổi khóa phiên rồi mã hóa dữ liệu bằng khóa đối xứng. Số phát biểu đúng là:",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "ans": 2,
      "explain": "Đúng 4 phát biểu: (a), (b), (c), (e). Sai ở (d) vì trong mã hóa đối xứng hai bên dùng chung 1 khóa bí mật, không có khóa công khai. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[HK251] Xét các phát biểu sau về mã hóa khóa công khai:\n(a) Mỗi bên có một cặp khóa: khóa công khai K+ được công bố rộng rãi, khóa riêng K− chỉ chủ sở hữu giữ.\n(b) Để gửi thông điệp bí mật cho Bob, Alice mã hóa bằng khóa công khai của Bob; chỉ Bob dùng khóa riêng của mình mới giải mã được: K⁻_B(K⁺_B(m)) = m.\n(c) Hệ khóa công khai loại bỏ hoàn toàn nhu cầu hai bên phải thống nhất khóa bí mật chung trước qua kênh an toàn.\n(d) Trong RSA, độ an toàn dựa trên việc phân tích một số rất lớn thành thừa số nguyên tố là bài toán khó về mặt tính toán.\n(e) Để tạo chữ ký số, Alice mã hóa (bản băm của) thông điệp bằng khóa công khai của chính mình; ai có khóa riêng của Alice đều xác minh được.\n(f) Mã hóa khóa công khai có chi phí tính toán lớn hơn nhiều so với khóa đối xứng, nên thường chỉ dùng để trao đổi khóa phiên. Số phát biểu đúng là:",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 2,
      "explain": "Đúng 5 phát biểu: (a), (b), (c), (d), (f). Sai ở (e) vì để ký số, Alice phải ký bằng KHÓA RIÊNG của mình và mọi người xác minh bằng KHÓA CÔNG KHAI của Alice. [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "[HK251] Xét các phát biểu sau về hàm băm, MAC, chữ ký số và chứng chỉ số:\n(a) Hàm băm mật mã (MD5, SHA-1) tạo ra message digest có độ dài cố định từ thông điệp có độ dài tùy ý, và về mặt tính toán rất khó tìm hai thông điệp khác nhau cho cùng một digest.\n(b) MAC (Message Authentication Code) được tạo bằng cách băm thông điệp kết hợp với một khóa bí mật chung; nhờ đó bên nhận có thể kiểm tra tính toàn vẹn và xác thực nguồn gốc của thông điệp.\n(c) Chữ ký số được tạo bằng cách Alice mã hóa message digest của thông điệp bằng khóa riêng của mình, thay vì mã hóa toàn bộ thông điệp, chủ yếu để giảm chi phí tính toán.\n(d) Khác với MAC dùng khóa bí mật chung, chữ ký số còn cung cấp thêm tính chống chối bỏ (non-repudiation).\n(e) Nonce là một giá trị chỉ dùng một lần trong một phiên; nó ngăn kẻ tấn công ghi lại và phát lại (replay) bản tin xác thực đã mã hóa từ phiên trước.\n(f) Chứng chỉ do CA cấp gắn kết danh tính của một thực thể với khóa công khai của thực thể đó; CA ký chứng chỉ bằng khóa riêng của CA, và bên xác minh dùng khóa công khai của CA để kiểm tra.\n(g) Nếu chỉ dùng hàm băm trần (không có khóa) gắn kèm thông điệp thì kẻ tấn công đứng giữa có thể sửa thông điệp rồi tính lại digest tương ứng mà bên nhận không phát hiện được. Số phát biểu đúng là:",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "ans": 3,
      "explain": "Cả 7 phát biểu (a)–(g) đều đúng theo lý thuyết giáo trình Chương 8 (Hàm băm, MAC, Chữ ký số, Non-repudiation, Nonce chống replay, Chứng chỉ CA, và lỗ hổng hàm băm trần trước MITM). [Lưu ý: File PDF gốc chỉ in các lựa chọn 3–6 và ghi nhầm C (5).] [Xem Cheatsheet Chương 8, trang 1–3]"
    }
  ],
  "🔥 [Đề mới HK251–252] Application": [
    {
      "q": "[HK252] Với HTTP không duy trì kết nối (non-persistent), mỗi đối tượng được tải về đều phải thiết lập một kết nối TCP riêng. Khi đó cần bao nhiêu RTT cho mỗi đối tượng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 1,
      "explain": "Với Non-persistent HTTP, mỗi đối tượng mở 1 kết nối TCP riêng (1 RTT bắt tay TCP + 1 RTT gửi GET/nhận đối tượng) ⇒ tốn 2 RTT mỗi đối tượng. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[HK252] Alice dùng phần mềm đọc thư chạy giao thức IMAP để lấy thư từ máy chủ thư của mình. Vậy bức thư đã được chuyển từ máy chủ thư của người gửi sang máy chủ thư của Alice bằng giao thức nào?",
      "options": [
        "POP3",
        "SMTP",
        "IMAP",
        "HTTP"
      ],
      "ans": 1,
      "explain": "Chuyển thư giữa hai máy chủ thư (Mail Server gửi → Mail Server nhận) luôn sử dụng giao thức đẩy SMTP (TCP cổng 25). [Xem Cheatsheet Chương 2, trang 4–5]"
    },
    {
      "q": "[HK252] Cơ chế server push được đưa vào HTTP/2 nhằm mục đích gì?",
      "options": [
        "Nén phần header của thông điệp để tiết kiệm băng thông.",
        "Cho phép máy chủ gửi trước những đối tượng mà nó biết máy khách sẽ cần, qua đó loại bỏ độ trễ chờ máy khách gửi yêu cầu tường minh.",
        "Mã hóa toàn bộ nội dung trao đổi giữa máy khách và máy chủ.",
        "Giúp máy chủ lưu lại trạng thái phiên làm việc của máy khách."
      ],
      "ans": 1,
      "explain": "Server Push trong HTTP/2 cho phép máy chủ đẩy trước các đối tượng biết chắc client sẽ cần, loại bỏ độ trễ chờ client gửi request tường minh. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[HK252] Ứng dụng nào dưới đây phân phối tệp tin theo mô hình ngang hàng, trong đó mỗi peer vừa tải xuống các phần dữ liệu vừa tải lên phục vụ các peer khác?",
      "options": [
        "FTP",
        "BitTorrent",
        "SMTP",
        "DNS"
      ],
      "ans": 1,
      "explain": "BitTorrent là ứng dụng chia sẻ tệp ngang hàng (P2P), nơi mỗi peer vừa tải xuống vừa tải lên các khối (chunks) phục vụ peer khác. [Xem Cheatsheet Chương 2, trang 1 & 6]"
    },
    {
      "q": "[HK252] Chọn phát biểu đúng khi so sánh kết nối HTTP duy trì (persistent) và không duy trì (non-persistent).",
      "options": [
        "Với kết nối không duy trì, nhiều đối tượng của cùng một trang Web được truyền trên một kết nối TCP duy nhất.",
        "Kết nối duy trì bắt buộc phải đóng lại ngay sau khi máy chủ gửi xong mỗi đối tượng.",
        "Với kết nối duy trì giữa trình duyệt và máy chủ gốc, một phân đoạn (segment) TCP duy nhất có thể mang hai thông điệp yêu cầu HTTP khác nhau.",
        "Kết nối không duy trì luôn cho thời gian đáp ứng ngắn hơn kết nối duy trì."
      ],
      "ans": 2,
      "explain": "Trên kết nối Persistent HTTP, các thông điệp gửi liên tiếp trên cùng luồng TCP nên 1 TCP segment hoàn toàn có thể mang 2 HTTP request khác nhau. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[HK252] Phát biểu nào mô tả đúng bản chất của hệ thống DNS?",
      "options": [
        "DNS là một cơ sở dữ liệu phân tán được hiện thực theo phân cấp các máy chủ tên, kèm giao thức tầng ứng dụng cho phép các host truy vấn để phân giải tên miền.",
        "DNS là giao thức tầng mạng dùng để chọn đường đi tối ưu cho gói tin giữa các router.",
        "DNS là dịch vụ cấp phát địa chỉ IP động cho các máy trạm khi khởi động.",
        "DNS là giao thức tầng ứng dụng dùng để truyền tệp tin giữa hai máy tính."
      ],
      "ans": 0,
      "explain": "DNS là cơ sở dữ liệu phân tán tổ chức phân cấp theo các máy chủ tên, đi kèm giao thức tầng ứng dụng để phân giải tên miền ↔ IP. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[HK252] Máy chủ Web không lưu giữ bất kỳ thông tin nào về những yêu cầu mà máy khách đã gửi trước đó, mỗi yêu cầu được xử lý hoàn toàn độc lập. Vì vậy HTTP được xếp vào loại giao thức nào?",
      "options": [
        "Stateful",
        "Connectionless",
        "Stateless",
        "Persistent"
      ],
      "ans": 2,
      "explain": "HTTP không lưu trạng thái các yêu cầu trước đó của client nên là giao thức Stateless (Không trạng thái). [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "[HK252] Mỗi resource record của DNS đều đi kèm một tham số cho biết bản ghi được phép tồn tại trong bộ nhớ đệm bao lâu trước khi phải làm mới hoặc bị xoá. Tham số đó có tên là gì?",
      "options": [
        "Type.",
        "Class.",
        "TTL.",
        "Name."
      ],
      "ans": 2,
      "explain": "TTL (Time-To-Live) trong DNS Resource Record quy định thời gian bản ghi được lưu trong cache trước khi hết hạn và phải làm mới/xóa. [Xem Cheatsheet Chương 2, trang 5–6]"
    },
    {
      "q": "[HK252] Dòng yêu cầu (request line) của một thông báo HTTP request chỉ chứa một số thành phần cố định. Thành phần nào dưới đây không nằm trên dòng này mà được đặt ở phần header?",
      "options": [
        "Method.",
        "Host.",
        "Request Target.",
        "HTTP Version."
      ],
      "ans": 1,
      "explain": "Request line của HTTP chỉ gồm Method + Request Target (URL) + HTTP Version; trường 'Host:' nằm ở phần Header lines bên dưới. [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "[HK252] Thiết bị trung gian nằm giữa trình duyệt và Web server, giữ lại bản sao của những tài nguyên đã tải để đáp ứng nhanh cho các yêu cầu sau đó, được gọi là gì?",
      "options": [
        "Mail Server.",
        "DHCP Server.",
        "Proxy Server.",
        "NAT Gateway."
      ],
      "ans": 2,
      "explain": "Proxy Server (Web Cache) đứng trung gian giữa trình duyệt và Web server, lưu bản sao tài nguyên để đáp ứng nhanh cho các yêu cầu sau. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[HK252] Cho các phát biểu sau về cổng mặc định của các giao thức:",
      "options": [
        "HTTP: TCP 80; HTTPS: TCP 443.",
        "DNS: UDP/TCP 53; SMTP: TCP 25.",
        "IMAP: TCP 143; POP3: TCP 110.",
        "FTP: TCP 20, 21; SSH: TCP 22. Có bao nhiêu phát biểu đúng? a) 1 b) 2 c) 3 d) 4"
      ],
      "ans": 3,
      "explain": "Cả 4 cặp đều đúng chuẩn mặc định: HTTP 80 / HTTPS 443, DNS 53 / SMTP 25, IMAP 143 / POP3 110, FTP 20–21 / SSH 22. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[HK252] Một máy trạm cần phân giải tên miền để mở trang Web. Truy vấn đầu tiên của máy trạm thường được gửi tới loại máy chủ DNS nào?",
      "options": [
        "Root DNS Server.",
        "Local DNS Server.",
        "TLD DNS Server.",
        "Authoritative DNS Server."
      ],
      "ans": 1,
      "explain": "Truy vấn DNS đầu tiên của máy trạm luôn gửi tới Local DNS Server (DNS cục bộ) trước khi đi hỏi phân cấp Root/TLD/Authoritative. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[HK252] Con người ghi nhớ máy chủ qua tên miền, còn thiết bị mạng lại cần địa chỉ IP để chuyển gói tin. Giao thức nào chịu trách nhiệm chuyển đổi giữa hai dạng định danh này?",
      "options": [
        "DNS.",
        "ARP.",
        "SMTP.",
        "HTTP."
      ],
      "ans": 0,
      "explain": "DNS (Domain Name System) chịu trách nhiệm phân giải giữa tên miền (dễ nhớ cho người) và địa chỉ IP (cho thiết bị mạng). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[HK252] Cho các phát biểu sau:\n(a) HTTP/1.1 hỗ trợ persistent connection nhưng vẫn gặp vấn đề Head-of-Line (HOL) blocking ở tầng ứng dụng khi dùng pipelining (request sau phải chờ response của request trước theo đúng thứ tự).\n(b) HTTP/2 sử dụng cơ chế multiplexing qua một kết nối TCP duy nhất, cho phép nhiều request/response chạy song song bằng cách chia nhỏ thành các frame, đồng thời hỗ trợ header compression (HPACK) và server push.\n(c) HTTP/3 vẫn chạy trên nền TCP giống HTTP/1.1 và HTTP/2, chỉ khác ở cách nén header.\n(d) HTTP/3 sử dụng giao thức QUIC chạy trên nền UDP, giúp loại bỏ HOL blocking ở tầng transport và có cơ chế thiết lập kết nối nhanh hơn nhờ tích hợp TLS. Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu: (a), (b), (d). Phát biểu (c) sai vì HTTP/3 chạy trên QUIC (nền UDP), KHÔNG chạy trên TCP. [Xem Cheatsheet Chương 2, trang 3–4]"
    },
    {
      "q": "[HK251] Ứng dụng chia sẻ file theo mô hình khách–chủ có thời gian phân phối tăng tuyến tính theo số người tải, trong khi mô hình ngang hàng thì không. Nguyên nhân cốt lõi của sự khác biệt này là gì?",
      "options": [
        "Vì các peer luôn đặt gần nhau về mặt địa lý nên độ trễ lan truyền nhỏ hơn.",
        "Vì mỗi peer mới tham gia không chỉ tạo thêm nhu cầu tải xuống mà còn đóng góp thêm băng thông tải lên cho hệ thống.",
        "Vì giao thức P2P dùng UDP nên tránh được chi phí bắt tay ba bước của TCP.",
        "Vì dữ liệu trong mạng P2P được nén lại trước khi truyền nên tổng lượng byte cần truyền nhỏ hơn."
      ],
      "ans": 1,
      "explain": "Tính tự mở rộng (self-scalability) của P2P đến từ việc mỗi peer mới tham gia vừa tạo nhu cầu tải xuống vừa đóng góp thêm băng thông tải lên cho hệ thống. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[HK251] DNS chọn UDP làm giao thức vận chuyển mặc định dù UDP không bảo đảm dữ liệu đến nơi. Lý do hợp lý nhất cho lựa chọn này là gì?",
      "options": [
        "Vì UDP có cơ chế truyền lại riêng nên vẫn bảo đảm độ tin cậy như TCP.",
        "Vì bản tin DNS thường gọn trong một datagram, dùng UDP tránh được chi phí thiết lập và đóng kết nối, còn việc mất gói được xử lý đơn giản bằng cách truy vấn lại ở tầng ứng dụng.",
        "Vì tường lửa chỉ cho phép lưu lượng UDP đi qua cổng 53.",
        "Vì DNS bắt buộc phải truyền quảng bá (broadcast) tới nhiều máy chủ cùng lúc."
      ],
      "ans": 1,
      "explain": "Bản tin DNS gọn trong 1 datagram nên dùng UDP giúp tránh chi phí bắt tay/đóng TCP; nếu mất gói chỉ cần truy vấn lại ở tầng ứng dụng. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[HK251] HTTP/2 chia thông điệp thành các frame và truyền xen kẽ nhằm khắc phục hiện tượng chặn đầu hàng (HOL blocking). Phát biểu nào đúng về giới hạn của giải pháp này?",
      "options": [
        "Giải pháp này loại bỏ hoàn toàn HOL blocking ở mọi tầng, nên QUIC không còn cần thiết.",
        "HOL blocking ở tầng ứng dụng được giải quyết, nhưng vì mọi luồng vẫn dùng chung một kết nối TCP nên một gói tin bị mất sẽ làm dữ liệu của tất cả các luồng phía sau phải chờ.",
        "Giải pháp này chỉ có tác dụng khi máy chủ và máy khách nằm trong cùng một mạng cục bộ.",
        "Việc chia frame làm tăng số kết nối TCP song song, do đó tiêu tốn nhiều tài nguyên máy chủ hơn."
      ],
      "ans": 1,
      "explain": "HTTP/2 giải quyết HOL blocking ở tầng ứng dụng nhờ multiplexing frame, nhưng mọi luồng vẫn chạy trên 1 kết nối TCP nên mất 1 gói TCP làm tất cả luồng sau phải chờ (TCP-level HOL blocking). [Xem Cheatsheet Chương 2, trang 3–4]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau:\n(a) HTTP có ghi nhớ lại client nào đã gọi để xử lý riêng cho lần sau.\n(b) Với 10 đối tượng, Non-persistent HTTP (không pipelining) mất nhiều RTT hơn Persistent HTTP.\n(c) Request line chứa Method + URL + HTTP version; Status line chứa HTTP version + mã trạng thái + cụm mô tả trạng thái.\n(d) Cookie thường được gửi kèm trong header của request (dòng Cookie:).\n(e) Web cache đóng vai trò server đối với client và đóng vai trò client đối với server gốc, có thể trả kết quả ngay nếu bản sao còn hợp lệ.\n(f) Proxy server là trung gian giữa client và server đích, có thể kiêm chức năng cache, lọc nội dung, ẩn IP client. Có bao nhiêu phát biểu đúng?",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 2,
      "explain": "Đúng 5 phát biểu là (b), (c), (d), (e), (f). Chỉ có (a) sai vì HTTP là stateless, không tự ghi nhớ client. [Lưu ý: File PDF gốc đếm nhầm thành B (4).] [Xem Cheatsheet Chương 2, trang 2–3]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau:\n(a) Khi 2 người dùng chung 1 mail server (VD: A@abc.com gửi cho B@abc.com), mail server dùng SMTP để vừa gửi mail vào message queue vừa đẩy trực tiếp vào mailbox của B mà không cần thông qua server mail khác.\n(b) Khi gửi mail khác server (A@abc.com → B@xyz.com), mail server của abc.com đóng vai trò SMTP client, chủ động mở kết nối TCP tới mail server xyz.com (đóng vai trò SMTP server) để chuyển mail.\n(c) Header lines (From, To, Subject, Date,...) trong mail chính là các SMTP command (như HELO, MAIL FROM, RCPT TO) dùng để điều khiển giao thức truyền tin.\n(d) Mailbox là nơi lưu mail chờ gửi đi ở phía server người gửi, còn message queue là nơi lưu mail đã nhận thành công ở phía server người nhận.\n(e) SMTP là giao thức push vì mail server chủ động đẩy mail đến mail server đích, trong khi IMAP/POP3 là giao thức pull vì mail client chủ động lấy mail từ mail server. Có bao nhiêu phát biểu đúng?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "ans": 1,
      "explain": "Đúng 3 phát biểu là (a), (b), (e). Sai ở (c) vì Header lines (From/To/Subject) không phải SMTP commands; sai ở (d) vì bị đảo ngược giữa Message Queue (server gửi) và Mailbox (server nhận). [Xem Cheatsheet Chương 2, trang 4–5]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau:\n(a) Một DNS record là một bộ 4 giá trị (Name, Value, Type, TTL), trong đó ý nghĩa của Name và Value sẽ thay đổi tùy theo Type của record đó.\n(b) Trong 4 loại record phổ biến: A ánh xạ hostname → địa chỉ IP, NS trả về hostname của DNS server có thẩm quyền cho một domain, CNAME cung cấp tên gọi bí danh (alias) cho hostname thật, còn MX trả về tên của mail server ứng với một tên miền.\n(c) Iterated query: DNS server được hỏi sẽ tự đi hỏi các server khác thay mặt client rồi trả kết quả cuối cùng về; Recursive query: DNS server chỉ trả lời “tôi không biết, hãy hỏi server X” để client tự đi tiếp.\n(d) Root DNS server biết địa chỉ của các TLD server; TLD server (.com, .org, .edu,...) biết địa chỉ của Authoritative server của từng domain; Authoritative server lưu trữ các resource record chính thức (A, MX,...) cho tên miền đó. Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu: (a), (b), (d). Sai ở (c) vì bị đảo ngược định nghĩa giữa Iterated query (trả về địa chỉ server kế tiếp) và Recursive query (server tự đi hỏi thay mặt client). [Xem Cheatsheet Chương 2, trang 5–6]"
    }
  ],
  "🔥 [Đề mới HK251–252] Transport": [
    {
      "q": "[HK252] TCP phải bảo đảm bên gửi không đẩy dữ liệu đi nhanh hơn khả năng tiếp nhận và xử lý của bên nhận. Cơ chế nào đảm nhiệm việc này?",
      "options": [
        "Điều khiển tắc nghẽn dựa trên số ACK trùng lặp nhận được.",
        "Điều khiển luồng: bên nhận thông báo kích thước cửa sổ nhận (rwnd) trong các segment ACK gửi về bên gửi.",
        "Cơ chế Slow Start làm tăng dần cửa sổ tắc nghẽn sau mỗi RTT.",
        "Cơ chế checksum giúp phát hiện các byte bị hỏng trên đường truyền."
      ],
      "ans": 1,
      "explain": "Điều khiển luồng (Flow Control) dùng trường cửa sổ nhận (rwnd) mà bên nhận báo trong ACK để bên gửi không đẩy dữ liệu làm tràn bộ đệm bên nhận. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK252] Sự kiện nào khiến bên gửi TCP kích hoạt cơ chế truyền lại nhanh (fast retransmit) mà không cần chờ bộ định thời hết hạn?",
      "options": [
        "Nhận được một ACK có giá trị lớn hơn dự kiến.",
        "Bộ định thời truyền lại vừa được khởi động lại.",
        "Nhận được ba ACK trùng lặp cho cùng một số thứ tự.",
        "Cửa sổ nhận rwnd được thông báo bằng 0."
      ],
      "ans": 2,
      "explain": "Fast Retransmit được kích hoạt khi bên gửi TCP nhận được 3 ACK trùng lặp (3 duplicate ACKs) cho cùng một số thứ tự, giúp truyền lại ngay không chờ timeout. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK252] Thủ tục thiết lập một kết nối TCP giữa máy khách và máy chủ được hoàn tất sau bao nhiêu bước trao đổi segment?",
      "options": [
        "1 bước",
        "2 bước",
        "3 bước",
        "4 bước"
      ],
      "ans": 2,
      "explain": "Thiết lập kết nối TCP hoàn tất sau 3 bước bắt tay (3-way handshake: SYN → SYN-ACK → ACK). [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK252] Trên cùng một máy tính có thể có nhiều tiến trình cùng trao đổi dữ liệu qua mạng. Tầng Vận chuyển dùng định danh nào để phân biệt các tiến trình đó với nhau?",
      "options": [
        "Địa chỉ MAC",
        "Địa chỉ IP",
        "Tên tiến trình do hệ điều hành cấp",
        "Số hiệu cổng (port number)"
      ],
      "ans": 3,
      "explain": "Tầng Vận chuyển dùng số hiệu cổng (Port number, 16-bit) để định danh và phân biệt các tiến trình ứng dụng trên cùng một máy tính. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[HK252] UDP không cài đặt bất kỳ cơ chế điều khiển tắc nghẽn nào. Hệ quả tiềm ẩn của đặc điểm này đối với mạng là gì?",
      "options": [
        "Luồng UDP có thể chiếm dụng băng thông đường truyền và ép các kết nối TCP phải liên tục giảm tốc độ, khiến tình trạng tắc nghẽn trở nên trầm trọng hơn.",
        "Tầng Mạng sẽ tự động kích hoạt cơ chế điều khiển luồng thay cho UDP.",
        "Các router buộc phải chuyển toàn bộ lưu lượng UDP sang dùng TCP trước khi chuyển tiếp.",
        "TCP sẽ tự động tăng cửa sổ tắc nghẽn để bù lại phần băng thông bị UDP chiếm."
      ],
      "ans": 0,
      "explain": "Khi mạng nghẽn, TCP tự giảm tốc độ còn UDP không có kiểm soát tắc nghẽn nên vẫn phát đều, dễ chiếm dụng băng thông, chèn ép TCP và làm nghẽn nặng thêm. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[HK252] Một lập trình viên xây dựng ứng dụng máy chủ trên nền UDP và cần biết địa chỉ IP cùng số cổng của máy khách để gửi phản hồi. Thông tin này được lấy bằng cách nào?",
      "options": [
        "Máy chủ phải thiết lập kết nối trước bằng connect() rồi mới đọc được địa chỉ nguồn.",
        "Hàm nhận dữ liệu recvfrom() trả về địa chỉ nguồn kèm theo dữ liệu của mỗi datagram.",
        "Địa chỉ nguồn được tầng Ứng dụng bắt buộc phải nhúng trong phần dữ liệu, UDP không cung cấp.",
        "Máy chủ tra cứu địa chỉ nguồn thông qua truy vấn DNS ngược."
      ],
      "ans": 1,
      "explain": "Trong lập trình UDP socket, hàm nhận dữ liệu recvfrom() tự động trả về địa chỉ nguồn (IP và port của client) kèm theo dữ liệu của mỗi datagram. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[HK252] TCP dùng một bộ định thời truyền lại duy nhất và nhân đôi khoảng thời gian chờ sau mỗi lần bộ định thời hết hạn. Mục đích chính của cơ chế lùi theo hàm mũ (exponential backoff) này là gì?",
      "options": [
        "Đo lường chính xác độ trễ lan truyền của đường truyền.",
        "Bảo đảm mọi segment đều được truyền lại đúng một lần duy nhất.",
        "Giãn dần nhịp truyền lại khi nghi ngờ mạng đang tắc nghẽn, tránh làm tình trạng tắc nghẽn thêm nghiêm trọng.",
        "Đồng bộ hóa bộ định thời giữa bên gửi và bên nhận."
      ],
      "ans": 2,
      "explain": "Nhân đôi TimeoutInterval sau mỗi lần timeout (Exponential Backoff) giúp giãn dần nhịp truyền lại khi nghi ngờ mạng đang tắc nghẽn. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK252] Khi viết một ứng dụng mạng, nhà phát triển thường có quyền quyết định tham số nào liên quan tới tầng Vận chuyển?",
      "options": [
        "Việc chọn giao thức tầng Vận chuyển sẽ sử dụng (TCP hay UDP) cùng một vài tham số như kích thước bộ đệm.",
        "Giá trị cửa sổ tắc nghẽn cwnd cho từng RTT.",
        "Thời điểm hết hạn của bộ định thời truyền lại trong TCP.",
        "Đường đi mà các segment sẽ được chuyển tiếp qua mạng."
      ],
      "ans": 0,
      "explain": "Lập trình viên ứng dụng chọn được giao thức tầng Giao vận (TCP/UDP) cùng một số tham số như kích thước bộ đệm tối đa (không điều khiển trực tiếp cwnd, timer hay định tuyến). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[HK252] TCP coi dữ liệu của ứng dụng như một dòng byte liên tục. Trong ngữ cảnh đó, số thứ tự (Sequence Number) của một segment đại diện cho đại lượng nào?",
      "options": [
        "Số lượng segment đã được truyền đi trước đó.",
        "Tổng số byte mà bên nhận còn có thể tiếp nhận.",
        "Số byte dữ liệu chứa trong chính segment đó.",
        "Vị trí của byte dữ liệu đầu tiên của segment trong dòng byte."
      ],
      "ans": 3,
      "explain": "Trong luồng byte của TCP, Sequence Number là vị trí (số thứ tự) của byte dữ liệu đầu tiên trong segment đó. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK252] Tập hợp các cơ chế giúp TCP tự điều tiết tốc độ phát dữ liệu khi mạng có dấu hiệu quá tải được gọi chung là gì?",
      "options": [
        "Flow control",
        "Congestion control",
        "Error correction",
        "Demultiplexing"
      ],
      "ans": 1,
      "explain": "Tập hợp các cơ chế giúp TCP tự điều tiết tốc độ gửi khi mạng quá tải gọi là Điều khiển tắc nghẽn (Congestion Control). [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK252] Một segment đã tới được máy đích. Tầng Vận chuyển ở máy đích căn cứ vào trường nào để chuyển dữ liệu tới đúng tiến trình ứng dụng?",
      "options": [
        "Sequence Number",
        "Địa chỉ IP đích trong IP datagram",
        "Số hiệu cổng đích (destination port)",
        "Checksum của segment"
      ],
      "ans": 2,
      "explain": "Tại máy đích, tầng Giao vận dựa vào Số hiệu cổng đích (Destination Port) để chuyển dữ liệu lên đúng tiến trình ứng dụng (demultiplexing). [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[HK252] Ngoài chức năng ghép kênh và tách kênh, UDP còn cung cấp thêm dịch vụ nào cho tầng Ứng dụng?",
      "options": [
        "Bảo đảm các datagram đến đích đúng thứ tự đã gửi.",
        "Kiểm tra lỗi trên toàn bộ datagram bằng trường checksum.",
        "Truyền lại những datagram bị mất trên đường truyền.",
        "Điều tiết tốc độ gửi theo khả năng tiếp nhận của bên nhận."
      ],
      "ans": 1,
      "explain": "Ngoài ghép/tách kênh (mux/demux), UDP chỉ cung cấp thêm dịch vụ kiểm tra lỗi cơ bản trên datagram bằng trường Checksum. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[HK252] TCP kết thúc pha Slow Start và bước vào pha Congestion Avoidance. Kể từ thời điểm đó, kích thước cửa sổ tắc nghẽn (cwnd) được tăng theo quy luật nào?",
      "options": [
        "Tiếp tục tăng gấp đôi sau mỗi RTT.",
        "Tăng thêm khoảng 1 MSS sau mỗi RTT.",
        "Giữ nguyên, không tăng thêm nữa.",
        "Được đặt lại về 1 MSS."
      ],
      "ans": 1,
      "explain": "Khi bước vào pha Congestion Avoidance (cwnd ≥ ssthresh), TCP tăng cửa sổ tắc nghẽn tuyến tính khoảng +1 MSS sau mỗi RTT. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK252] Bên gửi chạy TCP Reno nhận được ba ACK trùng lặp liên tiếp cho cùng một byte. Cửa sổ tắc nghẽn sẽ được xử lý ra sao?",
      "options": [
        "Đặt về 1 MSS.",
        "Giữ nguyên như trước đó.",
        "Giảm còn một nửa giá trị hiện tại.",
        "Tăng lên gấp đôi."
      ],
      "ans": 2,
      "explain": "Trong TCP Reno, khi nhận 3 ACK trùng lặp (Fast Retransmit), cửa sổ tắc nghẽn giảm còn một nửa (về ssthresh = cwnd/2) thay vì hạ về 1 MSS như timeout. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK252] TCP đánh số theo từng byte của luồng dữ liệu. Trường Sequence Number trong header của một segment mang ý nghĩa gì?",
      "options": [
        "Số thứ tự của byte dữ liệu đầu tiên nằm trong segment đó.",
        "Tổng số byte mà bên gửi đã phát đi từ đầu kết nối.",
        "Thứ tự của segment trong dãy segment được truyền.",
        "Số ACK tương ứng với segment nhận được ngay trước đó."
      ],
      "ans": 0,
      "explain": "Sequence Number trong TCP header biểu thị số thứ tự của byte dữ liệu đầu tiên nằm trong segment đó. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK252] Với các ứng dụng thời gian thực như thoại qua Internet, việc mất một lượng nhỏ dữ liệu vẫn chấp nhận được nhưng độ trễ phải thấp. Giao thức tầng Vận chuyển nào thích hợp nhất?",
      "options": [
        "TCP.",
        "SCTP.",
        "UDP.",
        "SMTP."
      ],
      "ans": 2,
      "explain": "Ứng dụng thời gian thực (VoIP) nhạy cảm với độ trễ và chịu mất ít gói nên phù hợp nhất với giao thức UDP. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[HK252] Khi phát hiện dấu hiệu quá tải trên đường truyền, TCP phải tự hạ tốc độ phát dữ liệu. Cơ chế đảm nhiệm việc này có tên là gì?",
      "options": [
        "Điều khiển luồng (Flow Control).",
        "Điều khiển tắc nghẽn (Congestion Control).",
        "Kiểm tra lỗi bằng Checksum.",
        "Phân mảnh dữ liệu (Fragmentation)."
      ],
      "ans": 1,
      "explain": "Cơ chế giúp TCP tự hạ tốc độ khi phát hiện dấu hiệu quá tải trên mạng là Điều khiển tắc nghẽn (Congestion Control). [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[HK251] Đặc điểm chính của giao thức Go-Back-N (GBN) là gì?",
      "options": [
        "Receiver lưu và sắp xếp tất cả các gói nhận được ngoài thứ tự.",
        "Khi mất một gói, sender gửi lại tất cả các gói từ gói bị mất trở đi.",
        "Chỉ gửi lại đúng gói bị mất.",
        "Không sử dụng cơ chế ACK."
      ],
      "ans": 1,
      "explain": "Trong Go-Back-N (GBN), khi mất một gói, bên nhận loại bỏ các gói đến sai thứ tự và bên gửi phải truyền lại toàn bộ các gói từ gói bị mất trở đi. [Xem Cheatsheet Chương 3, trang 3]"
    },
    {
      "q": "[HK251] Đặc điểm của TCP khi sử dụng Selective Acknowledgment (SACK) là gì?",
      "options": [
        "Khi mất một gói, sender gửi lại toàn bộ các gói được truyền sau đó.",
        "Receiver bỏ qua các gói đến ngoài thứ tự.",
        "Chỉ các gói bị mất mới được gửi lại.",
        "Không sử dụng ACK để xác nhận dữ liệu."
      ],
      "ans": 2,
      "explain": "TCP SACK (Selective Acknowledgment) cho phép bên nhận báo rõ các khối đã nhận, giúp bên gửi chỉ cần truyền lại đúng các gói bị mất. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK251] TCP sử dụng những thông tin nào để xác định socket đích khi thực hiện demultiplexing dữ liệu?",
      "options": [
        "Chỉ Source Port.",
        "Chỉ Destination Port.",
        "Chỉ IP đích và IP nguồn.",
        "Source IP, Destination IP, Source Port, Destination Port."
      ],
      "ans": 3,
      "explain": "TCP demultiplexing xác định socket dựa trên bộ 4 thông số (4-tuple): Source IP, Destination IP, Source Port, Destination Port. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[HK251] TCP sử dụng số thứ tự (Sequence Number) có độ dài 32 bit. Kích thước dữ liệu tối đa tương ứng với không gian số thứ tự này là bao nhiêu?",
      "options": [
        "2^16 bytes.",
        "2^24 bytes.",
        "2^32 bytes.",
        "Không giới hạn."
      ],
      "ans": 2,
      "explain": "Trường Sequence Number của TCP dài 32 bit nên không gian đánh số tương ứng tối đa 2^32 bytes (trước khi quay vòng modulo 2^32). [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) Hai socket UDP khác nhau trên cùng một máy chủ có thể có cùng số cổng đích nếu chúng khác địa chỉ IP nguồn của gói tin đến.\n(b) Nếu một máy chủ TCP nhận đồng thời nhiều kết nối từ các client khác nhau nhưng cùng cổng nguồn ngẫu nhiên trùng nhau (do trùng hợp), server vẫn phân biệt được nhờ khác IP nguồn trong bộ 4 tham số.\n(c) Khi kích thước dữ liệu ứng dụng chia hết cho MSS, số segment tạo ra vẫn có thể nhiều hơn kết quả phép chia nếu có thêm segment điều khiển (SYN/FIN/ACK thuần)\n(d) Vì UDP không quản lý kết nối theo 4-tuple, nên hai tiến trình khác nhau trên cùng một máy không thể cùng lúc nhận dữ liệu UDP nếu cùng chung một cổng đích",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu là (b), (c), (d): (a) sai vì UDP demux chỉ dựa trên 2-tuple (Dst IP, Dst Port); (b) đúng nhờ khác Src IP trong 4-tuple TCP; (c) đúng nếu tính thêm segment điều khiển; (d) đúng theo mặc định 2 tiến trình không thể giữ chung 1 cổng đích UDP. [Lưu ý: File PDF gốc ghi B (2).] [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) UDP có kích thước header cố định là 8 bytes và sử dụng UDP checksum để phát hiện lỗi trong quá trình truyền dữ liệu.\n(b) UDP nhanh hơn TCP chủ yếu vì không có bắt tay ba bước, không sử dụng ACK, không kiểm soát luồng và không kiểm soát tắc nghẽn, từ đó giảm độ trễ xử lý; tốc độ không đơn thuần đến từ việc header UDP nhỏ hơn TCP.\n(c) Khi UDP và TCP cùng chia sẻ một đường truyền bị tắc nghẽn, TCP sẽ tự động giảm tốc độ gửi do cơ chế kiểm soát tắc nghẽn, trong khi UDP có thể tiếp tục gửi với tốc độ không đổi, dẫn đến TCP có thể bị “chèn ép” băng thông bởi UDP.\n(d) UDP được ưa chuộng cho streaming đa phương tiện, DNS và SNMP vì các ứng dụng này có thể chấp nhận mất gói nhưng nhạy cảm với độ trễ, trong khi cơ chế truyền lại (Retransmission) của TCP tuy đảm bảo độ tin cậy nhưng có thể gây thêm độ trễ.",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 3,
      "explain": "Cả 4 phát biểu (a)–(d) đều đúng: header UDP 8B + checksum, lý do UDP nhanh hơn TCP, UDP chèn ép TCP khi tắc nghẽn, và lý do UDP phù hợp streaming/DNS/SNMP. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[HK251] Xét các phát biểu sau về giao thức TCP và cơ chế truyền dữ liệu tin cậy:\n(a) Nếu byte đầu tiên trong segment TCP có Sequence Number là 1000 và segment chứa 500 byte dữ liệu (byte 1000–1499), thì ACK number bên nhận gửi lại khi nhận đủ, không mất gói, sẽ là 1500, tức số thứ tự của byte tiếp theo mà bên nhận mong đợi.\n(b) Trong cơ chế Go-Back-N, nếu một gói tin trong cửa sổ (window) bị mất, bên gửi sẽ phải truyền lại toàn bộ các gói tin kể từ gói bị mất trở đi, kể cả những gói đã được truyền đúng và đến nơi sau đó nhưng bị bên nhận hủy vì không đúng thứ tự mong đợi.\n(c) TCP tính EstimatedRTT theo công thức trung bình trượt có trọng số theo cấp số nhân (EWMA):EstimatedRTT = (1 − α)×EstimatedRTT + α×SampleRTT, trong đó SampleRTT mới nhất có trọng số α (thường α = 0.125); giá trị Timeout được đặt lớn hơn EstimatedRTT một khoảng, cộng thêm 4 × DevRTT, để tránh timeout giả do biến động trễ.\n(d) TCP Fast Retransmit được kích hoạt khi bên gửi nhận được 3 ACK trùng lặp liên tiếp cho cùng một số thứ tự, giúp bên gửi truyền lại segment bị nghi ngờ mất ngay lập tức mà không cần chờ hết thời gian timeout, qua đó cải thiện hiệu năng truyền dữ liệu.\n(e) Trong bắt tay 3 bước (3-way handshake), client gửi SYN với ISN của mình; server phản hồi SYNACK vừa xác nhận bằng ACK = ISNclient + 1, vừa gửi ISN riêng của server; cuối cùng client gửi ACK xác nhận ISN của server, hoàn tất thiết lập kết nối trước khi truyền dữ liệu ứng dụng.",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "ans": 3,
      "explain": "Cả 5 phát biểu (a)–(e) đều đúng về TCP Seq/ACK (1000+500=1500), Go-Back-N, EWMA EstimatedRTT/TimeoutInterval, Fast Retransmit 3 dup ACK và bắt tay 3 bước. [Xem Cheatsheet Chương 3, trang 3–6]"
    },
    {
      "q": "[HK251] Xét các phát biểu sau về TCP Slow Start, Congestion Control và Flow Control:\n(a) Trong TCP Slow Start, cwnd (congestion window) bắt đầu từ giá trị nhỏ (thường 1 MSS) và tăng gấp đôi sau mỗi RTT nhận đủ ACK (tăng theo cấp số nhân), cho đến khi đạt ngưỡng ssthresh thì chuyển sang giai đoạn Congestion Avoidance với tốc độ tăng tuyến tính.\n(b) Trong TCP Reno, khi phát hiện mất gói qua 3 ACK trùng lặp (Fast Retransmit), ssthresh được đặt bằng một nửa cwnd hiện tại và cwnd giảm về ssthresh (Fast Recovery) rồi tiếp tục Congestion Avoidance, khác với trường hợp mất gói do timeout thì cwnd phải reset về 1 MSS và quay lại Slow Start.\n(c) Cơ chế kiểm soát luồng (Flow Control) trong TCP dùng trường Receive Window (rwnd) do bên nhận thông báo để giới hạn lượng dữ liệu bên gửi có thể gửi thêm, nhằm tránh làm tràn bộ đệm của bên nhận. Đây là cơ chế kiểm soát giữa hai đầu cuối, độc lập với tình trạng nghẽn của mạng.\n(d) Tốc độ gửi thực tế của TCP tại một thời điểm bị giới hạn bởi giá trị nhỏ hơn giữa cwnd (do kiểm soát tắc nghẽn) và rwnd (do bên nhận thông báo), tức effective window = min(cwnd, rwnd), thể hiện rằng kiểm soát luồng và kiểm soát tắc nghẽn hoạt động song song nhưng phục vụ hai mục đích khác nhau.",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 3,
      "explain": "Cả 4 phát biểu (a)–(d) đều đúng về Slow Start, TCP Reno (3 dup ACK vs Timeout), Flow Control (rwnd) và cửa sổ hiệu dụng min(cwnd, rwnd). [Xem Cheatsheet Chương 3, trang 6]"
    }
  ],
  "🔥 [Đề mới HK251–252] Network": [
    {
      "q": "[HK252] Trong một số kiến trúc chuyển tiếp, router không chỉ dựa vào địa chỉ đích mà có thể căn cứ đồng thời nhiều trường trong header của gói tin để quyết định hành động. Mô hình chuyển tiếp tổng quát này được gọi là gì?",
      "options": [
        "Chuyển tiếp dựa trên địa chỉ đích (destination-based forwarding).",
        "Chuyển tiếp theo lớp (class-based forwarding), trong đó gói tin được so trùng trên nhiều trường header rồi áp dụng hành động tương ứng.",
        "Chuyển tiếp theo nguyên tắc so trùng prefix dài nhất (longest prefix matching).",
        "Chuyển tiếp theo thứ tự đến của gói tin trong hàng đợi đầu ra."
      ],
      "ans": 1,
      "explain": "Chuyển tiếp tổng quát / theo lớp (Generalized / Class-based forwarding trong SDN/OpenFlow) so khớp đồng thời nhiều trường header rồi áp dụng hành động tương ứng. [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "[HK252] Khi một máy tính vừa tham gia mạng và chưa có địa chỉ IP hợp lệ, nó cần gửi DHCP Discover để tìm DHCP Server. Địa chỉ đích nào được sử dụng để truyền gói tin này đến các thiết bị trong cùng mạng?",
      "options": [
        "192.168.1.1.",
        "127.0.0.1.",
        "255.255.255.255.",
        "224.0.0.1."
      ],
      "ans": 2,
      "explain": "Khi chưa có IP, máy trạm gửi DHCP Discover tới địa chỉ broadcast cục bộ 255.255.255.255 để tìm DHCP Server trong LAN. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[HK252] Không gian địa chỉ 32 bit của IPv4 đang dần cạn kiệt trước sự bùng nổ số lượng thiết bị kết nối Internet. Giải pháp căn cơ, mang tính lâu dài cho vấn đề này là gì?",
      "options": [
        "Tăng giá trị trường TTL trong IP header.",
        "Chuyển sang sử dụng IPv6 với không gian địa chỉ 128 bit.",
        "Rút ngắn thời gian thuê địa chỉ do DHCP cấp phát.",
        "Tăng kích thước MTU trên mọi đường truyền."
      ],
      "ans": 1,
      "explain": "Giải pháp căn cơ và lâu dài cho sự cạn kiệt không gian 32-bit của IPv4 là chuyển sang IPv6 với không gian địa chỉ 128-bit (2^128 địa chỉ). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "[HK252] Khi một gói tin đi vào router, router đối chiếu thông tin trong header của gói tin với nội dung của một cấu trúc dữ liệu để quyết định cổng ra. Cấu trúc dữ liệu đó là gì?",
      "options": [
        "Bảng chuyển tiếp (forwarding table)",
        "Bảng ARP",
        "Bảng trạng thái kết nối TCP",
        "Bộ đệm hàng đợi ở cổng vào"
      ],
      "ans": 0,
      "explain": "Router đối chiếu header gói tin với Bảng chuyển tiếp (Forwarding Table / FIB) để quyết định cổng ra. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[HK252] Bộ điều khiển trong kiến trúc SDN được mô tả là “tập trung về mặt logic”. Vì sao mô hình này vẫn đạt được khả năng chịu lỗi và độ sẵn sàng cao?",
      "options": [
        "Vì mỗi router tự lưu một bản sao đầy đủ của bộ điều khiển bên trong phần cứng của mình.",
        "Vì bộ điều khiển chỉ tập trung về mặt logic, còn trên thực tế được hiện thực bằng một tập máy chủ phân tán, có nhân bản và đồng bộ trạng thái với nhau.",
        "Vì toàn bộ chức năng điều khiển được đặt trên duy nhất một máy chủ đặt tại trung tâm dữ liệu có nguồn điện dự phòng.",
        "Vì bộ điều khiển không lưu bất kỳ trạng thái nào nên hỏng lúc nào cũng không ảnh hưởng."
      ],
      "ans": 1,
      "explain": "SDN Controller chỉ tập trung về mặt logic; trên thực tế được triển khai phân tán trên một cụm máy chủ có nhân bản và đồng bộ trạng thái để đảm bảo chịu lỗi và sẵn sàng cao. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[HK252] Ngoài việc thay đổi địa chỉ IP nguồn, thiết bị NAT còn phải sửa thêm trường nào trong gói tin đi ra Internet?",
      "options": [
        "Địa chỉ IP đích",
        "Số hiệu cổng nguồn",
        "Trường protocol",
        "Trường TTL"
      ],
      "ans": 1,
      "explain": "Khi gói tin đi ra Internet qua NAT/PAT, ngoài đổi Source IP sang Public IP, NAT còn đổi cả Số hiệu cổng nguồn (Source Port) và lưu vào bảng ánh xạ NAT. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[HK252] Xét trên phương diện tài nguyên tiêu tốn cho mạng, định tuyến tĩnh có ưu điểm nào so với định tuyến động?",
      "options": [
        "Không sinh ra lưu lượng cập nhật định tuyến định kỳ, đồng thời tiết kiệm CPU và bộ nhớ của router.",
        "Hội tụ nhanh hơn mỗi khi một liên kết trong mạng bị đứt.",
        "Tự động phát hiện và loại bỏ các tuyến đường bị lặp vòng.",
        "Cho phép router tự học tuyến đường mà không cần người quản trị can thiệp."
      ],
      "ans": 0,
      "explain": "Định tuyến tĩnh không phát sinh bản tin cập nhật định kỳ, nhờ đó tiết kiệm băng thông, CPU và bộ nhớ của router. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[HK252] Một router thông thường hiện thực đầy đủ những tầng nào trong chồng giao thức?",
      "options": [
        "Chỉ tầng Vật lý và tầng Liên kết dữ liệu.",
        "Tầng Vật lý, tầng Liên kết dữ liệu và tầng Mạng.",
        "Cả năm tầng: Vật lý, Liên kết dữ liệu, Mạng, Vận chuyển và Ứng dụng.",
        "Chỉ tầng Mạng và tầng Vận chuyển."
      ],
      "ans": 1,
      "explain": "Router thông thường hiện thực đầy đủ 3 tầng dưới cùng: Vật lý (Physical), Liên kết dữ liệu (Data Link) và Mạng (Network). [Xem Cheatsheet Chương 1, trang 6–7]"
    },
    {
      "q": "[HK252] Mỗi nút trong giải thuật Distance Vector cập nhật chi phí đường đi dựa trên giải thuật nền tảng nào?",
      "options": [
        "Dijkstra",
        "Prim",
        "Bellman-Ford",
        "Kruskal"
      ],
      "ans": 2,
      "explain": "Thuật toán Distance Vector cập nhật chi phí đường đi dựa trên phương trình Bellman-Ford: D_x(y) = min_v { c(x,v) + D_v(y) }. [Xem Cheatsheet Chương 5, trang 2–3]"
    },
    {
      "q": "[HK252] Những công ty như Google tự xây dựng hệ thống mạng riêng nối các trung tâm dữ liệu của mình và kết nối thẳng tới các ISP truy nhập nhằm đưa nội dung tới người dùng. Thành phần này trong cấu trúc Internet được gọi là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "Mạng của nhà cung cấp nội dung (content provider network)",
        "ISP truy nhập nội vùng (local ISP)"
      ],
      "ans": 2,
      "explain": "Hệ thống mạng riêng của các tập đoàn lớn như Google nối các Data Center và kết nối thẳng tới ISP truy nhập gọi là Content Provider Network. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] ICMP thường được xem là nằm ngay phía trên IP. Trên thực tế, các thông điệp ICMP được vận chuyển qua mạng như thế nào?",
      "options": [
        "Được đặt trong phần dữ liệu (payload) của IP datagram rồi mới truyền đi.",
        "Được đóng trong TCP segment để bảo đảm tới nơi tin cậy.",
        "Được đóng trong UDP datagram và gửi tới cổng 7.",
        "Được truyền trực tiếp trên khung tin của tầng Liên kết dữ liệu, không cần IP."
      ],
      "ans": 0,
      "explain": "Các thông điệp ICMP được đóng gói trực tiếp trong phần dữ liệu (payload) của gói tin IP datagram (Protocol = 1). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "[HK252] Trong tiến trình chọn tuyến của BGP, sau khi đã so sánh thuộc tính LOCAL-PREF mà vẫn còn nhiều tuyến ngang nhau, router sẽ xét tiếp thuộc tính nào?",
      "options": [
        "NEXT-HOP",
        "Độ dài AS-PATH",
        "Router-ID của bên gửi",
        "Số hiệu cổng của phiên BGP"
      ],
      "ans": 1,
      "explain": "Trong tiến trình chọn tuyến BGP, sau khi xét LOCAL-PREF mà vẫn còn các tuyến ngang nhau, router xét tiếp độ dài AS-PATH ngắn nhất. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[HK252] Các ISP khu vực đều phải mua dịch vụ chuyển tiếp từ nhóm nhà cung cấp nằm ở đỉnh phân cấp Internet, có phạm vi phủ toàn cầu. Nhóm này được gọi là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "Mạng truy nhập (access network)",
        "Mạng nhà cung cấp nội dung"
      ],
      "ans": 0,
      "explain": "Tier-1 ISP nằm ở đỉnh phân cấp Internet, phủ toàn cầu, cung cấp dịch vụ chuyển tiếp cho các ISP khu vực bên dưới. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] Tốc độ gói tin được chuyển tới một cổng ra của router lớn hơn tốc độ của đường truyền gắn với cổng đó. Điều gì sẽ xảy ra tại bộ đệm đầu ra?",
      "options": [
        "Gói tin bị trả ngược lại cổng vào để chờ xử lý sau.",
        "Gói tin phải xếp hàng trong bộ đệm, sinh ra độ trễ hàng đợi và có thể bị loại bỏ khi bộ đệm đầy.",
        "Router tự động tăng tốc độ đường truyền của cổng ra cho phù hợp.",
        "Gói tin được chuyển sang một cổng ra bất kỳ khác đang rảnh."
      ],
      "ans": 1,
      "explain": "Khi tốc độ gói tới cổng ra lớn hơn tốc độ đường truyền cổng ra, gói phải xếp hàng trong bộ đệm (gây trễ hàng đợi) và bị loại khi bộ đệm đầy. [Xem Cheatsheet Chương 4, trang 1–2]"
    },
    {
      "q": "[HK252] Giao thức nào đóng vai trò “chất keo” gắn hàng chục nghìn Autonomous System riêng lẻ lại thành một mạng Internet thống nhất?",
      "options": [
        "OSPF",
        "RIP",
        "BGP",
        "ICMP"
      ],
      "ans": 2,
      "explain": "BGP (Border Gateway Protocol) là giao thức định tuyến liên miền đóng vai trò 'chất keo' gắn kết hàng chục nghìn AS thành mạng Internet thống nhất. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[HK252] Cơ chế đánh địa chỉ nào cho phép bỏ khái niệm lớp địa chỉ, để phần prefix của mạng có độ dài tùy ý và nhờ đó chia subnet linh hoạt hơn?",
      "options": [
        "CIDR",
        "NAT",
        "DHCP",
        "ARP"
      ],
      "ans": 0,
      "explain": "CIDR (Classless Interdomain Routing) bỏ phân lớp cố định, cho phép độ dài prefix tùy ý để chia subnet và gộp tuyến linh hoạt. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[HK252] Một router chạy giải thuật định tuyến kiểu Link State sẽ dùng giải thuật nào để tính cây đường đi ngắn nhất từ chính nó tới mọi mạng đích?",
      "options": [
        "Bellman-Ford",
        "Dijkstra",
        "Round Robin",
        "Longest Prefix Matching"
      ],
      "ans": 1,
      "explain": "Router chạy giao thức Link State (như OSPF) sử dụng thuật toán Dijkstra để tính cây đường đi ngắn nhất. [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "[HK252] Trước khi chuyển tiếp một packet, router phải quyết định gói tin sẽ đi ra khỏi giao diện nào. Quyết định này được tra cứu từ đâu?",
      "options": [
        "Routing Protocol.",
        "Forwarding Table.",
        "Hàng đợi đệm ở cổng ra.",
        "Bộ nhớ đệm ARP."
      ],
      "ans": 1,
      "explain": "Router tra cứu Bảng chuyển tiếp (Forwarding Table / FIB) để xác định giao diện ngõ ra cho mỗi gói tin. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[HK252] Một router BGP nhận được nhiều tuyến khác nhau cùng dẫn tới một mạng đích. Thuộc tính nào được đem ra so sánh đầu tiên trong tiến trình chọn tuyến?",
      "options": [
        "AS-PATH.",
        "NEXT-HOP.",
        "LOCAL-PREF.",
        "MED."
      ],
      "ans": 2,
      "explain": "Trong tiến trình chọn tuyến BGP, thuộc tính chính sách LOCAL-PREF (lớn nhất) luôn được đem ra so sánh ĐẦU TIÊN. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[HK252] Các giải thuật định tuyến kiểu Distance Vector dựa trên một hệ thức đệ quy để tìm chi phí nhỏ nhất từ một nút tới mọi nút còn lại. Hệ thức đó mang tên gì?",
      "options": [
        "Phương trình Bellman-Ford.",
        "Phương trình Dijkstra.",
        "Định luật Little.",
        "Định lý Nyquist."
      ],
      "ans": 0,
      "explain": "Các thuật toán Distance Vector dựa trên hệ thức đệ quy Bellman-Ford để tìm chi phí ngắn nhất từ một nút tới mọi nút khác. [Xem Cheatsheet Chương 5, trang 2–3]"
    },
    {
      "q": "[HK252] So với định tuyến động, định tuyến tĩnh (Static Routing) có lợi thế nào?",
      "options": [
        "Tự động thích ứng mỗi khi cấu trúc mạng thay đổi.",
        "Không cần bất kỳ thao tác cấu hình thủ công nào.",
        "Tiết kiệm tài nguyên xử lý vì router không phải chạy giao thức định tuyến động.",
        "Luôn bảo đảm chọn được tuyến đường tối ưu."
      ],
      "ans": 2,
      "explain": "Lợi thế tài nguyên của định tuyến tĩnh là không phải chạy giao thức định tuyến động, giúp tiết kiệm CPU, bộ nhớ và băng thông cập nhật. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[HK252] Internet được tạo thành từ nhiều Autonomous System thuộc các tổ chức khác nhau. Giao thức nào đảm nhiệm việc trao đổi thông tin định tuyến giữa các Autonomous System?",
      "options": [
        "OSPF.",
        "RIP.",
        "IS-IS.",
        "BGP."
      ],
      "ans": 3,
      "explain": "BGP là giao thức định tuyến liên miền đảm nhiệm trao đổi thông tin định tuyến GIỮA các Autonomous System (AS). [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[HK251] Trong Link State Routing, nếu một liên kết giữa hai router liên tục thay đổi trạng thái trong kết quả tính đường đi ngắn nhất, nguyên nhân có thể là gì?",
      "options": [
        "Router không sử dụng thuật toán Dijkstra.",
        "Gói tin bị mất hoàn toàn trên mạng.",
        "Chi phí liên kết thay đổi liên tục gây hiện tượng route oscillation.",
        "Tất cả router sử dụng cùng một địa chỉ IP."
      ],
      "ans": 2,
      "explain": "Trong Link State, nếu chi phí liên kết phụ thuộc vào tải tức thời và thay đổi liên tục, kết quả tính đường đi ngắn nhất bị đổi qua lại liên tục gọi là Route Oscillation (dao động tuyến). [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "[HK251] Trong router Cisco, chức năng chuyển tiếp packet dựa trên forwarding table thuộc về plane nào?",
      "options": [
        "Control Plane.",
        "Management Plane.",
        "Application Plane.",
        "Data Plane."
      ],
      "ans": 3,
      "explain": "Chức năng chuyển tiếp (forwarding) gói tin dựa trên bảng chuyển tiếp nằm ở Mặt phẳng dữ liệu (Data Plane). [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[HK251] Mục tiêu chính của kỹ thuật Route Aggregation trong định tuyến IP là gì?",
      "options": [
        "Tăng số lượng địa chỉ IP có thể sử dụng.",
        "Tăng tốc độ truyền dữ liệu trên đường truyền.",
        "Giảm kích thước bảng định tuyến bằng cách gộp nhiều route.",
        "Loại bỏ nhu cầu sử dụng router trong mạng."
      ],
      "ans": 2,
      "explain": "Mục tiêu chính của Route Aggregation (gộp tuyến) là gộp nhiều tuyến liên tiếp thành một tiền tố ngắn hơn để giảm kích thước bảng định tuyến. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[HK251] Khi một router có nhiều route phù hợp với địa chỉ IP đích, nguyên tắc nào được sử dụng để lựa chọn route?",
      "options": [
        "Chọn route dựa trên MAC address nguồn.",
        "Chọn route có metric nhỏ nhất bất kể subnet mask.",
        "Chọn route có prefix khớp dài nhất với địa chỉ IP đích.",
        "Chọn route được quảng bá đầu tiên."
      ],
      "ans": 2,
      "explain": "Nguyên tắc Longest Prefix Matching (LPM) chọn tuyến đường có phần tiền tố (prefix) khớp dài nhất với địa chỉ IP đích. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[HK251] Trong kiến trúc router, plane nào chịu trách nhiệm thực hiện quyết định chuyển tiếp packet dựa trên forwarding table?",
      "options": [
        "Control Plane.",
        "Management Plane.",
        "Application Plane.",
        "Data Plane."
      ],
      "ans": 3,
      "explain": "Trong kiến trúc router, Data Plane thực hiện quyết định chuyển tiếp gói tin cục bộ dựa trên forwarding table. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[HK251] Việc sử dụng NAT trong mạng Internet được xem là ảnh hưởng đến nguyên tắc thiết kế Internet nào?",
      "options": [
        "Store-and-Forward.",
        "Flooding.",
        "End-to-End Principle.",
        "Longest Prefix Matching."
      ],
      "ans": 2,
      "explain": "NAT bị tranh cãi vì vi phạm nguyên tắc thiết kế đầu-cuối (End-to-End Principle) khi thiết bị lớp 3 can thiệp sửa trường cổng lớp 4 và che giấu kết nối đầu-cuối. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[HK251] Một máy tính có cấu hình mạng như sau:\nIPv4: 192.19.210.79\nSubnet Mask: 255.255.255.0\nGateway: 192.19.0.1 Nếu máy không thể liên lạc với default gateway do hai địa chỉ không cùng subnet, thay đổi nào sau đây là phù hợp?",
      "options": [
        "Xóa default gateway.",
        "Đổi IP thành 165.254.210.79.",
        "Đổi subnet mask thành 192.19.0.0.",
        "Đổi IP thành 192.19.0.79."
      ],
      "ans": 3,
      "explain": "Với Subnet Mask 255.255.255.0 (/24), Default Gateway 192.19.0.1 thuộc mạng 192.19.0.0/24 ⇒ đổi IP máy sang 192.19.0.79 để cùng subnet với gateway. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[HK251] Trong Distance Vector Routing, hiện tượng “count to infinity” thường dẫn đến vấn đề nào?",
      "options": [
        "Làm tăng tốc độ hội tụ của mạng.",
        "Làm giảm kích thước bảng định tuyến.",
        "Khiến metric của route tăng dần và có thể tạo ra routing loop.",
        "Loại bỏ hoàn toàn các vòng lặp định tuyến."
      ],
      "ans": 2,
      "explain": "Hiện tượng Count-to-infinity trong Distance Vector khiến chi phí (metric) của tuyến bị đứt tăng dần mãi và có thể tạo ra vòng lặp định tuyến (routing loop). [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về chức năng tầng mạng và kiến trúc bên trong router:\n(a) Forwarding là chức năng cục bộ diễn ra trong từng router, còn routing là chức năng mang tính toàn mạng nhằm xác định tuyến đường từ nguồn tới đích.\n(b) Hàng đợi (queueing) chỉ có thể xuất hiện tại cổng ra của router, không bao giờ xuất hiện tại cổng vào.\n(c) Với switching fabric kiểu bus, nhiều gói tin có thể được chuyển đồng thời từ các cổng vào tới các cổng ra khác nhau.\n(d) Quy tắc kinh điển để định cỡ bộ đệm là RTT × C; tuy nhiên với N luồng TCP chạy song song, kích thước bộ đệm khuyến nghị chỉ còn khoảng RTT × C/ √ N . Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 1,
      "explain": "Đúng 2 phát biểu: (a) Forwarding cục bộ vs Routing toàn mạng và (d) định cỡ bộ đệm RTT×C / √N. Sai ở (b) vì queueing vẫn xảy ra ở cổng vào (HOL blocking); sai ở (c) vì Switching fabric kiểu Bus chỉ chuyển 1 gói tại 1 thời điểm. [Xem Cheatsheet Chương 4, trang 1–2]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về đánh địa chỉ IP, phân mảnh và IPv6:\n(a) Địa chỉ IP được gắn với từng interface (giao diện mạng) chứ không gắn với thiết bị, vì vậy một router thường có nhiều địa chỉ IP.\n(b) Khi một datagram bị phân mảnh, việc tái hợp (reassembly) được thực hiện tại router trung gian đầu tiên có MTU đủ lớn.\n(c) Trường fragment offset trong IPv4 header được tính theo đơn vị 8 byte.\n(d) Header IPv6 có kích thước cố định 40 byte, bỏ trường checksum và không cho phép router trung gian thực hiện phân mảnh. Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu: (a), (c), (d). Sai ở (b) vì việc tái hợp mảnh (reassembly) chỉ thực hiện tại máy đích cuối cùng, KHÔNG thực hiện tại router trung gian. [Xem Cheatsheet Chương 4, trang 3–6]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về DHCP và NAT:\n(a) Quá trình cấp phát địa chỉ của DHCP gồm 4 bước: DHCP Discover, DHCP Offer, DHCP Request và DHCP ACK.\n(b) DHCP chỉ cấp phát địa chỉ IP cho client; các thông tin như subnet mask, default gateway và địa chỉ DNS server bắt buộc phải cấu hình thủ công.\n(c) Nhờ sử dụng trường số hiệu cổng 16 bit, về lý thuyết một địa chỉ IP công cộng của NAT có thể phục vụ đồng thời tới khoảng 65.536 kết nối.\n(d) Vì NAT che giấu địa chỉ nội bộ nên host bên ngoài Internet vẫn có thể chủ động khởi tạo kết nối tới host bên trong mà không cần bất kỳ cấu hình bổ sung nào. Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 1,
      "explain": "Đúng 2 phát biểu: (a) DHCP 4 bước DORA và (c) 1 Public IP NAT phục vụ tối đa ~65.536 kết nối nhờ port 16-bit. Sai ở (b) vì DHCP cấp cả subnet mask, gateway, DNS; sai ở (d) vì host ngoài không tự mở kết nối vào sau NAT nếu không có cấu hình bổ sung. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về hai lớp giải thuật định tuyến Link State và Distance Vector:\n(a) Giải thuật Dijkstra yêu cầu mỗi nút phải biết đầy đủ topology và chi phí của tất cả liên kết trong mạng.\n(b) Trong Distance Vector, thông tin về việc giảm chi phí liên kết lan truyền nhanh, còn thông tin về việc tăng chi phí hoặc đứt liên kết lan truyền chậm (“good news travels fast, bad news travels slow”).\n(c) Kỹ thuật poisoned reverse giải quyết triệt để hiện tượng count-to-infinity trong mọi tình huống.\n(d) Với Link State, nếu chi phí liên kết được đặt phụ thuộc vào tải tức thời thì mạng có thể xảy ra hiện tượng dao động tuyến (route oscillation). Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu: (a), (b), (d). Sai ở (c) vì Poisoned Reverse chỉ ngăn vòng lặp 2 nút, KHÔNG giải quyết triệt để count-to-infinity trong vòng lặp ≥ 3 nút. [Xem Cheatsheet Chương 5, trang 2–3]"
    },
    {
      "q": "[HK251] Cho các phát biểu sau về BGP, SDN và ICMP:\n(a) BGP trao đổi thông tin định tuyến trên nền kết nối TCP (cổng 179), gồm các loại thông điệp OPEN, UPDATE, KEEPALIVE và NOTIFICATION.\n(b) Hot-potato routing chọn NEXT-HOP router có chi phí nội bộ nhỏ nhất nhằm đẩy gói ra khỏi AS càng sớm càng tốt, không quan tâm chi phí phần đường đi còn lại bên ngoài AS.\n(c) Trong OpenFlow, thông điệp packet-in là thông điệp do switch gửi lên controller khi gói tin đến không khớp với bất kỳ flow entry nào.\n(d) Lệnh traceroute hoạt động dựa trên thông điệp ICMP “TTL expired” (type 11, code 0) do các router trên đường đi gửi trả về. Có bao nhiêu phát biểu đúng?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 3,
      "explain": "Cả 4 phát biểu (a)–(d) đều đúng về BGP (TCP 179, 4 bản tin), Hot-potato routing, OpenFlow packet-in và Traceroute dùng ICMP TTL expired (Type 11, Code 0). [Xem Cheatsheet Chương 5, trang 4–5]"
    }
  ],
  "🔥 [Đề mới HK251–252] Link & Wireless": [
    {
      "q": "[HK252] Trong Mobile IP, cơ chế định tuyến trực tiếp cho phép gửi dữ liệu đến thiết bị di động mà không cần đi qua mạng nhà (home network). Cơ chế này chủ yếu giải quyết vấn đề nào?",
      "options": [
        "Routing Loop.",
        "Triangle Routing Problem.",
        "Count-to-Infinity Problem.",
        "Hidden Terminal Problem."
      ],
      "ans": 1,
      "explain": "Định tuyến trực tiếp (Direct Routing) trong Mobile IP giúp gửi gói thẳng tới mạng khách thay vì đi vòng qua Home Agent, giải quyết Triangle Routing Problem. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "[HK252] TDM và FDM đều chia dung lượng của một kênh truyền chung thành các phần nhỏ rồi cấp phát riêng cho từng nút. Hai kỹ thuật này thuộc nhóm giao thức truy nhập đường truyền nào?",
      "options": [
        "Nhóm phân chia kênh truyền (channel partitioning).",
        "Nhóm truy nhập ngẫu nhiên (random access).",
        "Nhóm luân phiên theo lượt (taking turns).",
        "Nhóm giao thức phát hiện và sửa lỗi bit."
      ],
      "ans": 0,
      "explain": "TDM và FDM chia tài nguyên kênh truyền thành các khe thời gian/dải tần cố định cấp riêng cho từng nút, thuộc nhóm phân chia kênh (Channel Partitioning). [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "[HK252] Một switch Ethernet nhận được frame và tra thấy địa chỉ MAC đích đã có sẵn một entry trong bảng chuyển mạch. Switch sẽ làm gì?",
      "options": [
        "Phát tán frame ra toàn bộ các cổng còn lại để bảo đảm frame tới đích.",
        "Chuyển frame ra đúng cổng được ghi trong entry tương ứng.",
        "Hủy frame vì địa chỉ đích đã được học trước đó.",
        "Gửi frame lên router mặc định để định tuyến tiếp."
      ],
      "ans": 1,
      "explain": "Khi địa chỉ MAC đích đã có trong bảng MAC của Switch, Switch đẩy khung ra đúng cổng ghi trong entry tương ứng (Forwarding). [Xem Cheatsheet Chương 6, trang 4–5]"
    },
    {
      "q": "[HK252] Công nghệ mạng LAN hữu tuyến nào hiện được dùng phổ biến nhất để nối các máy tính trong cùng một tòa nhà bằng cáp đồng xoắn đôi?",
      "options": [
        "Token Ring",
        "Ethernet",
        "Bluetooth",
        "ATM"
      ],
      "ans": 1,
      "explain": "Ethernet (IEEE 802.3) là công nghệ mạng LAN hữu tuyến phổ biến nhất hiện nay. [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[HK252] Các host chạy ứng dụng nằm ở biên của mạng. Trong môi trường không dây, thành phần nào đóng vai trò nối những host này vào phần còn lại của Internet?",
      "options": [
        "Mạng truy nhập không dây, trong đó host liên lạc với một trạm cơ sở (base station) qua liên kết vô tuyến.",
        "Mạng lõi gồm các router xương sống của các ISP cấp 1.",
        "Điểm trao đổi Internet (IXP) giữa các nhà cung cấp dịch vụ.",
        "Hệ thống máy chủ DNS phân cấp đặt tại nhà cung cấp dịch vụ."
      ],
      "ans": 0,
      "explain": "Trong môi trường không dây, mạng truy nhập không dây nối các host qua sóng vô tuyến tới trạm cơ sở (Base Station / AP) để ra Internet. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[HK252] Phát biểu nào mô tả đúng kỹ thuật ghép kênh phân chia theo tần số (FDM)?",
      "options": [
        "Băng thông của kênh được chia thành nhiều dải tần con, mỗi nút được cấp riêng một dải tần và truyền liên tục trên dải tần đó.",
        "Thời gian được chia thành các khung, mỗi nút chỉ được truyền trong khe thời gian dành riêng của mình.",
        "Mỗi nút được gán một mã riêng và tất cả cùng truyền trên toàn bộ băng tần tại mọi thời điểm.",
        "Các nút lần lượt truyền theo thứ tự do một thẻ bài luân chuyển quy định."
      ],
      "ans": 0,
      "explain": "FDM (Frequency Division Multiplexing) chia băng thông kênh thành nhiều dải tần con riêng biệt để mỗi nút truyền liên tục trên dải tần được cấp. [Xem Cheatsheet Chương 1, trang 2 & Chương 6, trang 2]"
    },
    {
      "q": "[HK252] Trong các mạng không dây, CDMA (Code Division Multiple Access) cho phép nhiều nút cùng truyền dữ liệu như thế nào?",
      "options": [
        "Mỗi nút được cấp một mã riêng, tất cả cùng phát trên toàn bộ băng tần và bên nhận dùng mã để tách lấy tín hiệu của từng nút.",
        "Mỗi nút được cấp một dải tần riêng biệt không chồng lấn với nút khác.",
        "Mỗi nút chỉ được phát trong khe thời gian đã được cấp phát cố định cho nó.",
        "Nút nào giữ thẻ bài thì nút đó được quyền phát dữ liệu."
      ],
      "ans": 0,
      "explain": "Trong CDMA, mỗi nút được cấp một mã trực giao riêng, tất cả cùng phát đồng thời trên toàn bộ băng tần và bên nhận dùng mã để tách tín hiệu. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "[HK252] Mỗi frame Ethernet đều bắt đầu bằng trường Preamble. Trường này phục vụ mục đích chính nào?",
      "options": [
        "Giúp bên nhận đồng bộ đồng hồ với bên gửi và nhận biết thời điểm frame bắt đầu.",
        "Cho biết giao thức tầng trên đang được mang trong phần dữ liệu của frame.",
        "Phát hiện các bit bị lỗi phát sinh trong quá trình truyền.",
        "Xác định địa chỉ MAC của thiết bị sẽ nhận frame."
      ],
      "ans": 0,
      "explain": "Trường Preamble ở đầu khung Ethernet giúp đồng bộ hóa xung nhịp đồng hồ giữa bên gửi và bên nhận và báo hiệu khung bắt đầu. [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[HK252] Trong mạng có nhiều switch nối vòng, Spanning Tree Protocol được dùng để ngăn hiện tượng bão broadcast. Nhược điểm chính của cách tổ chức này là gì?",
      "options": [
        "Một số liên kết dự phòng bị khóa lại nên băng thông của chúng không được khai thác, đồng thời mạng cần thời gian hội tụ mỗi khi cấu trúc thay đổi.",
        "Các switch buộc phải chuyển sang chuyển tiếp khung tin dựa trên địa chỉ IP thay vì địa chỉ MAC.",
        "Bảng MAC của mọi switch phải do người quản trị nhập thủ công.",
        "Mạng không còn khả năng gửi khung tin quảng bá tới toàn bộ các máy trong LAN."
      ],
      "ans": 0,
      "explain": "Nhược điểm chính của STP là khóa (block) các liên kết dự phòng khiến băng thông của chúng không được khai thác, và tốn thời gian hội tụ khi topology thay đổi. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "[HK252] Một số môi trường vật lý dẫn sóng tín hiệu đi theo một đường truyền xác định do con người tạo ra. Môi trường nào dưới đây thuộc loại có định hướng (guided medium)?",
      "options": [
        "Sóng vô tuyến mặt đất",
        "Cáp quang",
        "Sóng vệ tinh",
        "Sóng hồng ngoại trong không gian tự do"
      ],
      "ans": 1,
      "explain": "Cáp quang (Optical Fiber) là môi trường truyền dẫn có định hướng (Guided Medium), dẫn tín hiệu dọc theo sợi dẫn vật lý xác định. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "[HK252] Một node Ethernet 10 Mbps chạy CSMA/CD vừa gặp va chạm lần thứ năm và bốc được giá trị k = 6. Node này phải chờ bao lâu trước khi thử truyền lại?",
      "options": [
        "307.2 µs.",
        "204.8 µs.",
        "51.2 µs.",
        "614.4 µs."
      ],
      "ans": 0,
      "explain": "Trên Ethernet 10 Mbps, 1 slot time = 512 / 10^7 = 51,2 µs ⇒ với K = 6, thời gian chờ = 6 × 51,2 = 307,2 µs. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[HK252] Trong giao thức Slotted ALOHA, mọi node chỉ được phép bắt đầu truyền tại đúng thời điểm mở đầu một khe thời gian. Hiệu suất cực đại về lý thuyết mà giao thức này đạt được là bao nhiêu?",
      "options": [
        "18%.",
        "37%.",
        "50%.",
        "100%."
      ],
      "ans": 1,
      "explain": "Hiệu suất cực đại lý thuyết của Slotted ALOHA đạt 1/e ≈ 37% (gấp đôi Pure ALOHA ≈ 18%). [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "[HK252] Một switch Ethernet nhận được frame nhưng địa chỉ MAC đích của frame chưa hề xuất hiện trong bảng chuyển mạch. Switch sẽ hành xử ra sao?",
      "options": [
        "Loại bỏ frame và không làm gì thêm.",
        "Phát tán (flood) frame ra mọi cổng, trừ cổng vừa nhận frame đó.",
        "Gửi một thông điệp ICMP báo lỗi về cho thiết bị nguồn.",
        "Chuyển frame lên default gateway để xử lý tiếp."
      ],
      "ans": 1,
      "explain": "Khi MAC đích chưa có trong bảng MAC, Switch phát tán (flood) khung tin ra tất cả các cổng ngoại trừ cổng khung vừa đi vào. [Xem Cheatsheet Chương 6, trang 4–5]"
    },
    {
      "q": "[HK252] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) Trong CSMA/CD, thời gian tối đa để phát hiện collision phụ thuộc vào độ trễ lan truyền (propagation delay) hai chiều giữa hai node xa nhau nhất.\n(b) Với Slotted ALOHA, nếu có N node cùng gửi với xác suất p tối ưu là 1/N thì hiệu suất hệ thống khi N tiến tới vô cùng sẽ tiến tới 1/e.\n(c) Trong CSMA/CD, Binary Exponential Backoff nghĩa là sau lần collision thứ n, node chọn ngẫu nhiên K trong khoảng {0, 1, . . . , 2^n − 1}.\n(d) FDMA có nhược điểm là lãng phí băng thông khi một node không có dữ liệu để gửi nhưng dải tần của nó vẫn bị “khóa”.\n(e) Token passing (Taking Turns) có nhược điểm là nếu một node giữ token bị lỗi (crash) thì toàn bộ hệ thống có thể bị treo.\n(f) Pure ALOHA có hiệu suất cực đại lý thuyết cao hơn Slotted ALOHA vì không cần đồng bộ thời gian giữa các node.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 2,
      "explain": "Đúng 5 phát biểu: (a), (b), (c), (d), (e). Sai ở (f) vì Pure ALOHA có hiệu suất cực đại ~18%, THẤP hơn Slotted ALOHA (~37%). [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "[HK251] Trong thiết bị mạng Cisco, quá trình xử lý và chuyển tiếp packet tại router có điểm khác biệt nào so với host?",
      "options": [
        "Router forwarding bằng software, còn host forwarding bằng hardware.",
        "Cả router và host đều forwarding bằng software.",
        "Router Cisco thường forwarding bằng hardware, còn host forwarding bằng software.",
        "Cả router và host đều forwarding bằng hardware."
      ],
      "ans": 2,
      "explain": "Router chuyên dụng (Cisco) thường chuyển tiếp bằng phần cứng (ASIC/TCAM) cho tốc độ cao, còn host xử lý chuyển tiếp bằng phần mềm. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[HK251] Trong mạng Wi-Fi 802.11, cơ chế RTS/CTS được sử dụng chủ yếu để giải quyết vấn đề nào?",
      "options": [
        "Tăng gấp đôi tốc độ truyền dữ liệu.",
        "Đồng bộ thời gian giữa các thiết bị.",
        "Hạn chế va chạm do hiện tượng hidden terminal.",
        "Thay thế hoàn toàn cơ chế CSMA/CA."
      ],
      "ans": 2,
      "explain": "Cơ chế đặt chỗ RTS/CTS trong Wi-Fi 802.11 dùng để hạn chế va chạm gây ra bởi vấn đề trạm ẩn (Hidden Terminal). [Xem Cheatsheet Chương 7, trang 2–3]"
    },
    {
      "q": "[HK251] Trong chế độ Infrastructure của mạng Wi-Fi, các thiết bị không dây trao đổi dữ liệu thông qua thành phần nào?",
      "options": [
        "Một thiết bị đầu cuối khác.",
        "Access Point.",
        "Hub.",
        "Modem."
      ],
      "ans": 1,
      "explain": "Trong chế độ hạ tầng (Infrastructure mode) của Wi-Fi, các thiết bị không dây giao tiếp thông qua điểm truy cập trung tâm Access Point (AP). [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[HK251] Vì sao Wi-Fi 802.11 sử dụng Collision Avoidance thay vì Collision Detection như Ethernet truyền thống?",
      "options": [
        "Wi-Fi không thể xảy ra hiện tượng collision.",
        "Collision chỉ xuất hiện trong mạng có dây.",
        "Thiết bị Wi-Fi khó phát hiện collision trong khi đang truyền do fading, nhiễu và hidden terminal.",
        "Wi-Fi không sử dụng cơ chế truy cập môi trường truyền."
      ],
      "ans": 2,
      "explain": "Trong Wi-Fi 802.11, tín hiệu phát mạnh hơn rất nhiều tín hiệu thu bị suy hao (fading), cộng thêm nhiễu và hidden terminal nên không thể vừa phát vừa nghe để phát hiện va chạm (CD). [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[HK251] Khi một host muốn gửi datagram đến một host nằm ngoài subnet của mình, frame Ethernet đầu tiên sẽ sử dụng địa chỉ MAC đích nào?",
      "options": [
        "MAC address của host đích.",
        "Địa chỉ MAC broadcast.",
        "MAC address của default gateway.",
        "MAC address của switch."
      ],
      "ans": 2,
      "explain": "Khi gửi gói tới host nằm khác subnet, frame Ethernet đầu tiên luôn đặt MAC đích là địa chỉ MAC của Default Gateway (Router). [Xem Cheatsheet Chương 6, trang 3–4]"
    },
    {
      "q": "[HK251] Trong các loại mạng sau, loại mạng nào có thể triển khai trên cả môi trường truyền bằng cáp đồng và cáp quang?",
      "options": [
        "Wi-Fi WLAN.",
        "Bluetooth PAN.",
        "Ethernet LAN.",
        "Satellite Network."
      ],
      "ans": 2,
      "explain": "Ethernet LAN (IEEE 802.3) có các chuẩn vật lý triển khai linh hoạt trên cả cáp đồng xoắn đôi lẫn cáp quang. [Xem Cheatsheet Chương 6, trang 4–5]"
    },
    {
      "q": "[HK251] Đâu là nguyên nhân chính khiến Wi-Fi 802.11 không thể sử dụng Collision Detection (CD) giống Ethernet?",
      "options": [
        "Wi-Fi không xảy ra va chạm trong quá trình truyền.",
        "Collision chỉ xảy ra khi sử dụng cáp mạng.",
        "Fading và hidden terminal khiến thiết bị khó phát hiện collision khi đang truyền.",
        "Wi-Fi sử dụng token passing để truy cập kênh."
      ],
      "ans": 2,
      "explain": "Do suy hao tín hiệu (fading) và vấn đề trạm ẩn (hidden terminal), nút Wi-Fi khó phát hiện collision trong khi đang truyền nên phải dùng CSMA/CA. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) Cơ chế phát hiện lỗi ở Link Layer hoạt động theo từng frame và trên mỗi chặng truyền, khác với cơ chế end-to-end ở Transport Layer.\n(b) TDMA và FDMA đều chia sẻ kênh truyền bằng cách phân chia tài nguyên theo thời gian hoặc tần số cho mỗi node.\n(c) Hiệu suất cực đại về lý thuyết của Slotted ALOHA là 1/e ≈ 37%.\n(d) CSMA giúp giảm nhưng không loại bỏ hoàn toàn collision.\n(e) Trong CSMA/CD, node chờ một khoảng thời gian ngẫu nhiên theo Binary Exponential Backoff trước khi truyền lại.\n(f) Các giao thức “Taking Turns” như Polling và Token Passing giúp tránh collision và hạn chế thời gian kênh bị để trống.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 3,
      "explain": "Cả 6 phát biểu (a)–(f) đều đúng về phát hiện lỗi theo chặng ở Link Layer, TDMA/FDMA, Slotted ALOHA (37%), CSMA, Binary Exponential Backoff và nhóm Taking Turns. [Xem Cheatsheet Chương 6, trang 1–2]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng? Giả sử mạng LAN có 3 máy A, B, C cùng subnet, kết nối qua 1 switch. Bảng ARP của máy A ban đầu rỗng. Máy A muốn gửi 1 gói tin IP đến máy C.\n(a) Vì bảng ARP của A rỗng nên A phải gửi một ARP Request dạng broadcast (địa chỉ MAC đích FF:FF:FF:FF:FF:FF) để hỏi “địa chỉ MAC của C là gì?”\n(b) Chỉ có máy C mới trả lời ARP Reply cho A, còn máy B sẽ bỏ qua gói ARP Request đó dù vẫn nhận được nó.\n(c) ARP Reply từ C gửi về A là gói unicast (chỉ gửi trực tiếp đến MAC của A) chứ không broadcast.\n(d) Sau khi nhận ARP Reply, A lưu cặp (IP của C, MAC của C) vào bảng ARP của A, đồng thời B và C cũng tự động cập nhật bảng ARP của họ về A dù không hỏi.\n(e) Khi A gửi gói tin IP đến C, A sẽ đóng gói (encapsulate) gói tin với địa chỉ IP đích là IP của C và địa chỉ MAC đích là MAC của C.\n(f) Nếu sau đó A muốn gửi tiếp gói tin khác đến C ngay lập tức, A phải gửi lại ARP Request vì ARP không lưu cache.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 2,
      "explain": "Đúng 5 phát biểu (a), (b), (c), (d), (e) theo đáp án đề gốc (gói ARP Request broadcast có chứa IP/MAC của A nên các máy nhận có thể cập nhật; riêng (f) sai vì ARP có lưu cache theo TTL nên không cần hỏi lại ngay). [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) Trong topology dạng bus, tất cả các node chia sẻ chung một collision domain, còn trong topology switched thì mỗi “spoke” là một collision domain riêng biệt.\n(b) Preamble trong Ethernet frame có 7 byte đầu là 10101010 và byte cuối là 10101011, mục đích chính là để đồng bộ clock giữa sender và receiver chứ không mang thông tin dữ liệu.\n(c) Nếu địa chỉ MAC đích trong frame không khớp với địa chỉ MAC của adapter và cũng không phải broadcast address, thì adapter vẫn chuyển frame lên network layer để kiểm tra thêm.\n(d) Trường “type” trong Ethernet frame dùng để xác định giao thức tầng trên (như IP, IPX...), phục vụ cho việc demultiplexing tại bên nhận.\n(e) Ethernet là connectionless và unreliable, nghĩa là nếu CRC phát hiện lỗi thì receiver sẽ gửi NAK để yêu cầu sender truyền lại frame đó.\n(f) Ethernet’s MAC protocol là CSMA/CD dạng unslotted với binary backoff, nghĩa là các node không cần đồng bộ theo time slot cố định như Slotted ALOHA.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 1,
      "explain": "Đúng 4 phát biểu là (a), (b), (d), (f). Có 2 phát biểu SAI: (c) NIC bỏ frame nếu MAC đích không khớp/không broadcast (KHÔNG đẩy lên Network layer) và (e) Ethernet KHÔNG gửi NAK khi phát hiện lỗi CRC. [Lưu ý: File PDF gốc ghi nhầm C (5).] [Xem Cheatsheet Chương 6, trang 2 & 4]"
    },
    {
      "q": "[HK251] Có bao nhiêu phát biểu dưới đây là đúng?\n(a) Trong 802.11, sender chỉ được phép truyền frame khi cảm nhận kênh rảnh trong khoảng thời gian DIFS, và receiver phải chờ SIFS (ngắn hơn DIFS) trước khi gửi ACK để đảm bảo ACK được ưu tiên hơn các frame data khác đang chờ.\n(b) 802.11 không có cơ chế collision detection (CD) như Ethernet vì tín hiệu phát đi rất mạnh trong khi tín hiệu nhận được rất yếu do fading, nên node không thể vừa gửi vừa nghe để phát hiện collision.\n(c) Cơ chế RTS-CTS giúp loại bỏ hoàn toàn mọi collision trong mạng, kể cả collision giữa các gói RTS của nhiều node gửi cùng lúc.\n(d) Trong 802.11 frame, Address 3 dùng để lưu địa chỉ MAC của router interface mà AP kết nối tới, phục vụ cho việc chuyển đổi giữa frame 802.11 và frame 802.3 Ethernet.\n(e) Khi host H1 di chuyển từ BSS này sang BSS khác nhưng vẫn ở cùng subnet, switch sẽ tự động cập nhật lại vị trí (interface) của H1 nhờ cơ chế self-learning khi nhận được frame mới từ H1, mà không cần H1 đổi địa chỉ IP.\n(f) Trong Bluetooth, thiết bị master sẽ cạnh tranh (contend) với các thiết bị client để giành quyền truyền dữ liệu giống như CSMA, thay vì chủ động polling các client.",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "ans": 1,
      "explain": "Đúng 4 phát biểu là (a), (b), (d), (e). Có 2 phát biểu SAI: (c) RTS-CTS không loại bỏ hoàn toàn collision (các gói RTS vẫn có thể va chạm nhau) và (f) Bluetooth dùng Master Polling/TDM chứ không cạnh tranh kiểu CSMA. [Lưu ý: File PDF gốc ghi nhầm C (5).] [Xem Cheatsheet Chương 7, trang 1–3]"
    }
  ],
  "Chương 1: Tổng quan về mạng máy tính": [
    {
      "q": "Chọn phát biểu đúng về quan hệ giữa Internet và World Wide Web:",
      "options": [
        "World Wide Web là hạ tầng, Internet là ứng dụng trên hạ tầng đó",
        "Internet là hạ tầng, World Wide Web là ứng dụng trên hạ tầng Internet",
        "Internet và World Wide Web là 2 hạ tầng mạng độc lập",
        "Internet và World Wide Web là một"
      ],
      "ans": 1,
      "explain": "Internet là hạ tầng mạng vật lý và giao thức kết nối toàn cầu, còn World Wide Web (WWW) chỉ là một trong nhiều dịch vụ/ứng dụng chạy trên nền tảng Internet (bên cạnh Email, FTP, VoIP...). [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Một dạng kết nối cho phép gửi và nhận thông tin, nhưng KHÔNG thể thực hiện đồng thời cùng lúc cả 2 chiều được gọi là gì?",
      "options": [
        "Half-duplex",
        "Full-duplex",
        "Simplex",
        "Multiplex"
      ],
      "ans": 0,
      "explain": "Half-duplex (bán song công) cho phép truyền dữ liệu theo cả hai hướng nhưng tại một thời điểm chỉ một bên được phát và bên kia thu (giống bộ đàm). [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Phương thức truyền dẫn mà trong đó cả hai bên đều có thể đồng thời gửi và nhận dữ liệu cùng lúc gọi là gì?",
      "options": [
        "Simplex",
        "Half-duplex",
        "Full-duplex",
        "Unicast"
      ],
      "ans": 2,
      "explain": "Full-duplex (song công toàn phần) cho phép hai thiết bị truyền và nhận dữ liệu độc lập, đồng thời theo cả hai chiều cùng một lúc (như cuộc gọi điện thoại hoặc cáp mạng Ethernet hiện đại). [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Mạng kết nối nhiều mạng LAN trong phạm vi một thành phố (khoảng vài chục km) được gọi là gì?",
      "options": [
        "SAN",
        "WAN",
        "MAN (Metropolitan Area Network)",
        "PAN"
      ],
      "ans": 2,
      "explain": "Phân loại mạng theo quy mô địa lý: PAN (cá nhân, vài mét) < LAN (cục bộ, tòa nhà/khuôn viên) < MAN (đô thị, phạm vi thành phố) < WAN (diện rộng, quốc gia/toàn cầu). [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Kiến trúc mạng máy tính được hiểu là gì?",
      "options": [
        "Cấu trúc kết nối cụ thể giữa các máy và các phần tử chức năng cùng mối quan hệ giữa chúng",
        "Một loại địa chỉ dùng để định danh máy tính",
        "Giao thức truyền dữ liệu ở tầng vật lý",
        "Phần mềm quản lý người dùng trên một máy chủ"
      ],
      "ans": 0,
      "explain": "Kiến trúc mạng mô tả cấu trúc kết nối vật lý và logic giữa các máy, các phần tử chức năng tạo nên mạng cùng mối quan hệ và vai trò của từng thành phần. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Mạng cục bộ (LAN) có đặc điểm nào sau đây?",
      "options": [
        "Phạm vi lớn, tốc độ truyền chậm",
        "Tập hợp thiết bị hoạt động độc lập trong phạm vi phòng, tầng hoặc tòa nhà với tốc độ truyền cao",
        "Chỉ hoạt động qua vệ tinh",
        "Luôn cần một máy chủ trung tâm"
      ],
      "ans": 1,
      "explain": "LAN thường bao phủ phạm vi nhỏ như phòng, tầng hoặc tòa nhà; mạng LAN có kích thước nhỏ hơn WAN nhưng thường có tốc độ truyền dữ liệu cao. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Đặc điểm của mạng topo hình sao (Star) là gì?",
      "options": [
        "Mọi thiết bị nối chung một đường truyền duy nhất",
        "Các thiết bị nối với nhau thành vòng khép kín",
        "Mỗi thiết bị kết nối trực tiếp với thiết bị trung tâm",
        "Các thiết bị không dùng thiết bị chuyển mạch"
      ],
      "ans": 2,
      "explain": "Trong topo hình sao, mọi nút kết nối tới một nút trung tâm (hub hoặc switch); nếu một liên kết bị hỏng, phần còn lại của mạng thường vẫn hoạt động. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Đặc điểm của mạng topo Bus là gì?",
      "options": [
        "Tất cả thiết bị cùng chia sẻ một đường truyền chung",
        "Mỗi thiết bị nối trực tiếp với mọi thiết bị khác",
        "Các thiết bị nối thành vòng khép kín",
        "Mỗi thiết bị nối với một thiết bị trung tâm"
      ],
      "ans": 0,
      "explain": "Trong topo Bus, các thiết bị nối chung trên một đường truyền chính; một lỗi ở dây bus có thể ảnh hưởng tới toàn bộ hoặc một phần lớn mạng. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "[Đề 2231] Để định nghĩa một giao thức truyền tin (protocol) dạng điểm tới điểm, những thông tin tối thiểu nào sau đây phải được xác định rõ?",
      "options": [
        "Định dạng gói tin (Format)",
        "Thứ tự trao đổi các gói tin (Order)",
        "Những hành động cần thực hiện khi gửi/nhận các gói tin (Actions)",
        "Tất cả những điểm A, B, C trên"
      ],
      "ans": 3,
      "explain": "Một giao thức mạng luôn quy định đầy đủ 3 thành phần: định dạng thông điệp (format), thứ tự trao đổi (order) và hành động thực hiện khi gửi, nhận hoặc hết giờ (actions). [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "[Đề 0132 DE] Những thiết bị nào trong các thiết bị sau thuộc vùng biên mạng (Network Edge)?",
      "options": [
        "Máy tính (Computer), Điện thoại thông minh (Smartphone), Laptop",
        "Máy tính, Bộ chuyển mạch (Switch), Bộ định tuyến (Router)",
        "Điện thoại thông minh, Access Point, Bộ định tuyến",
        "Bộ chuyển mạch, Dây dẫn, Bộ định tuyến"
      ],
      "ans": 0,
      "explain": "Biên mạng (Network Edge) bao gồm các hệ thống đầu cuối (end systems / hosts) chạy ứng dụng như máy tính, laptop, smartphone, server; còn router và switch thuộc mạng truy nhập/lõi mạng. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "[Đề 1921] Tập hợp nhiều máy tính kết nối với nhau nhưng hiển thị với người dùng như một hệ thống nhất quán duy nhất được gọi là gì?",
      "options": [
        "Mạng máy tính (Computer network)",
        "Hệ thống phân tán (Distributed system)",
        "Hệ thống kết nối mạng (Networking system)",
        "Hệ thống thư điện tử (Mail system)"
      ],
      "ans": 1,
      "explain": "Hệ thống phân tán (Distributed system) là tập hợp nhiều máy tính kết nối nhau nhưng che giấu tính phân tán để hiển thị với người dùng như một hệ thống thống nhất duy nhất. [Xem Cheatsheet Chương 1, trang 1]"
    },
    {
      "q": "Phát biểu nào mô tả đúng nhất sự khác biệt giữa biên mạng (network edge) và lõi mạng (network core)?",
      "options": [
        "Biên mạng dùng không dây, lõi mạng dùng có dây",
        "Biên mạng là máy chủ trung tâm, lõi mạng là thiết bị cục bộ",
        "Biên mạng gồm các thiết bị nối người dùng cuối (hosts), lõi mạng là hạ tầng các bộ định tuyến tốc độ cao kết nối các mạng",
        "Biên mạng lo bảo mật, lõi mạng lo hiệu năng"
      ],
      "ans": 2,
      "explain": "Biên mạng (network edge) là nơi chứa các hệ thống đầu cuối (máy tính, điện thoại, server chạy ứng dụng), còn lõi mạng (network core) là mạng lưới các bộ định tuyến (router) và liên kết tốc độ cao giúp chuyển tiếp dữ liệu giữa các mạng. [Xem Cheatsheet Chương 1, trang 1–2]"
    },
    {
      "q": "[Đề HK252] Một số công ty lớn (như Google, Meta) tự xây dựng hạ tầng mạng riêng nối các trung tâm dữ liệu của mình và kết nối thẳng vào các ISP truy nhập để đưa nội dung tới người dùng cuối. Thành phần này trong cấu trúc Internet gọi là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "ISP truy nhập nội vùng (Local ISP)",
        "Mạng của nhà cung cấp nội dung (Content Provider Network)"
      ],
      "ans": 3,
      "explain": "Các tập đoàn công nghệ lớn tự xây mạng riêng kết nối các Data Center và nối thẳng vào ISP truy nhập gọi là Content Provider Network (Mạng nhà cung cấp nội dung). [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[Đề HK252] Các ISP khu vực đều phải mua dịch vụ chuyển tiếp từ nhóm nhà cung cấp nằm ở đỉnh phân cấp Internet, có phạm vi phủ toàn cầu và không phải trả tiền chuyển tiếp cho ai. Nhóm này tên là gì?",
      "options": [
        "ISP cấp 1 (Tier-1 ISP)",
        "Điểm trao đổi Internet (IXP)",
        "Mạng truy nhập (Access Network)",
        "Nhà cung cấp nội dung (Content Provider)"
      ],
      "ans": 0,
      "explain": "Tier-1 ISP nằm ở đỉnh hệ thống phân cấp Internet, có hạ tầng phủ toàn cầu và kết nối ngang hàng (peering) với nhau mà không phải trả tiền chuyển tiếp cho cấp cao hơn. [Xem Cheatsheet Chương 1, trang 2]"
    },
    {
      "q": "[Đề HK252] Một gói tin dài L bit đi từ nguồn tới đích qua một switch hoạt động theo cơ chế store- and-forward; hai liên kết có tốc độ lần lượt là R1 và R2. Bỏ qua độ trễ xếp hàng, lan truyền và xử lý, tổng độ trễ truyền là bao nhiêu?",
      "options": [
        "L/(R1 + R2).",
        "L/R1 + L/R2.",
        "(R1 + R2)/L.",
        "2L/(R1 + R2)."
      ],
      "ans": 1,
      "explain": "Theo cơ chế store-and-forward qua 1 switch, tổng độ trễ truyền = L/R1 + L/R2. [Xem Cheatsheet Chương 1, trang 2–4]"
    },
    {
      "q": "Giả sử có một đường truyền Internet 1 Mbps dùng chung cho 35 người. Mỗi người hoạt động 10% thời gian với mức 100 Kbps. Xác suất kênh truyền không đáp ứng được nhu cầu là bao nhiêu?",
      "options": [
        "~ 0,0003",
        "~ 0,0004",
        "~ 0,0005",
        "~ 0,0006"
      ],
      "ans": 1,
      "explain": "Kênh 1 Mbps (1000 Kbps) phục vụ tối đa 10 người cùng lúc (10 × 100 Kbps). Kênh quá tải khi có từ 11 người hoạt động đồng thời trở lên. Dùng phân phối nhị thức với N = 35, p = 0.1: P(X ≥ 11) = 1 - ∑(k=0 đến 10) C(35, k) × (0.1)^k × (0.9)^(35-k) ≈ 0.0004. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Điểm nào sau đây là thế mạnh của chuyển mạch gói (packet switching) so với chuyển mạch kênh (circuit switching)?",
      "options": [
        "Hiệu suất sử dụng tài nguyên mạng cao nhờ chia sẻ băng thông",
        "Đảm bảo băng thông cố định cho mỗi kết nối",
        "Độ trễ truyền tin luôn cố định",
        "Không bao giờ xảy ra tắc nghẽn"
      ],
      "ans": 0,
      "explain": "Chuyển mạch gói cấp phát băng thông theo nhu cầu (on-demand) và cho phép nhiều người dùng chia sẻ động đường truyền thay vì giữ chết tài nguyên như chuyển mạch kênh, giúp phục vụ nhiều người dùng hơn trên cùng hạ tầng. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Mạng chuyển mạch kênh (Circuit Switching) có ưu điểm gì so với mạng chuyển mạch gói?",
      "options": [
        "Không có ưu điểm gì nổi trội",
        "Có khả năng đảm bảo lượng băng thông nhất định và ổn định cho mỗi kết nối",
        "Cho phép số lượng người dùng đồng thời lớn hơn nhiều",
        "Chi phí thiết lập thấp hơn"
      ],
      "ans": 1,
      "explain": "Chuyển mạch kênh thiết lập một kênh vật lý hoặc khe TDM/FDM dành riêng trước khi truyền, nên đảm bảo băng thông cố định và độ trễ ổn định, không bị tranh chấp bởi lưu lượng khác. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Mất bao lâu để chuyển 1.280.000 bits từ A sang B nếu đường truyền dùng TDM với 24 khe thời gian (time slots) và tốc độ đường truyền tổng là 7,680 Mbps?",
      "options": [
        "0.17 giây",
        "4 giây",
        "10 giây",
        "17 giây"
      ],
      "ans": 1,
      "explain": "Tốc độ truyền dành cho mỗi khe thời gian (1 kết nối) là R_slot = 7.680.000 bps / 24 = 320.000 bps. Thời gian để truyền hết dữ liệu = 1.280.000 / 320.000 = 4 giây. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Nếu một liên kết truyền 4000 khung (frames) mỗi giây và mỗi khe thời gian (slot) chứa 8 bit, thì tốc độ truyền (transmission rate) của mạch TDM này là bao nhiêu?",
      "options": [
        "32 kbps",
        "500 bps",
        "500 kbps",
        "32 bps"
      ],
      "ans": 0,
      "explain": "Tốc độ kênh TDM bằng số khung/giây nhân số bit mỗi khe: 4000 × 8 = 32.000 bps = 32 kbps. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Các nhà cung cấp dịch vụ Internet (ISP) trao đổi lưu lượng Internet giữa các mạng của họ thông qua điểm nào?",
      "options": [
        "Điểm trung chuyển Internet (Internet Exchange Point - IXP)",
        "Điểm đầu cuối thuê bao (Subscriber end point)",
        "Điểm cuối ISP (ISP end point)",
        "Điểm cuối Internet (Internet end point)"
      ],
      "ans": 0,
      "explain": "Các nhà cung cấp dịch vụ Internet (ISP) kết nối và trao đổi lưu lượng mạng với nhau tại các điểm trung chuyển Internet gọi là IXP (Internet Exchange Point). [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "[Đề 2231] Cho một thiết bị chuyển mạch gói kết nối 30 thiết bị đầu cuối ra mạng bên ngoài. Tỷ lệ thời gian hoạt động của mỗi thiết bị là 20%. Xác suất để HƠN 4 thiết bị cùng hoạt động đồng thời là:",
      "options": [
        "0,001",
        "0,744",
        "0,133",
        "0,127"
      ],
      "ans": 1,
      "explain": "Hơn 4 thiết bị nghĩa là X > 4 (tức X ≥ 5). Dùng biến cố bù phân phối nhị thức với N = 30, p = 0,2: P(X > 4) = 1 - ∑(k=0..4) C(30, k) × 0,2^k × 0,8^(30-k) ≈ 0,7448 (gần nhất 0,744). [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "[Đề 1921] Chức năng chính của thiết bị DSLAM (Digital Subscriber Line Access Multiplexer) là gì?",
      "options": [
        "Chuyển đổi tín hiệu tương tự (analog) sang tín hiệu số (digital)",
        "Chuyển đổi tín hiệu số (digital) sang tín hiệu tương tự (analog)",
        "Khuếch đại tín hiệu số",
        "Suy giảm tín hiệu số"
      ],
      "ans": 0,
      "explain": "DSLAM (Digital Subscriber Line Access Multiplexer) đặt tại tổng đài nhà mạng, chuyển đổi tín hiệu tương tự (analog) từ đường dây điện thoại DSL thuê bao sang tín hiệu số (digital) để đưa vào mạng ISP. [Xem Cheatsheet Chương 1, trang 2–3]"
    },
    {
      "q": "Thành phần nào tạo nên điểm khác biệt cơ bản trong công thức tính thời gian truyền tải (transmission delay) và thời gian lan truyền (propagation delay)?",
      "options": [
        "Độ dài gói tin (L)",
        "Xử lý hàng đợi",
        "Xử lý tính toán",
        "Kiểm tra và sửa lỗi"
      ],
      "ans": 0,
      "explain": "Thời gian truyền tải d_trans = L / R (phụ thuộc vào độ dài gói tin L và băng thông R), trong khi thời gian lan truyền d_prop = d / s (chỉ phụ thuộc khoảng cách d và tốc độ sóng tín hiệu s, không phụ thuộc kích thước gói tin). [Xem Cheatsheet Chương 1, trang 3]"
    },
    {
      "q": "Có 4 người dùng chung kênh truyền R Mbps, mỗi người dùng tốc độ R/4 Mbps và hoạt động 30% thời gian. Xác suất tại một thời điểm cả 4 người cùng đồng thời sử dụng kênh là bao nhiêu?",
      "options": [
        "0.0256",
        "0.0081",
        "0.3",
        "0.09"
      ],
      "ans": 1,
      "explain": "Vì hoạt động của mỗi người là độc lập với xác suất p = 0.3, xác suất cả 4 người cùng truyền dữ liệu tại một thời điểm là p^4 = (0.3)^4 = 0.0081. [Xem Cheatsheet Chương 1, trang 3]"
    },
    {
      "q": "Trong một mạng, nếu P là gói tin duy nhất đang được truyền và trước đó không có gói nào được gửi, thành phần độ trễ nào sau đây có thể bằng 0?",
      "options": [
        "Độ trễ lan truyền (Propagation delay)",
        "Độ trễ hàng đợi (Queuing delay)",
        "Độ trễ truyền tải (Transmission delay)",
        "Độ trễ xử lý (Processing delay)"
      ],
      "ans": 1,
      "explain": "Khi P là gói duy nhất trên đường truyền và không có gói nào gửi trước đó, hàng đợi rỗng nên độ trễ hàng đợi (Queuing delay) có thể bằng 0. [Xem Cheatsheet Chương 1, trang 3]"
    },
    {
      "q": "[Đề HK252] Cần gửi tệp dài F bit từ A tới B qua liên kết tốc độ R bps. Dữ liệu được cắt thành các segment dài S bit, mỗi segment gắn thêm 80 bit header. Tổng độ trễ truyền được tính bằng biểu thức nào?",
      "options": [
        "F / R",
        "F(S + 80) / (RS)",
        "(F + 80) / R",
        "(S + 80) / R"
      ],
      "ans": 1,
      "explain": "Số segment tạo ra là F/S, mỗi segment có kích thước (S + 80) bit ⇒ tổng số bit phải truyền là (F/S)×(S + 80), chia cho tốc độ R được F(S + 80)/(RS). [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[Đề HK252] Gọi cường độ lưu lượng của một liên kết là La/R. Khi giá trị này tiến dần tới 1, điều gì xảy ra?",
      "options": [
        "Độ trễ hàng đợi tăng rất nhanh và tiến tới vô cùng vì liên kết gần bão hòa",
        "Độ trễ hàng đợi giảm dần về 0 vì gói tin được phục vụ liên tục",
        "Độ trễ lan truyền tăng theo tỉ lệ thuận với cường độ lưu lượng",
        "Liên kết tự động tăng tốc độ truyền để hạ cường độ lưu lượng xuống"
      ],
      "ans": 0,
      "explain": "Khi cường độ lưu lượng ρ = La/R tiến dần tới 1 (tốc độ gói đến xấp xỉ tốc độ phục vụ), độ trễ hàng đợi trung bình tăng theo hàm mũ và tiến tới vô cùng. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[Đề HK252] Gói tin đến một cổng ra của router nhanh hơn tốc độ mà đường truyền có thể phát đi. Điều gì xảy ra tại bộ đệm đầu ra?",
      "options": [
        "Gói tin phải xếp hàng trong bộ đệm, sinh ra độ trễ hàng đợi và bị loại bỏ khi bộ đệm đầy.",
        "Gói tin được trả ngược về cổng vào để chờ xử lý lại.",
        "Router tự nâng tốc độ đường truyền của cổng ra cho phù hợp.",
        "Gói tin được chuyển sang một cổng ra bất kỳ đang rảnh."
      ],
      "ans": 0,
      "explain": "Khi tốc độ đến vượt tốc độ cổng ra, gói tin phải xếp hàng trong bộ đệm (gây trễ hàng đợi) và bị loại bỏ (packet loss) khi bộ đệm đầy. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "[Đề HK251] Xét 3 nhận định: (a) Gói tin trên lõi Internet chuyển mạch gói phi kết nối có thể đi các đường khác nhau và đến sai thứ tự; (b) Gói 8000 byte trên đường truyền 100 Mbps có độ trễ truyền tải là 0,64 ms; (c) Gói 1000 byte trên 1 Mbps (dài 2500 km, tốc độ sóng 2,5×10^8 m/s) nếu tăng R lên 10 Mbps thì d_prop giảm còn 1 ms. Có bao nhiêu nhận định ĐÚNG?",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "ans": 2,
      "explain": "(a) Đúng (chuyển mạch gói phi kết nối). (b) Đúng: (8000×8)/10^8 = 0,00064 s = 0,64 ms. (c) Sai: d_prop = d/s chỉ phụ thuộc khoảng cách và tốc độ sóng, KHÔNG phụ thuộc băng thông R ⇒ tăng R thì d_prop vẫn là 10 ms. Tổng có 2 nhận định đúng. [Xem Cheatsheet Chương 1, trang 4]"
    },
    {
      "q": "Đơn vị đo thông lượng (throughput) chuẩn là gì?",
      "options": [
        "Byte/s",
        "Bit/s",
        "Byte/phút",
        "Bit/phút"
      ],
      "ans": 1,
      "explain": "Trong mạng máy tính, tốc độ truyền dữ liệu và thông lượng được đo bằng số lượng bit truyền đi trong một giây (bit/s hoặc bps, kèm các bội số như Kbps, Mbps, Gbps). [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Cho 2 host A và B cách nhau 20.000 km kết nối qua dây dẫn R = 2 Mbps; tốc độ lan truyền s = 2.5 x 10^8 m/s. Số lượng bit lớn nhất có thể có trên dây dẫn (Bandwidth-Delay Product) là bao nhiêu?",
      "options": [
        "250.000 bits",
        "20.000 bits",
        "160.000 bits",
        "2 x 10^10 bits"
      ],
      "ans": 2,
      "explain": "Đổi đơn vị: d = 20.000 km = 2 × 10^7 m; R = 2 × 10^6 bps. Độ trễ lan truyền d_prop = d / s = (2 × 10^7) / (2.5 × 10^8) = 0.08 s. Số bit tối đa trên đường truyền = R × d_prop = (2 × 10^6) × 0.08 = 160.000 bits. [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Mạng dùng chuyển mạch gói với cơ chế Store-and-Forward qua 2 router trung gian (tạo thành 3 chặng đường truyền tốc độ R). Thời gian chuyển 1 gói tin kích thước L từ nguồn đến đích là bao nhiêu?",
      "options": [
        "L/R",
        "3L/R",
        "4L/R",
        "2L/R"
      ],
      "ans": 1,
      "explain": "Theo cơ chế Store-and-Forward, mỗi router phải nhận trọn vẹn gói tin (mất L/R giây) rồi mới đẩy sang chặng tiếp theo. Qua 2 router có 3 liên kết nối tiếp nên tổng thời gian truyền là 3 × (L/R) = 3L/R. [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Các nhà cung cấp dịch vụ hay quảng cáo thông tin gói cước ví dụ 100Mbps, thông số này mô tả điều gì?",
      "options": [
        "Tốc độ truyền dữ liệu (transmission rate)",
        "Tốc độ lan truyền dữ liệu (propagation speed)",
        "Tốc độ tín hiệu di chuyển trong đường vật lý",
        "Độ trễ giữa hai thiết bị đầu cuối"
      ],
      "ans": 0,
      "explain": "100 Mbps là tốc độ đẩy các bit dữ liệu lên đường truyền vật lý (transmission rate / băng thông), hoàn toàn khác với tốc độ lan truyền tín hiệu điện/quang trong môi trường vật lý (propagation speed). [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Sự khác biệt giữa Throughput (Thông lượng) và Goodput là gì?",
      "options": [
        "Throughput đo tốc độ một chiều, Goodput đo hai chiều",
        "Throughput là tổng số bit truyền qua môi trường trong một đơn vị thời gian, còn Goodput là lượng dữ liệu hữu ích ở tầng ứng dụng (đã trừ đi các header và gói tin truyền lại)",
        "Throughput luôn nhỏ hơn Goodput",
        "Hai khái niệm hoàn toàn giống nhau"
      ],
      "ans": 1,
      "explain": "Throughput tính toàn bộ dữ liệu truyền qua liên kết (bao gồm cả thông tin điều khiển như header của các tầng và các gói tin bị lỗi phải truyền lại), trong khi Goodput chỉ tính phần dữ liệu thực sự hữu ích (payload) giao tới tầng ứng dụng. [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Cho L = số bit trong gói tin, a = tốc độ đến trung bình (gói/giây) và R = tốc độ truyền (bps). Cường độ lưu lượng (Traffic intensity) trong mạng được tính bằng công thức nào?",
      "options": [
        "La/R",
        "LR/a",
        "R/La",
        "Ra/L"
      ],
      "ans": 0,
      "explain": "Cường độ lưu lượng (Traffic intensity) được định nghĩa là ρ = (L × a) / R, với L là độ dài gói (bit), a là tốc độ gói đến trung bình (gói/s) và R là tốc độ truyền (bps). [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "[Đề 2231] Tính tổng độ trễ của liên kết giữa hai điểm với độ dài gói tin 12 Kbits, băng thông 10 Mbps, chiều dài dây dẫn 2 km và tốc độ lan truyền 3×10^8 m/s:",
      "options": [
        "12 × 10^-4 giây",
        "1,39 × 10^-5 giây",
        "0,66 × 10^-5 giây",
        "Tất cả các đáp án A, B, C đều SAI"
      ],
      "ans": 3,
      "explain": "Độ trễ truyền tải d_trans = 12.000 / 10^7 = 1,2 × 10^-3 s (1,2 ms). Độ trễ lan truyền d_prop = 2.000 / (3×10^8) ≈ 0,667 × 10^-5 s (6,67 µs). Tổng độ trễ = d_trans + d_prop ≈ 1,2067 ms, không khớp A, B hay C. [Lưu ý đáp án đề cũ: File PDF Đề 2231 Câu 10 bôi đậm A (12×10^-4 s = 1,2 ms) do bỏ qua d_prop quá nhỏ.] [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "[Đề 2009] Jitter (độ biến thiên độ trễ) cao ảnh hưởng nhiều nhất đối với loại ứng dụng nào sau đây?",
      "options": [
        "Email",
        "Trình duyệt web",
        "Truyền tải file",
        "Hội thoại trực tuyến (VoIP / Video call)"
      ],
      "ans": 3,
      "explain": "Các ứng dụng thời gian thực như hội thoại trực tuyến (VoIP, video conferencing) yêu cầu gói tin đến đều đặn nên chịu ảnh hưởng nghiêm trọng nhất khi Jitter cao. [Xem Cheatsheet Chương 1, trang 4–5]"
    },
    {
      "q": "Hai host A và B nối qua dây dẫn R = 56 kbps, tốc độ lan truyền s = 2.5 x 10^8 m/s. Gói tin L = 120 bits. Khoảng cách m là bao nhiêu để độ trễ lan truyền (d_prop) bằng thời gian truyền (d_trans)?",
      "options": [
        "~ 560 km",
        "Lớn hơn 1000 km",
        "~ 120 km",
        "~ 536 km"
      ],
      "ans": 3,
      "explain": "Ta có d_trans = L / R = 120 / 56.000 ≈ 0.002143 s. Để d_prop = d_trans ⇔ m / s = 0.002143 ⇒ m = 0.002143 × (2.5 × 10^8) ≈ 535.714 m ≈ 536 km. [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "Host A gửi một file 4.000.000 byte đến host B qua 3 liên kết nối tiếp có tốc độ R1 = 500 kbps, R2 = 2 Mbps và R3 = 1 Mbps. Mất khoảng bao lâu để truyền hết file đến B?",
      "options": [
        "64 giây",
        "20 giây",
        "256 giây",
        "16 giây"
      ],
      "ans": 0,
      "explain": "Kích thước file L = 4.000.000 × 8 = 32.000.000 bits. Khi truyền cả một file lớn qua nhiều chặng liên tiếp, thông lượng toàn tuyến bị giới hạn bởi chặng thắt cổ chai nhỏ nhất: R_min = min(500 kbps, 2000 kbps, 1000 kbps) = 500.000 bps. Thời gian truyền ≈ L / R_min = 32.000.000 / 500.000 = 64 giây. [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "Nếu độ trễ đầu-cuối (end-to-end delay) trên mạng không tắc nghẽn là d_end-end = N × (d_proc + d_trans + d_prop), thì số bộ định tuyến (router) nằm giữa nguồn và đích là bao nhiêu?",
      "options": [
        "N/2",
        "N",
        "N - 1",
        "2N"
      ],
      "ans": 2,
      "explain": "Độ trễ đầu-cuối qua N liên kết nối tiếp (d_end-end = N*(d_proc + d_trans + d_prop)) tương ứng với N - 1 bộ định tuyến (router) nằm ở giữa nguồn và đích. [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[Đề 2121] Trong hạ tầng mạng máy tính, một trong những lợi ích quan trọng của việc sử dụng phân tầng (layering) là gì?",
      "options": [
        "Giúp làm tăng tốc độ truyền tải dữ liệu qua mạng",
        "Cấu trúc hệ thống rõ ràng, giúp việc giải quyết, bảo trì và cập nhật một hệ thống phức tạp trở nên dễ dàng hơn",
        "Làm tăng tính an toàn tuyệt đối của máy tính",
        "Loại bỏ hoàn toàn phần header của gói tin"
      ],
      "ans": 1,
      "explain": "Phân tầng (Layering) mô-đun hóa hệ thống mạng phức tạp thành các tầng rõ ràng độc lập, giúp dễ thiết kế, trao đổi và thay đổi cài đặt từng tầng mà không ảnh hưởng tầng khác. [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[Đề 0132 DE] Một gói tin dài L truyền từ host A đến host B qua 2 bộ chuyển mạch (switch) nối tiếp nhau hoạt động theo cơ chế Store-and-Forward. Tốc độ từ A đến switch 1 và từ switch 2 đến B là R; tốc độ giữa 2 switch là 3R. Tổng thời gian chuyển gói tin (bỏ qua trễ xử lý và lan truyền) là:",
      "options": [
        "L / (5R)",
        "7L / (3R)",
        "5R / L",
        "7R / (5L)"
      ],
      "ans": 1,
      "explain": "Qua 2 switch có 3 liên kết tốc độ R, 3R và R. Theo Store-and-Forward, tổng thời gian = L/R + L/(3R) + L/R = 7L / (3R). [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[Đề 1921] Trên đường truyền Ethernet tốc độ 10 Mbps, nếu độ dài gói tin là 32 bits thì độ trễ truyền tải (transmission delay) bằng bao nhiêu micro giây (µs)?",
      "options": [
        "3,2",
        "32",
        "0,32",
        "320"
      ],
      "ans": 0,
      "explain": "Độ trễ truyền tải d_trans = L / R = 32 / (10 × 10^6) = 3,2 × 10^-6 s = 3,2 micro giây (µs). [Xem Cheatsheet Chương 1, trang 5]"
    },
    {
      "q": "[Đề HK252] Một router thông thường hiện thực đầy đủ các chức năng của những tầng nào trong chồng giao thức Internet?",
      "options": [
        "Chỉ tầng Vật lý và tầng Liên kết dữ liệu",
        "Tầng Vật lý, tầng Liên kết dữ liệu và tầng Mạng",
        "Cả năm tầng: Vật lý, Liên kết dữ liệu, Mạng, Vận chuyển và Ứng dụng",
        "Chỉ tầng Mạng và tầng Vận chuyển"
      ],
      "ans": 1,
      "explain": "Router là thiết bị lớp 3 nên hiện thực đầy đủ 3 tầng dưới cùng của chồng giao thức Internet: Physical (Vật lý), Data Link (Liên kết dữ liệu) và Network (Mạng). [Xem Cheatsheet Chương 1, trang 6–7]"
    },
    {
      "q": "[Đề HK251] Một gói tin đi từ host A đến host B theo chuỗi: A → Hub → Switch Ethernet → Router R1 → Router R2 → Router R3 → Switch Ethernet → B. Trên đường đi này có bao nhiêu thiết bị cài đặt tầng IP (Network) và bao nhiêu thiết bị cài đặt tầng Link?",
      "options": [
        "5 thiết bị tầng IP – 8 thiết bị tầng Link",
        "5 thiết bị tầng IP – 7 thiết bị tầng Link",
        "3 thiết bị tầng IP – 7 thiết bị tầng Link",
        "8 thiết bị tầng IP – 8 thiết bị tầng Link"
      ],
      "ans": 1,
      "explain": "Tầng IP (Network) có trên 2 Host (A, B) + 3 Router (R1, R2, R3) = 5 thiết bị. Tầng Link có trên 2 Host + 2 Switch + 3 Router = 7 thiết bị (Hub chỉ hoạt động ở tầng 1 Physical). [Xem Cheatsheet Chương 1, trang 6–7]"
    },
    {
      "q": "Mô hình phân lớp OSI có bao nhiêu lớp?",
      "options": [
        "4 lớp",
        "5 lớp",
        "7 lớp",
        "2 lớp"
      ],
      "ans": 2,
      "explain": "Mô hình tham chiếu OSI (Open Systems Interconnection) gồm 7 lớp theo thứ tự từ dưới lên: Physical, Data Link, Network, Transport, Session, Presentation và Application. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Thứ tự các lớp tính từ trên xuống trong mô hình TCP/IP 4 tầng là gì?",
      "options": [
        "Internet - Network Access - Transport - Application",
        "Application - Internet - Transport - Network Access",
        "Application - Transport - Internet - Network Access",
        "Transport - Internet - Network Access - Application"
      ],
      "ans": 2,
      "explain": "Mô hình TCP/IP 4 tầng chuẩn sắp xếp từ trên (gần người dùng) xuống dưới (gần phần cứng) gồm: Application → Transport → Internet → Network Access. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Trong mô hình TCP/IP, giao thức IP nằm ở tầng nào?",
      "options": [
        "Application",
        "Transport",
        "Internet (Network)",
        "Network Access"
      ],
      "ans": 2,
      "explain": "Giao thức IP (Internet Protocol) đảm nhiệm việc định địa chỉ logic và định tuyến gói tin giữa các mạng, thuộc tầng Internet (tương đương tầng Network trong mô hình OSI). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Lệnh PING dùng để làm gì?",
      "options": [
        "Kiểm tra máy tính có đĩa cứng hay không",
        "Kiểm tra máy tính có hoạt động tốt hay không",
        "Kiểm tra các máy tính trong mạng có liên thông không",
        "Kiểm tra máy tính có truy cập vào Internet không"
      ],
      "ans": 2,
      "explain": "Lệnh PING sử dụng giao thức ICMP (gửi gói Echo Request và nhận Echo Reply) để kiểm tra khả năng kết nối/liên thông và độ trễ phản hồi giữa hai thiết bị trong mạng. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Thứ tự đóng gói dữ liệu (encapsulation) khi truyền từ trên xuống qua mô hình OSI là gì?",
      "options": [
        "Data, Packet, Segment, Bit, Frame",
        "Data, Packet, Segment, Frame, Bit",
        "Data, Segment, Packet, Frame, Bit",
        "Data, Segment, Frame, Packet, Bit"
      ],
      "ans": 2,
      "explain": "Đơn vị dữ liệu qua từng tầng từ trên xuống: Tầng 7-5 (Data) → Tầng 4 Transport (Segment) → Tầng 3 Network (Packet) → Tầng 2 Data Link (Frame) → Tầng 1 Physical (Bit). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Các đơn vị dữ liệu giao thức chung trong mô hình OSI được gọi là gì?",
      "options": [
        "PDU (Protocol Data Unit)",
        "Packet",
        "CSU",
        "Frame"
      ],
      "ans": 0,
      "explain": "PDU (Protocol Data Unit) là thuật ngữ gọi chung cho đơn vị dữ liệu tại mỗi tầng của mô hình OSI (ví dụ L4-PDU là Segment, L3-PDU là Packet, L2-PDU là Frame). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Trong mô hình OSI, đâu là mối quan hệ của một tầng (N) đối với tầng bên trên nó (N+1)?",
      "options": [
        "Tầng N cung cấp các dịch vụ cho tầng N+1",
        "Tầng N+1 bổ sung header vào thông tin nhận từ tầng N",
        "Tầng N vận dụng dịch vụ do tầng N+1 cung cấp",
        "Tầng N không tác động gì lên tầng N+1"
      ],
      "ans": 0,
      "explain": "Theo nguyên tắc phân tầng, mỗi tầng N thực hiện các chức năng chuyên biệt và cung cấp dịch vụ truyền thông cho tầng N+1 ngay phía trên thông qua giao diện dịch vụ (SAP). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Khi một đơn vị dữ liệu được chuyển từ tầng cao xuống tầng thấp hơn theo mô hình TCP/IP thì điều gì xảy ra?",
      "options": [
        "Gói dữ liệu sẽ được bổ sung thêm header mới của tầng thấp hơn",
        "Gói dữ liệu không bị thay đổi",
        "Gói dữ liệu sẽ bị loại bỏ bớt header",
        "Gói dữ liệu bị mã hóa hoàn toàn"
      ],
      "ans": 0,
      "explain": "Đây là quá trình đóng gói dữ liệu (Encapsulation): mỗi tầng bên dưới sẽ gắn thêm phần tiêu đề (header — và trailer ở tầng Data Link) chứa thông tin điều khiển của tầng đó vào dữ liệu nhận từ tầng trên. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Một thông điệp 200 bytes được gửi qua mạng theo mô hình TCP/IP 5 tầng. Giả sử mỗi tầng dưới tầng ứng dụng đều thêm 20 bytes header. Tổng số bytes tầng vật lý nhận được là bao nhiêu?",
      "options": [
        "200 bytes",
        "240 bytes",
        "260 bytes",
        "280 bytes"
      ],
      "ans": 2,
      "explain": "Mô hình TCP/IP 5 tầng gồm: Application, Transport, Network, Data Link và Physical. Có 3 tầng nằm giữa Application và Physical (Transport, Network, Data Link) thực hiện gắn header, nên tổng kích thước = 200 + (3 × 20) = 260 bytes. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Lớp nào trong mô hình OSI chịu trách nhiệm mã hóa, nén dữ liệu và chuyển đổi cú pháp dữ liệu sang định dạng phù hợp?",
      "options": [
        "Application",
        "Session",
        "Network",
        "Presentation"
      ],
      "ans": 3,
      "explain": "Tầng Presentation (Tầng 6 - Trình diễn) chịu trách nhiệm biểu diễn dữ liệu để các hệ thống khác nhau hiểu được nhau, bao gồm mã hóa ký tự (ASCII/Unicode), mã hóa bảo mật (encryption) và nén dữ liệu (compression). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Lớp nào trong mô hình OSI thực hiện việc thiết lập, duy trì và kết thúc các phiên giao tiếp giữa hai thiết bị?",
      "options": [
        "Transport",
        "Session",
        "Presentation",
        "Data Link"
      ],
      "ans": 1,
      "explain": "Tầng Session (Tầng 5 - Phiên) quản lý các phiên đối thoại giữa hai ứng dụng đầu cuối (thiết lập, đồng bộ hóa bằng checkpoint và kết thúc phiên). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Dữ liệu truyền từ máy gửi sang máy nhận trong mô hình OSI sẽ đi qua các tầng theo thứ tự nào?",
      "options": [
        "Application, Network, Presentation, Session, Transport, Data Link, Physical",
        "Application, Presentation, Session, Network, Transport, Data Link, Physical",
        "Application, Presentation, Session, Transport, Network, Data Link, Physical",
        "Application, Session, Presentation, Transport, Network, Data Link, Physical"
      ],
      "ans": 2,
      "explain": "Ở phía máy gửi, dữ liệu đi từ tầng cao nhất (Tầng 7) xuống tầng thấp nhất (Tầng 1): Application → Presentation → Session → Transport → Network → Data Link → Physical. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Mô hình dịch vụ đám mây nào cung cấp sẵn hạ tầng ảo hóa (máy chủ, lưu trữ, mạng) để doanh nghiệp tự cài đặt hệ điều hành và ứng dụng?",
      "options": [
        "IaaS (Infrastructure as a Service)",
        "PaaS (Platform as a Service)",
        "SaaS (Software as a Service)",
        "FaaS (Function as a Service)"
      ],
      "ans": 0,
      "explain": "IaaS (Hạ tầng như một dịch vụ - như AWS EC2, Google Compute Engine) cung cấp tài nguyên phần cứng ảo hóa (VM, ổ cứng, mạng), người dùng tự quản lý từ lớp hệ điều hành (OS) trở lên. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Mạng ngang hàng (Peer-to-peer) có đặc điểm nào sau đây?",
      "options": [
        "Luôn có máy chủ tập trung điều khiển toàn bộ mạng",
        "Không cần máy chủ trung tâm, chi phí thấp và dễ cài đặt",
        "Chỉ dùng được cho mạng hơn 100 người",
        "Bảo mật và khả năng kiểm soát luôn cao hơn mạng Client-Server"
      ],
      "ans": 1,
      "explain": "Trong mạng Peer-to-peer, các máy có vai trò ngang nhau, không cần máy chủ trung tâm; mô hình này thường rẻ, dễ cài đặt cho mạng nhỏ, nhưng an ninh và khả năng kiểm soát thấp hơn mạng Client-Server. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Mô hình mạng được sử dụng phổ biến hiện nay là gì?",
      "options": [
        "Mô hình Client-Server",
        "Mô hình mạng vòng",
        "Mô hình Bus duy nhất",
        "Mô hình Peer-to-Peer thuần túy"
      ],
      "ans": 0,
      "explain": "Mô hình Client-Server được sử dụng phổ biến vì cho phép máy chủ tập trung tài nguyên, dịch vụ và quản lý truy cập; các thiết bị đầu cuối đóng vai trò client. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Dùng lệnh nào sau đây để xem địa chỉ IP và MAC của máy trên hệ điều hành Linux / Unix?",
      "options": [
        "ibconfig",
        "ifconfig",
        "ipconfig",
        "netconfig"
      ],
      "ans": 1,
      "explain": "Lệnh `ifconfig` (interface configuration) được dùng trên các hệ điều hành họ Unix/Linux/macOS để kiểm tra cấu hình giao diện mạng, địa chỉ IP và địa chỉ MAC (ether/HWaddr). [Xem Cheatsheet Chương 1, trang 7]"
    },
    {
      "q": "Lệnh nào trên hệ điều hành Windows cho phép hiển thị đầy đủ địa chỉ IP, Subnet Mask, Default Gateway và địa chỉ vật lý (MAC) của card mạng?",
      "options": [
        "ifconfig",
        "ipconfig /?",
        "ipconfig /all",
        "netstat -a"
      ],
      "ans": 2,
      "explain": "Trên Windows, lệnh `ipconfig` chỉ hiện thông tin cơ bản (IP, Subnet Mask, Default Gateway), phải thêm tham số `/all` (`ipconfig /all`) mới hiển thị đầy đủ cả địa chỉ MAC (Physical Address), DNS và DHCP. [Xem Cheatsheet Chương 1, trang 7]"
    }
  ],
  "Chương 2: Tầng Ứng dụng (Application Layer)": [
    {
      "q": "[Đề HK252] Ứng dụng nào dưới đây phân phối tệp tin theo mô hình ngang hàng, trong đó mỗi peer vừa tải xuống các phần dữ liệu vừa tải lên phục vụ các peer khác?",
      "options": [
        "FTP",
        "BitTorrent",
        "SMTP",
        "DNS"
      ],
      "ans": 1,
      "explain": "BitTorrent là ứng dụng chia sẻ tệp ngang hàng (P2P), nơi mỗi peer vừa tải xuống vừa tải lên các khối (chunks) phục vụ peer khác. [Xem Cheatsheet Chương 2, trang 1 & 6]"
    },
    {
      "q": "[Đề HK251] Ứng dụng chia sẻ file theo mô hình Client–Server có thời gian phân phối tăng tuyến tính theo số người tải, trong khi mô hình P2P thì không. Nguyên nhân cốt lõi là gì?",
      "options": [
        "Vì các peer luôn đặt gần nhau về mặt địa lý nên độ trễ lan truyền nhỏ hơn",
        "Vì mỗi peer mới tham gia không chỉ tạo thêm nhu cầu tải xuống mà còn đóng góp thêm băng thông tải lên (upload) cho hệ thống",
        "Vì giao thức P2P dùng UDP nên tránh được bắt tay ba bước TCP",
        "Vì dữ liệu trong mạng P2P luôn được nén nhỏ hơn"
      ],
      "ans": 1,
      "explain": "Tính tự mở rộng (self-scalability) của P2P đến từ việc mỗi peer mới vừa tiêu thụ băng thông tải xuống vừa đồng thời bổ sung băng thông tải lên để chia sẻ các khối dữ liệu cho peer khác. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Cho biết chỉ số port nào sau đây KHÔNG phải là port mặc định của một trong các dịch vụ SMTP, POP3, FTP và WWW?",
      "options": [
        "25",
        "53",
        "20",
        "110"
      ],
      "ans": 1,
      "explain": "Port 53 là cổng mặc định của DNS (không thuộc SMTP=25, POP3=110, FTP=20/21, WWW/HTTP=80). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Trong số các cặp giao thức và cổng dịch vụ mặc định sau, cặp nào là ĐÚNG?",
      "options": [
        "SMTP: TCP Port 21",
        "Telnet: UDP Port 23",
        "HTTP: TCP Port 80",
        "TFTP: TCP Port 69"
      ],
      "ans": 2,
      "explain": "HTTP sử dụng TCP cổng 80 mặc định. Các cặp còn lại sai cổng hoặc giao thức (SMTP=TCP 25, Telnet=TCP 23, TFTP=UDP 69). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Dịch vụ nào cho phép người sử dụng từ một trạm làm việc của mình có thể đăng nhập vào một trạm ở xa qua mạng và thực thi lệnh?",
      "options": [
        "FTP",
        "Email",
        "Telnet / SSH",
        "WWW"
      ],
      "ans": 2,
      "explain": "Telnet (TCP 23, gửi bản rõ) và SSH (TCP 22, mã hóa) là các dịch vụ đăng nhập và thực thi lệnh từ xa qua mạng. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Dịch vụ nào cho phép chuyển các file từ trạm này sang trạm khác, bất kể yếu tố địa lý hay hệ điều hành sử dụng?",
      "options": [
        "FTP",
        "Telnet",
        "Email",
        "DNS"
      ],
      "ans": 0,
      "explain": "FTP (File Transfer Protocol) là giao thức chuẩn chuyên dùng để truyền tải tệp tin giữa các máy tính qua mạng bất kể hệ điều hành. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "SMTP sử dụng giao thức nào ở tầng Vận chuyển (Transport) để truyền tải email?",
      "options": [
        "FTP",
        "TCP",
        "UDP",
        "MTP"
      ],
      "ans": 1,
      "explain": "SMTP sử dụng giao thức TCP ở tầng Vận chuyển (mặc định cổng 25) để đảm bảo thư điện tử được truyền tin cậy, không mất mát dữ liệu. [Xem Cheatsheet Chương 2, trang 1 & 4]"
    },
    {
      "q": "Đặc điểm quan trọng của kiến trúc mạng Client/Server (Khách/Chủ) là gì?",
      "options": [
        "Server là host luôn hoạt động (always-on), thường có IP cố định",
        "Client có kết nối không liên tục, IP có thể thay đổi và không giao tiếp trực tiếp với các client khác",
        "Là kiến trúc phân cấp, client yêu cầu dịch vụ và server đáp ứng",
        "Tất cả các ý trên đều đúng"
      ],
      "ans": 3,
      "explain": "Trong kiến trúc Client/Server: Server luôn bật và có IP cố định; Client kết nối không liên tục, IP có thể đổi và không giao tiếp trực tiếp với client khác. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Giao thức truyền tệp nào sử dụng hai kết nối TCP song song: một kết nối điều khiển (Control connection - port 21) và một kết nối dữ liệu (Data connection - port 20)?",
      "options": [
        "HTTP",
        "FTP",
        "TFTP",
        "BitTorrent"
      ],
      "ans": 1,
      "explain": "FTP sử dụng hai kết nối TCP song song (out-of-band): cổng 21 cho kết nối điều khiển (Control) và cổng 20 (active mode) cho kết nối dữ liệu (Data). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Ứng dụng DNS có thể sử dụng giao thức nào ở tầng Vận chuyển?",
      "options": [
        "Chỉ TCP",
        "Chỉ UDP",
        "Cả UDP (cho truy vấn thông thường) và TCP (khi truyền dữ liệu lớn như Zone Transfer)",
        "ICMP"
      ],
      "ans": 2,
      "explain": "DNS chủ yếu dùng UDP cổng 53 cho các truy vấn nhanh, nhưng cũng dùng TCP cổng 53 khi phản hồi quá lớn (cờ TC) hoặc đồng bộ vùng (Zone Transfer). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[Đề 1921] Lập trình viên ứng dụng có quyền quyết định những yếu tố nào sau đây ở phía tầng Giao vận (Transport layer)?",
      "options": [
        "Giao thức tầng giao vận (TCP hoặc UDP)",
        "Kích thước bộ đệm tối đa (Maximum buffer size)",
        "Cả giao thức tầng giao vận lẫn kích thước bộ đệm tối đa",
        "Không yếu tố nào trong các yếu tố trên"
      ],
      "ans": 2,
      "explain": "Theo giáo trình Kurose & Ross (và Đề 1921 Câu 14), lập trình viên ứng dụng kiểm soát được cả hai yếu tố ở tầng Transport là chọn giao thức (TCP/UDP) và một vài tham số như kích thước bộ đệm tối đa (maximum buffer size). [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Giao thức truyền tập tin FTP hoạt động theo mô hình kiến trúc nào?",
      "options": [
        "Khách–Chủ (Client-Server)",
        "Cả ba mô hình trên",
        "Ngang hàng (Peer-to-Peer)",
        "Mô hình lai (Hybrid)"
      ],
      "ans": 0,
      "explain": "FTP hoạt động theo mô hình Khách–Chủ (Client–Server), trong đó FTP Server luôn lắng nghe yêu cầu từ FTP Client ở cổng 21. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[Đề 0132 v2] Phát biểu nào sau đây SAI khi đề cập đến ứng dụng chia sẻ file P2P (Peer-to-Peer)?",
      "options": [
        "Các máy trong mạng P2P không có vai trò server hay client cố định rõ ràng",
        "Các máy trong mạng P2P có vai trò tương tự nhau, nhưng bắt buộc phải có một số máy chạy thường trực (always-on)",
        "Các máy trong mạng P2P đều có cả server process và client process",
        "Cả A, B và C đều sai"
      ],
      "ans": 1,
      "explain": "Đặc trưng cốt lõi của kiến trúc P2P thuần túy là KHÔNG yêu cầu máy chủ chạy thường trực (no always-on server); các nút ngang hàng có thể tham gia và rời mạng linh hoạt. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "[Đề 0132 DE] Một tiến trình (process) đang chạy trên Host A sử dụng thông tin nào sau đây để xác định một tiến trình đang chạy trên Host B?",
      "options": [
        "IP của Host A và port của socket trên Host A",
        "IP của Host B và port của socket trong tiến trình đang chạy ở Host B",
        "Chỉ port của socket trên Host A",
        "Chỉ port của socket trên Host B"
      ],
      "ans": 1,
      "explain": "Để gửi thông điệp tới đúng tiến trình trên máy khác, cần định danh đích bằng cả Địa chỉ IP của Host B (xác định máy) và Số cổng Port của tiến trình trên Host B. [Xem Cheatsheet Chương 2, trang 1]"
    },
    {
      "q": "Cookies trong giao thức HTTP thường KHÔNG được dùng để lưu trữ thông tin nào sau đây?",
      "options": [
        "Thông tin xác thực/ủy quyền phiên đăng nhập",
        "Mã lỗi phần cứng trả về từ phía máy chủ",
        "Giỏ mua sắm trực tuyến (Shopping cart)",
        "Trạng thái phiên làm việc của người dùng"
      ],
      "ans": 1,
      "explain": "Cookies lưu thông tin phiên đăng nhập, ủy quyền, giỏ hàng, lịch sử duyệt web... KHÔNG dùng để lưu mã lỗi phần cứng từ phía máy chủ. [Xem Cheatsheet Chương 2, trang 1–2]"
    },
    {
      "q": "[Đề HK252] Dòng yêu cầu (Request line) của thông báo HTTP Request gồm các thành phần cố định. Thành phần nào dưới đây KHÔNG nằm trên Request line mà đặt ở phần Header?",
      "options": [
        "Method",
        "Host",
        "Request Target (URL)",
        "HTTP Version"
      ],
      "ans": 1,
      "explain": "Request line của HTTP chỉ chứa 3 trường: Method + URL (Request Target) + HTTP Version. Trường 'Host:' nằm ở các dòng tiêu đề (Header lines) phía dưới. [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "Trong giao thức HTTP 1.1, khi Web Server trả về Response Message báo hiệu thành công thì status code nằm trong khoảng nào?",
      "options": [
        "200-299",
        "300-399",
        "400-499",
        "500-599"
      ],
      "ans": 0,
      "explain": "Trong HTTP/1.1, nhóm mã trạng thái 2xx (200–299, phổ biến nhất là 200 OK) báo hiệu yêu cầu đã được xử lý thành công. [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "Trong giao thức HTTP 1.1, Web Server trả về giá trị trạng thái trong khoảng nào nếu Web Client gửi một Request Message bị sai cú pháp (Bad Request)?",
      "options": [
        "200-299",
        "300-399",
        "400-499",
        "500-599"
      ],
      "ans": 2,
      "explain": "Nhóm mã 4xx (400–499, ví dụ 400 Bad Request, 404 Not Found) biểu thị lỗi xuất phát từ yêu cầu của phía Client. [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "Trong những thông điệp HTTP trả lời dưới đây, thông điệp nào có cặp Mã - Ý nghĩa hoàn toàn ĐÚNG?",
      "options": [
        "200 'OK'",
        "201 'Moved Permanently'",
        "404 'Not Modified'",
        "200 'Not Implemented'"
      ],
      "ans": 0,
      "explain": "Mã 200 OK là cặp đúng chuẩn. Các cặp khác bị ghép sai (301 mới là Moved Permanently, 304 là Not Modified, 404 là Not Found). [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "Khi người dùng gõ đường dẫn 'http://www.test.com:8080' vào trình duyệt, con số 8080 có ý nghĩa gì?",
      "options": [
        "Địa chỉ port mà trình duyệt muốn kết nối tới trên Web Server là 8080 (không dùng port mặc định 80)",
        "Địa chỉ port nguồn của máy client là 8080",
        "Phiên bản của giao thức HTTP là 8080",
        "Kích thước tối đa của trang web là 8080 bytes"
      ],
      "ans": 0,
      "explain": "Trong URL http://www.test.com:8080, phần :8080 chỉ định số cổng (port) mà trình duyệt muốn kết nối tới trên Web Server thay cho cổng mặc định 80. [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "[Đề 1921] Khi tải một đối tượng web trên kết nối Persistent HTTP đã được thiết lập sẵn, mỗi cặp yêu cầu/phản hồi (request/response) tốn bao nhiêu RTT?",
      "options": [
        "2",
        "1",
        "4",
        "3"
      ],
      "ans": 1,
      "explain": "Với Persistent HTTP (HTTP/1.1), kết nối TCP đã được giữ mở nên mỗi đối tượng yêu cầu tiếp theo chỉ tốn đúng 1 RTT cho cặp Request/Response (thay vì 2 RTT như Non-persistent). [Xem Cheatsheet Chương 2, trang 2]"
    },
    {
      "q": "Dịch vụ DNS sẽ được dùng khi truy cập URL lần đầu. Giả sử cần truy vấn qua n DNS server với thời gian lần lượt là RTT1, RTT2,..., RTTn và RTT0 là thời gian khứ hồi giữa trình duyệt và Web server. Mất bao lâu để nhận được nội dung văn bản của trang web (bao gồm cả bắt tay TCP)?",
      "options": [
        "RTT0 + RTT1 + ... + RTTn",
        "2*RTT0 + RTT1 + ... + RTTn",
        "RTT1 + RTT2 + ... + RTTn",
        "RTT0"
      ],
      "ans": 1,
      "explain": "Tổng thời gian gồm: tra DNS (RTT1 + ... + RTTn) + 1 RTT0 để bắt tay TCP + 1 RTT0 gửi HTTP GET và nhận trang HTML = 2*RTT0 + RTT1 + ... + RTTn. [Xem Cheatsheet Chương 2, trang 2–3]"
    },
    {
      "q": "Chọn phát biểu ĐÚNG về kết nối HTTP:",
      "options": [
        "Trình duyệt chỉ gửi 1 request duy nhất cho cả trang HTML và 4 tấm ảnh",
        "HTTP response luôn luôn phải có dữ liệu trong phần body",
        "Với Persistent HTTP, nội dung của hai đối tượng khác nhau trên trang Web có thể được gửi từ Web server về browser trên cùng một kết nối TCP",
        "HTTP/1.1 mặc định sử dụng UDP ở tầng giao vận"
      ],
      "ans": 2,
      "explain": "Với Persistent HTTP (mặc định trong HTTP/1.1), kết nối TCP được giữ mở nên nhiều đối tượng của trang web có thể truyền trên cùng một kết nối TCP. Lưu ý hiện đại: HTTP/1.1 và HTTP/2 chạy trên TCP; riêng HTTP/3 (RFC 9114) sử dụng QUIC trên nền UDP. [Xem Cheatsheet Chương 2, trang 2–3]"
    },
    {
      "q": "[Đề HK252] Cơ chế Server Push được đưa vào giao thức HTTP/2 nhằm mục đích chính gì?",
      "options": [
        "Nén phần header của thông điệp để tiết kiệm băng thông",
        "Cho phép máy chủ gửi trước những đối tượng mà nó biết máy khách sẽ cần, loại bỏ độ trễ chờ máy khách gửi yêu cầu tường minh",
        "Mã hóa toàn bộ nội dung trao đổi giữa máy khách và máy chủ",
        "Giúp máy chủ lưu lại trạng thái phiên làm việc của máy khách"
      ],
      "ans": 1,
      "explain": "Server Push trong HTTP/2 cho phép máy chủ chủ động đẩy trước các tài nguyên liên quan (CSS, JS, ảnh...) về cho client trước khi client phải gửi request tường minh, giúp giảm RTT chờ đợi. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[Đề HK252] Chọn phát biểu ĐÚNG khi so sánh kết nối HTTP duy trì (persistent) và không duy trì (non-persistent):",
      "options": [
        "Với kết nối không duy trì, nhiều đối tượng của cùng một trang Web được truyền trên một kết nối TCP duy nhất",
        "Kết nối duy trì bắt buộc phải đóng lại ngay sau khi máy chủ gửi xong mỗi đối tượng",
        "Với kết nối duy trì giữa trình duyệt và máy chủ gốc, một phân đoạn (segment) TCP duy nhất có thể mang hai thông điệp yêu cầu HTTP khác nhau",
        "Kết nối không duy trì luôn cho thời gian đáp ứng ngắn hơn kết nối duy trì"
      ],
      "ans": 2,
      "explain": "Trong Persistent HTTP, nhiều yêu cầu HTTP có thể gửi liên tiếp trên cùng một luồng byte TCP nên một TCP segment hoàn toàn có thể mang đồng thời hai thông điệp HTTP request khác nhau. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[Đề HK252] Xét 4 phát biểu: (a) HTTP/1.1 pipelining vẫn gặp HOL blocking ở tầng ứng dụng; (b) HTTP/2 dùng multiplexing qua 1 kết nối TCP, chia frame, nén header HPACK và server push; (c) HTTP/3 vẫn chạy trên nền TCP giống HTTP/2; (d) HTTP/3 dùng QUIC trên nền UDP giúp loại bỏ HOL ở tầng transport và bắt tay nhanh nhờ tích hợp TLS. Có bao nhiêu phát biểu ĐÚNG?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Các phát biểu đúng là (a), (b), (d) = 3 phát biểu. Phát biểu (c) sai vì HTTP/3 chạy trên QUIC (nền UDP), KHÔNG chạy trên TCP. [Xem Cheatsheet Chương 2, trang 3–4]"
    },
    {
      "q": "[Đề HK251] HTTP/2 chia thông điệp thành các frame và truyền xen kẽ nhằm khắc phục hiện tượng chặn đầu hàng (HOL blocking). Phát biểu nào ĐÚNG về giới hạn của giải pháp này?",
      "options": [
        "Giải pháp này loại bỏ hoàn toàn HOL blocking ở mọi tầng nên QUIC không còn cần thiết",
        "HOL blocking ở tầng ứng dụng được giải quyết, nhưng vì mọi luồng dùng chung 1 kết nối TCP nên một gói tin bị mất sẽ làm dữ liệu của tất cả các luồng phía sau phải chờ",
        "Giải pháp này chỉ có tác dụng trong mạng LAN cục bộ",
        "Việc chia frame làm tăng số kết nối TCP song song gây tốn tài nguyên server"
      ],
      "ans": 1,
      "explain": "HTTP/2 giải quyết HOL blocking ở tầng ứng dụng nhờ multiplexing frame, nhưng vẫn bị HOL blocking ở tầng Transport vì mọi luồng chạy chung 1 kết nối TCP (mất 1 gói TCP chặn toàn bộ luồng khác — lý do HTTP/3 chuyển sang QUIC/UDP). [Xem Cheatsheet Chương 2, trang 3–4]"
    },
    {
      "q": "Trong các cơ chế sau đây, cơ chế nào được sử dụng để kiểm tra và cập nhật dữ liệu trong Web Cache (Conditional GET)?",
      "options": [
        "Cookie",
        "Mã 404 Not Found",
        "Trường tiêu đề 'Last-Modified' và 'If-Modified-Since'",
        "Phương thức yêu cầu POST"
      ],
      "ans": 2,
      "explain": "Conditional GET dùng cặp tiêu đề Last-Modified / If-Modified-Since (hoặc ETag / If-None-Match) để kiểm tra bản sao trong Web Cache còn mới hay không (trả 304 nếu chưa đổi). [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "Trong HTTP/1.1, vấn đề chặn đầu hàng HOL (Head-Of-Line) blocking xảy ra khi một đối tượng lớn (như video) làm nghẽn các đối tượng nhỏ phía sau. HTTP/2 giải quyết vấn đề này như thế nào?",
      "options": [
        "Tạo nhiều kết nối vật lý khác nhau",
        "Chia mỗi thông điệp thành các khung (frames) nhỏ và gửi xen kẽ (interleave) các yêu cầu/phản hồi trên cùng kết nối TCP",
        "Chỉ gửi các đối tượng nhỏ và bỏ qua đối tượng lớn",
        "Chuyển sang dùng giao thức FTP"
      ],
      "ans": 1,
      "explain": "HTTP/2 giảm chặn đầu hàng (HOL blocking) ở tầng ứng dụng bằng cách chia các đối tượng thành nhiều khung (frames) nhỏ và gửi xen kẽ (interleave) chúng trên kết nối TCP. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[Đề 1921] Phát biểu nào sau đây KHÔNG ĐÚNG về Web Cache (Proxy Server)?",
      "options": [
        "Web Cache không có không gian đĩa lưu trữ riêng",
        "Web Cache có thể đóng đồng thời cả vai trò server lẫn client",
        "Web Cache có thể giúp giảm thời gian phản hồi cho yêu cầu của client",
        "Web Cache lưu bản sao của các đối tượng vừa được yêu cầu gần đây"
      ],
      "ans": 0,
      "explain": "Phát biểu A SAI vì Web Cache bắt buộc có không gian đĩa lưu trữ riêng để lưu bản sao các đối tượng web được yêu cầu gần đây. [Xem Cheatsheet Chương 2, trang 3]"
    },
    {
      "q": "[Đề HK252] Alice dùng phần mềm đọc thư chạy giao thức IMAP để lấy thư từ máy chủ thư của mình. Vậy bức thư đã được chuyển từ máy chủ thư của người gửi sang máy chủ thư của Alice bằng giao thức nào?",
      "options": [
        "POP3",
        "SMTP",
        "IMAP",
        "HTTP"
      ],
      "ans": 1,
      "explain": "Chuyển thư giữa hai máy chủ thư (Mail Server gửi → Mail Server nhận) luôn sử dụng giao thức đẩy SMTP (TCP cổng 25). [Xem Cheatsheet Chương 2, trang 4–5]"
    },
    {
      "q": "[Đề HK251] Xét 5 phát biểu về Email: (a) Hai người chung 1 mail server thì server nhận thư qua SMTP và đưa thẳng vào mailbox người nhận; (b) Gửi thư khác server: mail server gửi là SMTP client, mail server nhận là SMTP server; (c) Header lines (From, To, Subject) chính là các SMTP command (HELO, MAIL FROM); (d) Mailbox lưu thư chờ gửi ở server gửi, còn message queue lưu thư đã nhận ở server nhận; (e) SMTP là push protocol, còn IMAP/POP3 là pull protocol. Có bao nhiêu phát biểu ĐÚNG?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "ans": 1,
      "explain": "Đúng 3 phát biểu là (a), (b), (e). Sai ở (c) vì Header lines thuộc phần nội dung thư (RFC 5322), KHÔNG phải SMTP command; và sai ở (d) vì bị đảo ngược (Message Queue ở server gửi, Mailbox ở server nhận). [Xem Cheatsheet Chương 2, trang 4–5]"
    },
    {
      "q": "[Đề 1921] Khi người gửi và người nhận thư điện tử (email) nằm trên hai hệ thống khác nhau, ta cần tối thiểu những thành phần nào?",
      "options": [
        "1 MTA (Mail Transfer Agent)",
        "2 UA (User Agent)",
        "2 UA và 1 MTA",
        "2 UA và 2 MTA"
      ],
      "ans": 3,
      "explain": "Khi người gửi và người nhận thư nằm trên hai hệ thống khác nhau, cần tối thiểu 2 User Agent (UA cho mỗi người dùng) và 2 Mail Transfer Agent (MTA cho 2 mail server). [Xem Cheatsheet Chương 2, trang 4]"
    },
    {
      "q": "Thành phần nào sau đây KHÔNG thuộc hệ thống thư điện tử (Email system)?",
      "options": [
        "Giao thức truyền thư: SMTP",
        "Trình quản lý thư người dùng (User Agent - UA)",
        "Chương trình soạn thảo văn bản (Word processing program)",
        "Máy chủ thư (Mail server)"
      ],
      "ans": 2,
      "explain": "Hệ thống email gồm 3 thành phần chính: User Agent (UA), Mail Server và giao thức SMTP. Chương trình soạn thảo văn bản (Word processor) không thuộc hệ thống email. [Xem Cheatsheet Chương 2, trang 4]"
    },
    {
      "q": "[Đề 1921] Nếu cần gửi dữ liệu đa phương tiện (hình ảnh, tệp đính kèm) qua giao thức SMTP cổ điển, dữ liệu đó phải được mã hóa sang định dạng nào?",
      "options": [
        "Nhị phân (Binary)",
        "Tín hiệu (Signal)",
        "ASCII 7-bit",
        "Giá trị băm (Hash)"
      ],
      "ans": 2,
      "explain": "Giao thức SMTP cổ điển yêu cầu toàn bộ thông điệp thư phải biểu diễn bằng văn bản 7-bit ASCII; do đó dữ liệu đa phương tiện phải được mã hóa sang ASCII (qua chuẩn MIME). [Xem Cheatsheet Chương 2, trang 4]"
    },
    {
      "q": "[Đề HK252] Một máy trạm cần phân giải tên miền để mở trang Web. Truy vấn DNS đầu tiên của máy trạm thường được gửi tới loại máy chủ DNS nào?",
      "options": [
        "Root DNS Server",
        "Local DNS Server",
        "TLD DNS Server",
        "Authoritative DNS Server"
      ],
      "ans": 1,
      "explain": "Máy trạm luôn gửi truy vấn DNS đầu tiên tới Local DNS Server (máy chủ DNS cục bộ do ISP/mạng nội bộ cấp) để server này kiểm tra cache hoặc thực hiện truy vấn lặp ra bên ngoài. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[Đề HK252] Con người ghi nhớ máy chủ qua tên miền, còn thiết bị mạng lại cần địa chỉ IP để chuyển gói tin. Giao thức nào chịu trách nhiệm chuyển đổi giữa hai dạng định danh này?",
      "options": [
        "DNS.",
        "ARP.",
        "SMTP.",
        "HTTP."
      ],
      "ans": 0,
      "explain": "DNS (Domain Name System) chịu trách nhiệm phân giải giữa tên miền (dễ nhớ cho người) và địa chỉ IP (cho thiết bị mạng). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[Đề HK251] DNS chọn UDP làm giao thức vận chuyển mặc định dù UDP không bảo đảm dữ liệu đến nơi. Lý do hợp lý nhất cho lựa chọn này là gì?",
      "options": [
        "Vì UDP có cơ chế truyền lại riêng bảo đảm độ tin cậy như TCP",
        "Vì bản tin DNS thường gọn trong một datagram, dùng UDP tránh được chi phí thiết lập/đóng kết nối TCP, còn mất gói được xử lý đơn giản bằng cách truy vấn lại ở tầng ứng dụng",
        "Vì tường lửa chỉ cho phép lưu lượng UDP đi qua cổng 53",
        "Vì DNS bắt buộc truyền broadcast tới nhiều máy chủ cùng lúc"
      ],
      "ans": 1,
      "explain": "Truy vấn và phản hồi DNS thường rất nhỏ (gọn trong 1 datagram), dùng UDP giúp tránh tốn 1 RTT bắt tay thiết lập và đóng kết nối TCP; nếu mất gói ứng dụng chỉ việc gửi lại truy vấn. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Khi thực hiện lệnh 'nslookup www.vnn.vn', kết quả chính trả về là gì?",
      "options": [
        "Địa chỉ IP của tên miền www.vnn.vn",
        "Địa chỉ của tất cả máy trạm trong mạng",
        "Địa chỉ MAC của máy chủ",
        "Danh sách các cổng đang mở"
      ],
      "ans": 0,
      "explain": "Lệnh nslookup truy vấn hệ thống DNS để phân giải tên miền thành địa chỉ IP tương ứng (ví dụ của www.vnn.vn). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Kiểu truy vấn DNS nào mà khi Name Server cục bộ nhận yêu cầu từ người dùng, nó sẽ tự lần lượt gửi truy vấn đến từng Name Server khác (Root, TLD, Authoritative)?",
      "options": [
        "Truy vấn lặp (iterated query)",
        "Truy vấn đệ quy (recursive query)",
        "Truy vấn đơn giản (simple query)",
        "Truy vấn ngược (reverse query)"
      ],
      "ans": 0,
      "explain": "Trong truy vấn lặp (iterated query), Local DNS Server tự lần lượt hỏi Root, TLD rồi Authoritative Server thay mặt client. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Tập lệnh nào sau đây được dùng khi tương tác trực tiếp với POP3 Server?",
      "options": [
        "USERNAME, PASS, LIST, RETR, QUIT",
        "USERNAME, PASSWORD, LIST, QUIT",
        "USER, PASSWORD, LIST, RETR, QUIT",
        "USER, PASS, LIST, RETR, QUIT"
      ],
      "ans": 3,
      "explain": "Tập lệnh tương tác chuẩn của POP3 gồm USER (tên đăng nhập), PASS (mật khẩu), LIST (liệt kê), RETR (tải thư), DELE (xóa) và QUIT (thoát). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Ưu điểm nổi bật của giao thức IMAP khi so sánh với POP3 là gì?",
      "options": [
        "Đọc được email khi không có mạng mà không cần tải trước",
        "Đòi hỏi ít thời gian kết nối hơn",
        "Giữ thư trên server, hỗ trợ tổ chức thư mục và đồng bộ trạng thái cho người dùng sử dụng nhiều thiết bị khác nhau",
        "Dễ hiện thực hơn rất nhiều"
      ],
      "ans": 2,
      "explain": "IMAP lưu giữ toàn bộ thư trên máy chủ, cho phép tổ chức thư mục và đồng bộ trạng thái đã đọc giữa nhiều thiết bị nên rất phù hợp cho người hay di chuyển. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Trong DNS, loại Resource Record (RR) nào hỗ trợ cơ chế xác định máy chủ quản lý có thẩm quyền (Start of Authority) cho miền?",
      "options": [
        "SOV record",
        "SOS record",
        "SRV record",
        "SOA record"
      ],
      "ans": 3,
      "explain": "Bản ghi SOA (Start of Authority) lưu thông tin quản trị và xác định máy chủ tên miền có thẩm quyền chính cho một vùng (zone) DNS. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Tên miền dạng FQDN (Fully Qualified Domain Name) được hiểu là gì?",
      "options": [
        "Tên DNS đầy đủ (bao gồm cả hostname và domain name)",
        "Tên gọi tắt của máy chủ",
        "Chỉ bao gồm tên HostName",
        "Địa chỉ MAC của Server"
      ],
      "ans": 0,
      "explain": "FQDN (Fully Qualified Domain Name) là tên miền đầy đủ xác định vị trí chính xác của máy chủ trong cây phân cấp DNS (gồm hostname + domain name). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Trong hệ thống cơ sở dữ liệu của DNS, bản ghi (Resource Record) loại MX dùng để làm gì?",
      "options": [
        "Phân giải địa chỉ IPv6",
        "Cho dịch vụ chuyển nhận Mail (xác định Mail Server của tên miền)",
        "Dùng để định tuyến gói tin IP",
        "Dùng cho dịch vụ FTP"
      ],
      "ans": 1,
      "explain": "Bản ghi MX (Mail Exchanger) trong DNS xác định tên miền của máy chủ nhận thư điện tử (Mail Server) cho một tên miền. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Những chức năng nào dưới đây được giao thức POP3 hỗ trợ?",
      "options": [
        "Kiểm chứng (authorization), đọc một thư (retrieving) và xóa một thư",
        "Tìm kiếm từ khóa trong nội dung thư ngay trên server",
        "Tạo và quản lý nhiều thư mục con trên server",
        "Đồng bộ trạng thái đã đọc giữa nhiều thiết bị"
      ],
      "ans": 0,
      "explain": "POP3 chỉ hỗ trợ các thao tác cơ bản: xác thực đăng nhập (authorization), tải thư về (retrieving) và xóa thư (DELE); không hỗ trợ đồng bộ thư mục như IMAP. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Trong hệ thống DNS, bản ghi (Resource Record) loại nào giúp phân giải trực tiếp từ một hostname sang địa chỉ IPv4?",
      "options": [
        "A",
        "NS",
        "MX",
        "CNAME"
      ],
      "ans": 0,
      "explain": "Bản ghi loại A (Address) trong DNS ánh xạ trực tiếp từ một hostname sang địa chỉ IPv4 32-bit (AAAA dùng cho IPv6). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Chọn phát biểu ĐÚNG về hệ thống DNS:",
      "options": [
        "Một Name Server có thể phục vụ nhiều tên miền (Domain Name) khác nhau",
        "Mỗi Name Server chỉ phục vụ cho đúng một tên miền",
        "Tất cả tên miền trên Internet được quản lý bởi một Name Server duy nhất",
        "DNS không sử dụng bộ nhớ đệm (cache)"
      ],
      "ans": 0,
      "explain": "Một DNS Name Server có thể quản lý và phục vụ nhiều tên miền (zone) khác nhau; ngược lại một tên miền cũng thường có nhiều Name Server dự phòng. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Cho một DNS record: 'hcmut-server.hcmut.edu.vn. 86400 IN A 40.17.234.23'. Chọn phát biểu ĐÚNG:",
      "options": [
        "Thời gian sống (TTL) của record này trong cache là 1 ngày (86400 giây)",
        "Địa chỉ IP của www.hcmut.edu.vn là 40.17.234.23",
        "Record trên thuộc kiểu CNAME",
        "Đây là record dùng cho địa chỉ IPv6"
      ],
      "ans": 0,
      "explain": "Trường số 86400 trong DNS record là TTL tính theo giây: 86400 giây = 24 giờ = 1 ngày lưu trong bộ nhớ đệm. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Trong cơ sở dữ liệu của DNS, các Resource Record (RR) được lưu trữ dưới dạng bộ 4 thông số nào?",
      "options": [
        "(name, value, type, ttl)",
        "(value, name, ttl, type)",
        "(value, ttl, name, type)",
        "(ip, mac, port, ttl)"
      ],
      "ans": 0,
      "explain": "Cơ sở dữ liệu phân tán của DNS lưu trữ mỗi Resource Record (RR) dưới dạng bộ 4 thông số: (name, value, type, ttl). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "An dùng trình duyệt Web truy cập webmail để gửi thư cho Bình. Bình dùng phần mềm đọc mail qua giao thức POP3 để tải thư về. Thứ tự giao thức sử dụng từ An -> Mail Server A -> Mail Server B -> Bình là gì?",
      "options": [
        "SMTP -> SMTP -> POP3",
        "HTTP/HTTPS -> SMTP -> POP3",
        "POP3 -> SMTP -> HTTP",
        "HTTP -> POP3 -> SMTP"
      ],
      "ans": 1,
      "explain": "An dùng trình duyệt gửi thư lên Mail Server A qua HTTP/HTTPS; Mail Server A đẩy sang Mail Server B qua SMTP; Bình tải thư về bằng phần mềm dùng POP3. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Khi chạy lệnh 'nslookup thihocky.hcmut.edu.vn', dòng 'Server: wifi-cse.hcmut.edu.vn' và 'Address: 172.28.211.1' ở đầu kết quả cho biết điều gì?",
      "options": [
        "Địa chỉ IP của máy tính đang gõ lệnh",
        "Tên và địa chỉ IP của máy chủ DNS cục bộ đã trả lời câu truy vấn này",
        "Địa chỉ IP của trang web thihocky.hcmut.edu.vn",
        "Địa chỉ MAC của Router"
      ],
      "ans": 1,
      "explain": "Hai dòng đầu Server và Address trong kết quả nslookup hiển thị tên và địa chỉ IP của máy chủ DNS cục bộ (Local DNS) đang trả lời câu truy vấn. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "DNS Server nhận một truy vấn từ DNS client qua UDP datagram và gửi phản hồi qua UDP datagram. Nếu client dùng địa chỉ IP giả mạo Y thay vì địa chỉ thật Z, DNS Server sẽ gửi phản hồi đến địa chỉ nào?",
      "options": [
        "IP Y",
        "DNS Server không gửi được phản hồi vì phát hiện địa chỉ giả mạo",
        "IP Z",
        "DNS Server không phản hồi vì DNS không dùng UDP"
      ],
      "ans": 0,
      "explain": "UDP là giao thức không kết nối và không bắt tay xác thực nguồn, nên DNS server sẽ gửi phản hồi thẳng về địa chỉ IP nguồn ghi trong gói truy vấn là IP giả mạo Y. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[Đề 132] Mô tả nào sau đây KHÔNG đúng đối với giao thức đọc thư IMAP?",
      "options": [
        "Cho phép người dùng tổ chức thư theo thư mục trên máy chủ",
        "Giữ tất cả thư tập trung tại một nơi trên máy chủ",
        "Giữ lại trạng thái người dùng (đã đọc/chưa đọc, thư mục) qua các phiên làm việc",
        "Toàn bộ các bản sao của thư bắt buộc chỉ lưu cục bộ trên nhiều User Agent khác nhau của người dùng"
      ],
      "ans": 3,
      "explain": "IMAP giữ tất cả thư tập trung trên Mail Server và đồng bộ trạng thái giữa các thiết bị, không phải lưu tách rời chỉ trên các User Agent cục bộ. [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "[Đề 1921] Chọn phát biểu SAI khi nói về giao thức SMTP:",
      "options": [
        "Yêu cầu thông điệp ở định dạng ASCII 7-bit",
        "Là một giao thức kéo (Pull protocol)",
        "Chuyển thư từ máy chủ thư này sang máy chủ thư khác",
        "Chịu trách nhiệm truyền tải thư điện tử qua Internet"
      ],
      "ans": 1,
      "explain": "SMTP là giao thức ĐẨY (Push protocol), KHÔNG phải giao thức kéo (Pull protocol như HTTP, POP3 hay IMAP). [Xem Cheatsheet Chương 2, trang 5]"
    },
    {
      "q": "Để xây dựng ứng dụng client-server sử dụng UDP trong Java, class nào được cả client và server sử dụng để tạo socket?",
      "options": [
        "DatagramSocket",
        "ServerSocket",
        "Socket",
        "UDPSocket"
      ],
      "ans": 0,
      "explain": "Trong Java, cả UDP Client và UDP Server đều dùng lớp DatagramSocket để tạo socket gửi/nhận DatagramPacket mà không cần ServerSocket. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "[Đề 2231 / 2121] Multi-Thread (Đa luồng) được sử dụng trong mô hình lập trình Client–Server với mục đích gì?",
      "options": [
        "Để máy khách được phục vụ đồng thời nhiều máy chủ",
        "Để máy khách được phục vụ bởi nhiều máy chủ",
        "Để máy chủ chạy được nhiều ứng dụng mạng khác nhau",
        "Để máy chủ có thể phục vụ đồng thời nhiều máy khách cùng lúc"
      ],
      "ans": 3,
      "explain": "Multi-Thread cho phép Server tạo luồng xử lý riêng cho từng kết nối được accept(), giúp phục vụ đồng thời nhiều Client mà không bị một client chậm làm chặn các client khác. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "[Đề 2121 / 2009] Khi thực thi dòng lệnh Java 'DatagramSocket xsocket = new DatagramSocket(9876);', chương trình sẽ thực hiện điều gì?",
      "options": [
        "Tạo ra một TCP socket ở cổng 9876",
        "Tạo ra một TCP socket ở cổng 6789",
        "Tạo ra một UDP socket ở cổng 9876",
        "Tạo ra một UDP socket ở cổng 6789"
      ],
      "ans": 2,
      "explain": "Lớp DatagramSocket trong Java đại diện cho giao thức UDP; hàm khởi tạo new DatagramSocket(9876) tạo một UDP socket và gắn nó vào cổng cục bộ 9876. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "[Đề 1921] Phương thức nào thường được dùng trong lớp ServerSocket của Java để chờ và chấp nhận kết nối TCP đến từ máy khách?",
      "options": [
        "public OutputStream getOutputStream()",
        "public Socket accept()",
        "public synchronized void close()",
        "public void connect()"
      ],
      "ans": 1,
      "explain": "Trong lập trình TCP Socket Java, ServerSocket gọi phương thức accept() để chờ kết nối từ client và trả về đối tượng Socket mới phục vụ phiên trao đổi đó. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "[Đề 1921] Trong lập trình Socket, máy khách (Client) bắt buộc phải biết thông tin gì trước khi khởi tạo giao tiếp với máy chủ (Server)?",
      "options": [
        "Chỉ địa chỉ IP của Server",
        "Chỉ số cổng (Port number) của Server",
        "Cả địa chỉ IP của Server lẫn số cổng (Port number)",
        "Chỉ địa chỉ IP của chính nó"
      ],
      "ans": 2,
      "explain": "Để kết nối tới tiến trình máy chủ, Client bắt buộc phải biết cả Địa chỉ IP của Server lẫn Số cổng (Port number) mà dịch vụ Server đang lắng nghe. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "[Đề 1921] Địa chỉ IP được máy chủ DHCP cấp phát động cho máy khách (client) có hiệu lực như thế nào?",
      "options": [
        "Trong một khoảng thời gian giới hạn (limited period / lease time)",
        "Trong thời gian vô hạn",
        "Không phụ thuộc vào thời gian",
        "Không có phương án nào đúng"
      ],
      "ans": 0,
      "explain": "Địa chỉ IP do DHCP server cấp phát động cho máy khách chỉ có hiệu lực trong một khoảng thời gian thuê nhất định (limited lease period) và cần gia hạn. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[Đề 1921] MIB (Management Information Base) là tập hợp các nhóm đối tượng quản trị được quản lý bởi giao thức nào?",
      "options": [
        "SMTP",
        "UDP",
        "SNMP",
        "TCP/IP"
      ],
      "ans": 2,
      "explain": "MIB (Management Information Base) là tập hợp các đối tượng quản trị thiết bị mạng được truy vấn và quản lý bởi giao thức SNMP. [Xem Cheatsheet Chương 5, trang 5]"
    }
  ],
  "Chương 3: Tầng Giao vận (Transport Layer)": [
    {
      "q": "Đối với tầng Transport trong mô hình TCP/IP, phát biểu nào sau đây là SAI?",
      "options": [
        "Port dùng để định danh tiến trình kết nối giữa client/server",
        "Port xác định ứng dụng truyền/nhận dữ liệu",
        "Port được dùng cho cả UDP và TCP",
        "Port chỉ có giá trị từ 1 đến 1023"
      ],
      "ans": 3,
      "explain": "Phát biểu D SAI vì số cổng (port number) dài 16 bit, có giá trị từ 0 đến 65535 (khoảng 0–1023 chỉ là các cổng hệ thống Well-known ports). [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Hai trình duyệt Chrome và Firefox trên cùng một máy tính cùng gửi yêu cầu đến https://www.google.com tại cùng thời điểm. Máy chủ Web phân biệt hai kết nối này dựa vào đâu?",
      "options": [
        "Dựa vào địa chỉ MAC của máy tính",
        "Dựa vào cổng nguồn (source port) khác nhau mà mỗi trình duyệt sử dụng khi tạo socket",
        "Máy chủ không phân biệt được",
        "Dựa vào địa chỉ IP đích"
      ],
      "ans": 1,
      "explain": "TCP định danh mỗi kết nối bằng bộ 4-tuple (Src IP, Src Port, Dst IP, Dst Port); hai trình duyệt trên cùng 1 máy có Source Port khác nhau nên server phân biệt được. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Tầng vận chuyển (Transport Layer) được hiện thực chủ yếu ở đâu?",
      "options": [
        "Trên các Switch tầng 2",
        "Trên các Router lõi mạng",
        "Trên các thiết bị đầu cuối (Host / Máy tính của người dùng và Server)",
        "Trên cáp truyền dẫn"
      ],
      "ans": 2,
      "explain": "Tầng Giao vận (Transport Layer) chỉ được hiện thực tại các thiết bị đầu cuối (Host/Server), không chạy trên router lõi hay switch tầng 2. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Cơ chế tách kênh (demultiplexing) ở giao thức không kết nối (UDP) xác định socket nhận dựa trên thông tin nào?",
      "options": [
        "Địa chỉ IP nguồn và cổng nguồn",
        "Chỉ cổng nguồn",
        "Địa chỉ IP đích và cổng đích (Destination IP, Destination Port)",
        "Bốn thông số (Source IP, Source Port, Dest IP, Dest Port)"
      ],
      "ans": 2,
      "explain": "Tách kênh ở giao thức không kết nối UDP chỉ dựa vào cặp 2 thông số: Địa chỉ IP đích và Cổng đích (Destination IP, Destination Port). [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Chức năng chính của các giao thức ở tầng Vận chuyển (Transport Layer) là gì?",
      "options": [
        "Kiểm soát việc truyền dữ liệu logic giữa hai tiến trình (processes) chạy trên các máy tính khác nhau",
        "Tìm đường đi ngắn nhất qua các router",
        "Truyền bit qua môi trường vật lý",
        "Chuyển đổi địa chỉ IP sang MAC"
      ],
      "ans": 0,
      "explain": "Tầng Giao vận cung cấp kênh giao tiếp logic giữa các tiến trình ứng dụng (process-to-process) chạy trên những máy tính khác nhau. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Cơ chế demultiplexing trong giao thức hướng kết nối (TCP) xử lý các gói tin đến như thế nào?",
      "options": [
        "Hai gói có IP nguồn và cổng nguồn khác nhau sẽ được chuyển đến cùng một socket",
        "Hai gói tin có IP nguồn hoặc cổng nguồn khác nhau sẽ được chuyển hướng đến hai socket riêng biệt (vì TCP xác định bởi bộ 4-tuple)",
        "Chỉ dựa vào cổng đích 80 để phân loại",
        "Loại bỏ các gói từ cùng một IP"
      ],
      "ans": 1,
      "explain": "TCP demultiplexing dựa vào bộ 4-tuple (Src IP, Src Port, Dst IP, Dst Port), do đó hai gói khác IP nguồn hoặc cổng nguồn sẽ được đưa vào hai socket riêng biệt. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[Đề 2231] Việc bảo đảm nào sau đây CÓ THỂ được cung cấp bởi lớp Vận chuyển (Transport) mà không cần sự hỗ trợ từ mô hình dịch vụ của giao thức lớp Mạng bên dưới?",
      "options": [
        "Bảo đảm về thời gian giao nhận (Timing guarantee)",
        "Bảo đảm về băng thông tối thiểu (Throughput guarantee)",
        "Bảo đảm về độ trễ tối đa (Delay bound)",
        "Bảo đảm dữ liệu được giao nhận đáng tin cậy (Reliable data transfer)"
      ],
      "ans": 3,
      "explain": "Lớp Transport có thể tự cung cấp truyền dữ liệu tin cậy (nhờ ACK, checksum, timer, retransmission) trên nền tầng mạng IP không tin cậy; ngược lại, băng thông và độ trễ phụ thuộc hoàn toàn vào mạng lõi IP bên dưới. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[Đề 2231] Trong TCP/IP, sự đảm bảo về băng thông tối thiểu và độ trễ tối đa được hiện thực như thế nào?",
      "options": [
        "Phía gửi bắt đầu bằng Slow Start rồi tăng tốc để đảm bảo băng thông",
        "Cấp cho mỗi kết nối một phần băng thông cố định trên router",
        "Nếu timeout xảy ra thì TCP tự động đảm bảo độ trễ nhỏ",
        "KHÔNG được hỗ trợ vì bị ràng buộc bởi mô hình dịch vụ best-effort của giao thức IP tầng mạng bên dưới"
      ],
      "ans": 3,
      "explain": "TCP chạy trên tầng mạng IP kiểu best-effort nên KHÔNG cung cấp bất kỳ cam kết nào về băng thông tối thiểu hay giới hạn độ trễ tối đa. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "[Đề 1921 / 0132 v2] Dựa vào sơ đồ tách kênh TCP bên dưới, hãy cho biết giá trị cổng nguồn/đích và IP nguồn/đích trong gói tin trả về từ Web server B đến Web client host A:",
      "image": "./images/extracted/Final-Exam-Questions-and-Answers-1921/images/image9.png",
      "options": [
        "Source port: 80, Source IP: B; Destination port: 26145, Destination IP: A",
        "Source port: 26145, Source IP: A; Destination port: 80, Destination IP: B",
        "Source port: 80, Source IP: A; Destination port: 26145, Destination IP: B",
        "Source port: 80, Source IP: C; Destination port: 7532, Destination IP: B"
      ],
      "ans": 0,
      "explain": "Ở chiều đi từ Host A tới Server B: Src IP=A, Src Port=26145, Dst IP=B, Dst Port=80. Khi Server B gửi phản hồi về Host A, các cặp nguồn–đích đảo ngược lại: Src IP=B, Src Port=80, Dst IP=A, Dst Port=26145. [Xem Cheatsheet Chương 3, trang 1]"
    },
    {
      "q": "Trong gói tin UDP (UDP segment), trường thông tin dùng để xác định tiến trình nhận (Destination Port) nằm ở vị trí nào trong header?",
      "options": [
        "Byte 1 và 2",
        "Byte 3 và 4",
        "Byte 5 và 6",
        "Byte 7 và 8"
      ],
      "ans": 1,
      "explain": "Header UDP dài 8 byte theo thứ tự: Byte 1–2 (Source Port), Byte 3–4 (Destination Port), Byte 5–6 (Length), Byte 7–8 (Checksum). [Xem Cheatsheet Chương 3, trang 1–2]"
    },
    {
      "q": "[Đề 2231] Trong TCP/IP, sự đảm bảo về truyền dữ liệu tin cậy (Reliable Data Transfer) được hiện thực bởi cơ chế nào?",
      "options": [
        "Sử dụng bộ đếm giờ (Timer) để gửi lại khi hết giờ và gói tin xác nhận (ACK) cho dữ liệu đã nhận",
        "So trùng giữa cửa sổ nhận với không gian bộ đệm trống",
        "Chỉ dựa vào các bước bắt tay thiết lập và đóng kết nối",
        "Chỉ dựa vào giai đoạn khởi đầu chậm (Slow Start)"
      ],
      "ans": 0,
      "explain": "Truyền dữ liệu tin cậy trong TCP được xây dựng trên nền tảng số thứ tự, gói xác nhận ACK (tích lũy) và bộ định thời Timer để phát hiện mất gói và truyền lại. [Xem Cheatsheet Chương 3, trang 1–4]"
    },
    {
      "q": "[Đề HK252] Với các ứng dụng thời gian thực như thoại qua Internet, việc mất một lượng nhỏ dữ liệu vẫn chấp nhận được nhưng độ trễ phải thấp. Giao thức tầng Vận chuyển nào thích hợp nhất?",
      "options": [
        "TCP.",
        "SCTP.",
        "UDP.",
        "SMTP."
      ],
      "ans": 2,
      "explain": "Ứng dụng thời gian thực (VoIP) nhạy cảm với độ trễ và chịu mất ít gói nên phù hợp nhất với giao thức UDP. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[Đề HK252] UDP không cài đặt bất kỳ cơ chế điều khiển tắc nghẽn nào. Hệ quả tiềm ẩn của đặc điểm này đối với mạng là gì?",
      "options": [
        "Luồng UDP có thể chiếm dụng băng thông đường truyền và ép các kết nối TCP phải liên tục giảm tốc độ, khiến tình trạng tắc nghẽn trầm trọng hơn",
        "Tầng Mạng sẽ tự động kích hoạt cơ chế điều khiển luồng thay cho UDP",
        "Các router buộc phải chuyển toàn bộ lưu lượng UDP sang TCP trước khi chuyển tiếp",
        "TCP sẽ tự động tăng cửa sổ tắc nghẽn để bù phần băng thông bị UDP chiếm"
      ],
      "ans": 0,
      "explain": "Khi mạng nghẽn, các kết nối TCP tự hạ cửa sổ cwnd theo cơ chế kiểm soát tắc nghẽn, còn luồng UDP vẫn phát với tốc độ không đổi nên chèn ép băng thông TCP và làm nghẽn nặng thêm. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[Đề HK252] Một lập trình viên xây dựng ứng dụng máy chủ trên nền UDP và cần biết địa chỉ IP cùng số cổng của máy khách để gửi phản hồi. Thông tin này được lấy bằng cách nào?",
      "options": [
        "Máy chủ phải thiết lập kết nối trước bằng connect() rồi mới đọc địa chỉ nguồn",
        "Hàm nhận dữ liệu recvfrom() trả về địa chỉ nguồn (IP và port) kèm theo dữ liệu của mỗi datagram",
        "Địa chỉ nguồn bắt buộc phải nhúng thủ công trong phần dữ liệu ứng dụng",
        "Máy chủ tra cứu địa chỉ nguồn thông qua truy vấn DNS ngược"
      ],
      "ans": 1,
      "explain": "Trong lập trình UDP socket, hàm nhận dữ liệu như recvfrom() (hoặc DatagramPacket.getAddress()/getPort() trong Java) tự động trả về IP nguồn và cổng nguồn đi kèm mỗi datagram nhận được. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[Đề HK252] Ngoài chức năng ghép kênh và tách kênh (multiplexing/demultiplexing), UDP còn cung cấp thêm dịch vụ nào cho tầng Ứng dụng?",
      "options": [
        "Bảo đảm các datagram đến đích đúng thứ tự đã gửi",
        "Kiểm tra lỗi trên datagram bằng trường checksum",
        "Truyền lại những datagram bị mất trên đường truyền",
        "Điều tiết tốc độ gửi theo khả năng tiếp nhận của bên nhận"
      ],
      "ans": 1,
      "explain": "UDP là giao thức tối giản chỉ cung cấp 2 dịch vụ trên nền IP: ghép/tách kênh theo số cổng và kiểm tra lỗi cơ bản bằng trường Checksum. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "Cho hai đoạn tin TCP và UDP có cùng kích thước tổng. Lượng dữ liệu ứng dụng (payload) mang bởi gói UDP nhiều hơn gói TCP ít nhất là bao nhiêu byte?",
      "options": [
        "4 bytes",
        "8 bytes",
        "12 bytes",
        "16 bytes"
      ],
      "ans": 2,
      "explain": "Header UDP cố định 8 byte, còn header TCP tối thiểu 20 byte; vì vậy với cùng tổng kích thước, UDP chở được nhiều hơn TCP ít nhất 20 - 8 = 12 byte dữ liệu. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "Một UDP header có giá trị hệ thập lục phân (Hexa) là: CB84 000D 001C 001C. Giá trị của cổng đích (Destination Port) và tổng chiều dài gói UDP lần lượt là bao nhiêu?",
      "options": [
        "Port 13 và 28 bytes",
        "Port 52100 và 28 bytes",
        "Port 13 và 18 bytes",
        "Port 84 và 10 bytes"
      ],
      "ans": 0,
      "explain": "Tách header hex thành 4 trường 16-bit: CB84 (SrcPort=52100), 000D (DstPort=13), 001C (Length=28 bytes), 001C (Checksum). [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "Trường dữ liệu nào xuất hiện trong cả Header của UDP và Header của TCP?",
      "options": [
        "Số thứ tự (Sequence number)",
        "Số xác nhận (ACK number)",
        "Cửa sổ nhận (Receive window)",
        "Cổng nguồn, Cổng đích và Checksum"
      ],
      "ans": 3,
      "explain": "Ba trường duy nhất xuất hiện ở cả UDP header và TCP header là: Cổng nguồn (Source Port), Cổng đích (Destination Port) và Checksum. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[Đề 0132 DE] Một UDP header ở dạng thập lục phân (Hex) là CB84000D001C001C. Giá trị của cổng nguồn (Source Port) là bao nhiêu?",
      "options": [
        "8400",
        "84",
        "52100",
        "3201"
      ],
      "ans": 2,
      "explain": "2 byte đầu (4 ký tự hex đầu) là Source Port: CB84_16 = 12×16^3 + 11×16^2 + 8×16 + 4 = 49152 + 2816 + 128 + 4 = 52100. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "[Đề 1921] Biểu thức nào sau đây tính ĐÚNG chiều dài của gói UDP (UDP length) được đóng gói trong một gói IPv4 không phân mảnh?",
      "options": [
        "UDP length = Tổng chiều dài IP (IP total length) - Chiều dài header IP",
        "UDP length = UDP length - Chiều dài header UDP",
        "UDP length = Tổng chiều dài IP + Chiều dài header IP",
        "UDP length = UDP length + Chiều dài header UDP"
      ],
      "ans": 0,
      "explain": "Gói UDP nằm gọn trong phần payload của gói IPv4 nên tổng chiều dài UDP datagram = IP Total Length - IP Header Length. [Xem Cheatsheet Chương 3, trang 2]"
    },
    {
      "q": "Chiến lược truyền tin tin cậy Selective Repeat (SR) có đặc điểm gì?",
      "options": [
        "Cài đặt đơn giản hơn Go-Back-N",
        "Hiệu suất tốt khi kênh truyền có tỷ lệ lỗi cao và yêu cầu phía nhận phải lưu tạm (buffer) các gói tin đến không đúng thứ tự",
        "Yêu cầu truyền lại toàn bộ cửa sổ khi mất 1 gói",
        "Không cần sử dụng bộ định thời (timer)"
      ],
      "ans": 1,
      "explain": "Selective Repeat (SR) chỉ truyền lại đúng gói bị mất/hỏng và yêu cầu phía nhận lưu đệm (buffer) các gói đến sai thứ tự, nên hiệu quả cao khi đường truyền nhiều lỗi. [Xem Cheatsheet Chương 3, trang 3]"
    },
    {
      "q": "[Đề 2231] Khi một thực thể TCP gửi gói SYNACK segment với trường Acknowledgement Number = 100, điều này có nghĩa là gì?",
      "options": [
        "Gói dữ liệu nó gửi đi bắt đầu bằng byte thứ 100",
        "Byte dữ liệu đầu tiên trong dòng dữ liệu sẽ gửi đi có số thứ tự 100",
        "Nó sẽ gửi từ byte thứ 100 và bỏ qua các byte trước",
        "Nó hy vọng nhận được dữ liệu bắt đầu bằng byte có số thứ tự 100"
      ],
      "ans": 3,
      "explain": "Trong TCP, Acknowledgement Number luôn mang ý nghĩa là số thứ tự của byte KẾ TIẾP mà bên gửi gói ACK đang mong đợi nhận từ phía đối diện (next byte expected). [Xem Cheatsheet Chương 3, trang 3]"
    },
    {
      "q": "[Đề 1921] Trong Go-Back-N, khi hết giờ (timeout) nhiều gói tin phải gửi lại kể cả những gói đã tới đích an toàn. Ngược lại, trong Selective Repeat (SR), bên gửi chỉ gửi lại những gói nào?",
      "options": [
        "Các gói không bị mất",
        "Chỉ những gói bị mất hoặc bị hỏng",
        "Tất cả các gói tính từ đầu kết nối",
        "Tất cả các gói trong toàn bộ bộ đệm"
      ],
      "ans": 1,
      "explain": "Trong Selective Repeat (SR), mỗi gói chưa ACK có bộ định thời riêng nên khi hết giờ bên gửi CHỈ truyền lại đúng gói bị mất hoặc hỏng đó. [Xem Cheatsheet Chương 3, trang 3]"
    },
    {
      "q": "[Đề HK252] TCP sử dụng một bộ định thời truyền lại duy nhất và nhân đôi khoảng thời gian chờ sau mỗi lần hết hạn (Exponential Backoff). Mục đích chính của cơ chế này là gì?",
      "options": [
        "Đo lường chính xác độ trễ lan truyền của đường truyền",
        "Bảo đảm mọi segment đều được truyền lại đúng một lần duy nhất",
        "Giãn dần nhịp truyền lại khi nghi ngờ mạng đang tắc nghẽn, tránh làm tình trạng tắc nghẽn thêm nghiêm trọng",
        "Đồng bộ hóa bộ định thời giữa bên gửi và bên nhận"
      ],
      "ans": 2,
      "explain": "Mỗi lần timeout xảy ra thường là dấu hiệu mạng đang tắc nghẽn; việc nhân đôi TimeoutInterval (Exponential Backoff) giúp giãn nhịp truyền lại để giảm tải cho mạng đang nghẽn. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[Đề HK251] Đặc điểm của giao thức TCP khi sử dụng cơ chế Selective Acknowledgment (SACK) là gì?",
      "options": [
        "Khi mất một gói, bên gửi phải truyền lại toàn bộ các gói được gửi sau đó",
        "Bên nhận bỏ qua mọi gói đến ngoài thứ tự",
        "Chỉ những gói bị mất mới được truyền lại",
        "Không sử dụng ACK để xác nhận dữ liệu"
      ],
      "ans": 2,
      "explain": "TCP SACK cho phép bên nhận thông báo chính xác các khối dữ liệu không liên tiếp đã nhận thành công, giúp bên gửi chỉ cần truyền lại đúng các segment bị mất thay vì gửi lại cả cửa sổ. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Gói dữ liệu TCP có thông tin cờ: 'Flags: 0x011 (FIN, ACK)'. Phát biểu nào sau đây đúng?",
      "options": [
        "Đây là gói dữ liệu thiết lập kết nối TCP",
        "Đây là gói dữ liệu trong quá trình đóng (kết thúc) kết nối TCP",
        "Đây là gói dữ liệu đồng bộ hóa đồng hồ",
        "Không có câu nào đúng"
      ],
      "ans": 1,
      "explain": "Cờ 0x011 bật bit FIN và ACK (FIN-ACK), được sử dụng khi một bên yêu cầu đóng/kết thúc chiều gửi dữ liệu của kết nối TCP. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Trong định dạng gói tin TCP, cặp ánh xạ nào giữa Trường dữ liệu và Tính năng tương ứng là ĐÚNG?",
      "options": [
        "FIN flag - Kiểm soát tắc nghẽn",
        "CWR flag - Đóng kết nối",
        "Receive window - Kiểm soát luồng (Flow control)",
        "Checksum - Thiết lập kết nối"
      ],
      "ans": 2,
      "explain": "Trường Receive Window (rwnd) trong TCP header dùng để bên nhận quảng bá dung lượng bộ đệm còn trống phục vụ điều khiển luồng (Flow control). [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Một ứng dụng tạo ra thông điệp 60 bytes, được đóng gói vào TCP segment rồi đặt vào IPv4 datagram (không có trường Options). Trong IP datagram cuối cùng, dữ liệu thực của ứng dụng chiếm bao nhiêu phần trăm?",
      "options": [
        "20%",
        "40%",
        "60%",
        "80%"
      ],
      "ans": 2,
      "explain": "Tổng kích thước IPv4 datagram = 60B dữ liệu + 20B TCP header + 20B IP header = 100B ⇒ Tỷ lệ dữ liệu thật = 60 / 100 = 60%. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Khi gửi một file kích thước L = 65536 bytes (2^16) qua TCP với MSS = 512 bytes, mỗi gói tin bị cộng thêm tổng cộng 56 bytes header các tầng. Tổng số bytes phải truyền trên mạng là bao nhiêu?",
      "options": [
        "65536 bytes",
        "65592 bytes",
        "72704 bytes",
        "70720 bytes"
      ],
      "ans": 2,
      "explain": "Số segment cần gửi = 65536 / 512 = 128 đoạn. Mỗi đoạn thêm 56B header ⇒ Tổng số byte truyền = 65536 + 128 × 56 = 72.704 bytes. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Làm thế nào TCP bảo vệ phiên truyền thông chống lại cuộc tấn công chiếm quyền điều khiển (TCP Hijacking / Spoofing)?",
      "options": [
        "Mã hóa toàn bộ gói tin bằng AES",
        "Tạo số thứ tự khởi tạo (Initial Sequence Number - ISN) một cách ngẫu nhiên khi bắt tay để kẻ tấn công khó đoán được",
        "Không sử dụng số thứ tự",
        "Sử dụng địa chỉ MAC thay cho IP"
      ],
      "ans": 1,
      "explain": "TCP chọn số thứ tự khởi tạo (ISN) ngẫu nhiên thay vì bắt đầu cố định từ 0 để kẻ tấn công khó đoán được chuỗi Seq/ACK nhằm chiếm quyền phiên (TCP Hijacking). [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Trên một giao diện mạng Ethernet chuẩn có MTU mặc định là 1500 bytes, nếu sử dụng IPv4 (header 20 bytes) và TCP (header 20 bytes) thì kích thước dữ liệu tối đa MSS (Maximum Segment Size) thường là bao nhiêu?",
      "options": [
        "1500 bytes",
        "1480 bytes",
        "1460 bytes",
        "1400 bytes"
      ],
      "ans": 2,
      "explain": "Với MTU Ethernet chuẩn 1500B, trừ 20B IPv4 header và 20B TCP header ta thu được MSS = 1500 - 20 - 20 = 1460 bytes. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "[Đề 132 / 2009] Chọn phát biểu ĐÚNG về số thứ tự SEQ (Sequence Number) trong một kết nối TCP:",
      "options": [
        "Giá trị lớn nhất của số thứ tự là 2^32 - 1 (và có thể quay vòng về 0 để truyền tệp lớn hơn)",
        "Hai chiều gửi và nhận bắt buộc dùng chung một dãy số thứ tự giống hệt nhau",
        "Số thứ tự luôn luôn bắt đầu từ 0 khi thiết lập kết nối",
        "Số thứ tự của bên này luôn phụ thuộc vào bên kia"
      ],
      "ans": 0,
      "explain": "Trường Sequence Number của TCP dài 32 bit nên có giá trị từ 0 đến 2^32 - 1; mỗi chiều chọn ISN ngẫu nhiên độc lập và quay vòng modulo 2^32 khi truyền dữ liệu lớn. [Xem Cheatsheet Chương 3, trang 4]"
    },
    {
      "q": "Sử dụng Wireshark bắt được gói TCP: 'Src Port: 80, Dst Port: 60025, Seq: 1, Ack: 644, Len: 0'. Số thứ tự (Seq) của byte cuối cùng mà ứng dụng ở cổng 80 đã nhận được thành công là bao nhiêu?",
      "options": [
        "0",
        "1",
        "643",
        "644"
      ],
      "ans": 2,
      "explain": "Trường Ack = 644 nghĩa là cổng 80 đang mong đợi nhận byte số 644 tiếp theo, tức nó đã nhận thành công liên tiếp tới byte cuối cùng là 644 - 1 = 643. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Gói dữ liệu TCP có thông tin cờ: 'Flags: 0x012 (SYN, ACK)'. Phát biểu nào sau đây đúng?",
      "options": [
        "Đây là gói dữ liệu trong quá trình thiết lập kết nối TCP (bắt tay 3 bước)",
        "Đây là gói dữ liệu trong quá trình đóng kết nối TCP",
        "Đây là gói dữ liệu báo lỗi kết nối",
        "Không có câu nào đúng"
      ],
      "ans": 0,
      "explain": "Cờ 0x012 tương ứng bật hai bit SYN và ACK (SYN-ACK), là gói thứ 2 do Server gửi lại trong quá trình bắt tay 3 bước thiết lập kết nối TCP. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Giả sử máy A gửi cho máy B 8 bytes dữ liệu trong 1 segment có sequence number là 92. Giá trị acknowledgement (ACK number) mà máy B sẽ gửi lại cho A sau khi nhận thành công là bao nhiêu?",
      "options": [
        "92",
        "99",
        "100",
        "101"
      ],
      "ans": 2,
      "explain": "Máy B nhận đủ 8 byte bắt đầu từ byte 92 (gồm các byte 92..99), nên số ACK báo byte kế tiếp mong đợi là 92 + 8 = 100. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Phát biểu nào sau đây đúng cho giao thức UDP?",
      "options": [
        "Là giao thức hướng kết nối",
        "Có cơ chế kiểm soát tắc nghẽn phức tạp",
        "Đảm bảo lưu lượng tối thiểu",
        "Đơn giản, không thiết lập kết nối và không giữ thông tin trạng thái kết nối (stateless) ở người gửi và nhận"
      ],
      "ans": 3,
      "explain": "UDP là giao thức không kết nối, đơn giản, không thiết lập bắt tay và không lưu thông tin trạng thái kết nối (stateless) ở hai đầu. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Sự bất lợi (chi phí) của TCP so với giao thức UDP là gì?",
      "options": [
        "Mất mát dữ liệu thường xuyên xảy ra",
        "Tầng ứng dụng phải tự sắp xếp thứ tự gói tin",
        "Các gói tin xác nhận (ACK), bắt tay 3 bước và header lớn (20 bytes) làm tăng chi phí truyền tải và độ trễ",
        "Không hỗ trợ truyền file lớn"
      ],
      "ans": 2,
      "explain": "Để đảm bảo tin cậy, TCP phải chịu thêm chi phí (overhead) của bắt tay 3 bước, header lớn tối thiểu 20 byte và các gói xác nhận ACK/truyền lại. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Giả sử có 2 segment TCP gửi liên tiếp từ A đến B với số thứ tự (Sequence number) lần lượt là 90 và 110. Kích thước phần dữ liệu (payload) của gói tin thứ nhất là bao nhiêu?",
      "options": [
        "20 bytes",
        "21 bytes",
        "110 bytes",
        "90 bytes"
      ],
      "ans": 0,
      "explain": "Sequence Number là số thứ tự byte đầu của mỗi segment; hai đoạn liên tiếp có Seq 90 và 110 nên đoạn thứ nhất chứa 110 - 90 = 20 bytes dữ liệu. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Gói tin TCP đầu tiên từ máy khách gửi đi để yêu cầu thiết lập kết nối sẽ có giá trị các cờ (Flags) như thế nào?",
      "options": [
        "RST=1, SYN=1",
        "ACK=1, SYN=1",
        "ACK=0, SYN=1",
        "FIN=1, SYN=0"
      ],
      "ans": 2,
      "explain": "Gói đầu tiên trong bắt tay 3 bước TCP do Client gửi đi chỉ bật cờ SYN (SYN=1, ACK=0) để yêu cầu thiết lập kết nối. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Với giao thức TCP, tính từ khi bắt đầu thiết lập kết nối, sau ít nhất bao nhiêu gói tin điều khiển được trao đổi giữa bên gửi và bên nhận thì bên gửi có thể bắt đầu gửi kèm dữ liệu ứng dụng?",
      "options": [
        "0",
        "1",
        "2 (Sau gói SYN và SYN-ACK, gói thứ 3 là ACK có thể mang theo dữ liệu)",
        "4"
      ],
      "ans": 2,
      "explain": "Trong bắt tay 3 bước TCP: sau 2 gói điều khiển đầu (SYN và SYN-ACK), gói thứ 3 (ACK từ Client) đã có thể mang kèm dữ liệu ứng dụng. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Host A gửi 2 TCP segment liên tiếp cho B có SEQ là 100 và 110. Gói thứ nhất (SEQ=100) bị mất, nhưng gói thứ 2 (SEQ=110) đến được B. Giá trị ACK mà host B gửi trả về cho A khi nhận gói thứ 2 là bao nhiêu?",
      "options": [
        "100",
        "101",
        "110",
        "111"
      ],
      "ans": 0,
      "explain": "TCP dùng ACK tích lũy báo byte kế tiếp mong đợi; khi gói 1 (Seq=100) bị mất và gói 2 (Seq=110) tới, B vẫn đang chờ byte 100 nên trả ACK = 100. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "Cho SampleRTT mới đo được là 106 ms, alpha = 0.125 và EstimatedRTT trước đó là 100 ms. Giá trị EstimatedRTT mới được tính theo công thức EWMA là bao nhiêu?",
      "options": [
        "120,99 ms",
        "100,75 ms",
        "106,00 ms",
        "103,15 ms"
      ],
      "ans": 1,
      "explain": "Áp dụng công thức EWMA: EstimatedRTT_new = (1 - 0.125)×100 + 0.125×106 = 87.5 + 13.25 = 100.75 ms. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "[Đề 1921] Trong giao thức TCP, trường thông tin nào trong header cho phép bên gửi phát hiện các phân đoạn (segments) bị mất và thực hiện khôi phục dữ liệu?",
      "options": [
        "Số thứ tự (Sequence number)",
        "Số xác nhận (Acknowledgment number)",
        "Cửa sổ nhận (Receive window)",
        "Độ dài header (Header length)"
      ],
      "ans": 1,
      "explain": "Nhờ trường Acknowledgment number (ACK tích lũy báo byte kế tiếp mong đợi), bên gửi phát hiện gói bị mất khi không nhận được ACK mới (hết giờ Timeout) hoặc nhận 3 Duplicate ACKs cùng một giá trị để truyền lại. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "[Đề 2121] Quan sát gói tin TCP bắt bằng Wireshark như hình bên dưới. Chọn phát biểu ĐÚNG:",
      "image": "./images/extracted/Made_2121_HK2_2122_Ca_u-ho_i-thi_Đa_p-a_n/images/image15.png",
      "options": [
        "Địa chỉ IP của máy nhận gói tin là 172.28.13.99, máy gửi là 74.125.128.83",
        "Gói tin được gửi trên cổng nguồn 443 của máy 172.28.13.99",
        "Máy gửi dùng TCP, máy nhận dùng UDP",
        "Máy có địa chỉ IP 172.28.13.99 đã nhận được byte có số thứ tự 2860 được gửi từ máy 74.125.128.83"
      ],
      "ans": 3,
      "explain": "Trong hình: Src = 172.28.13.99 (cổng 3847) gửi tới Dst = 74.125.128.83 (cổng 443) với Acknowledgement number = 2861. Điều này có nghĩa máy 172.28.13.99 đang chờ byte 2861, tức đã nhận thành công tới byte 2860 từ 74.125.128.83. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "[Đề 0132 v2] Host B đã nhận đủ byte 0–126 từ Host A. Sau đó A gửi liên tiếp 2 TCP segment dài 80 byte và 40 byte (segment 1 có Seq=127, cổng nguồn 3033, cổng đích 80). Nếu Host B nhận được segment thứ 2 TRƯỚC segment thứ 1 thì segment 2 có thông tin gì và ACK B trả về là bao nhiêu?",
      "options": [
        "Segment 2 có Seq=207 (port 3033→80); ACK trả về = 127",
        "Segment 2 có Seq=207 (port 80→3033); ACK trả về = 207",
        "Segment 2 có Seq=247 (port 3033→80); ACK trả về = 247",
        "Segment 2 có Seq=128 (port 3033→80); ACK trả về = 167"
      ],
      "ans": 0,
      "explain": "Segment 1 dài 80B (byte 127..206) nên Segment 2 bắt đầu tại Seq = 127 + 80 = 207 (cùng chiều 3033→80). Khi Segment 2 đến trước, B vẫn thiếu từ byte 127 nên ACK trả về vẫn là 127. [Xem Cheatsheet Chương 3, trang 5]"
    },
    {
      "q": "[Đề 0132 v2] Cho 3 giá trị SampleRTT liên tiếp là 106 ms, 120 ms, 140 ms. Với α = 0,125 và EstimatedRTT ban đầu = 100 ms, giá trị EstimatedRTT sau lần cập nhật thứ 3 gần nhất với kết quả nào?",
      "options": [
        "106,71 ms",
        "105,45 ms",
        "107,67 ms (chính xác 107,76 ms)",
        "103,15 ms"
      ],
      "ans": 2,
      "explain": "E1 = 0,875×100 + 0,125×106 = 100,75 ms; E2 = 0,875×100,75 + 0,125×120 = 103,156 ms; E3 = 0,875×103,156 + 0,125×140 = 107,76 ms (chọn phương án gần đúng nhất C. 107,67 ms). [Lưu ý: File PDF Đề 0132 v2 Câu 22 bôi đậm nhầm A (106,71 ms).] [Xem Cheatsheet Chương 3, trang 5–6]"
    },
    {
      "q": "[Đề 0132 v2] Giả sử có 2 giá trị SampleRTT lần lượt là 106 ms và 120 ms. Biết α = 0,125, β = 0,25 và EstimatedRTT, DevRTT ban đầu lần lượt là 100 ms và 5 ms. Giá trị DevRTT của lần sau cùng gần nhất với đáp án nào?",
      "options": [
        "8 ms",
        "5 ms",
        "0,12 ms",
        "10 ms"
      ],
      "ans": 0,
      "explain": "Lần 1 (S1=106): E1 = 0,875×100 + 0,125×106 = 100,75 ms ⇒ V1 = 0,75×5 + 0,25×|106 - 100,75| = 5,0625 ms. Lần 2 (S2=120): E2 = 0,875×100,75 + 0,125×120 = 103,156 ms ⇒ V2 = 0,75×5,0625 + 0,25×|120 - 103,156| ≈ 8,01 ms (chọn 8 ms). [Xem Cheatsheet Chương 3, trang 5–6]"
    },
    {
      "q": "[Đề HK252] Bên gửi chạy TCP Reno nhận được ba ACK trùng lặp liên tiếp cho cùng một byte. Cửa sổ tắc nghẽn sẽ được xử lý ra sao?",
      "options": [
        "Đặt về 1 MSS.",
        "Giữ nguyên như trước đó.",
        "Giảm còn một nửa giá trị hiện tại.",
        "Tăng lên gấp đôi."
      ],
      "ans": 2,
      "explain": "Trong TCP Reno, khi nhận 3 ACK trùng lặp (Fast Retransmit), cửa sổ tắc nghẽn giảm còn một nửa (về ssthresh = cwnd/2) thay vì hạ về 1 MSS như timeout. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "[Đề HK251] Khi TCP đồng thời vận hành kiểm soát tắc nghẽn (cwnd) và kiểm soát luồng (rwnd), cửa sổ gửi hiệu dụng (effective window) giới hạn lượng dữ liệu chưa được ACK được xác định bằng biểu thức nào?",
      "options": [
        "cwnd + rwnd",
        "min(cwnd, rwnd)",
        "max(cwnd, rwnd)",
        "(cwnd + rwnd) / 2"
      ],
      "ans": 1,
      "explain": "Lượng dữ liệu đang truyền chưa nhận ACK phải thỏa mãn đồng thời cả hai giới hạn: LastByteSent - LastByteAcked ≤ min(cwnd, rwnd). [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "Ở giai đoạn Bắt đầu chậm (Slow Start) trong kiểm soát tắc nghẽn TCP thì cửa sổ tắc nghẽn (CongWin / cwnd) thay đổi như thế nào?",
      "options": [
        "Gán bằng giá trị cố định không đổi",
        "Khởi tạo bằng 1 MSS và tăng thêm 1 MSS sau mỗi ACK nhận được (tức tăng gấp đôi sau mỗi RTT)",
        "Giảm đi một nửa sau mỗi RTT",
        "Do tầng ứng dụng tự quy định"
      ],
      "ans": 1,
      "explain": "Trong giai đoạn Slow Start, cwnd khởi đầu bằng 1 MSS và tăng thêm 1 MSS cho mỗi ACK mới nhận được (tương đương tăng gấp đôi sau mỗi RTT). [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "Chọn phát biểu ĐÚNG liên quan đến cơ chế xử lý tắc nghẽn của TCP Tahoe:",
      "options": [
        "Khi có sự kiện mất gói (cả Timeout hoặc 3 Duplicate ACKs) thì luôn thiết lập kích thước cwnd về bằng 1 MSS và vào lại Slow Start",
        "Khi mất gói thì chỉ giảm một nửa cwnd",
        "Không sử dụng giai đoạn Slow Start",
        "Tăng cwnd theo hàm bậc ba"
      ],
      "ans": 0,
      "explain": "TCP Tahoe xử lý mọi sự kiện mất gói (cả Timeout lẫn 3 Duplicate ACKs) bằng cách hạ thẳng cwnd về 1 MSS và chạy lại Slow Start. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "Trong giao thức TCP, thông số TimeoutInterval được chọn thường có giá trị như thế nào?",
      "options": [
        "Nhỏ hơn Round Trip Time (RTT)",
        "Bằng đúng SampleRTT",
        "Lớn hơn EstimatedRTT một khoảng an toàn (TimeoutInterval = EstimatedRTT + 4*DevRTT)",
        "Cố định bằng 10 giây"
      ],
      "ans": 2,
      "explain": "TimeoutInterval = EstimatedRTT + 4 × DevRTT, luôn được chọn lớn hơn EstimatedRTT một biên an toàn để tránh truyền lại sớm không cần thiết. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "Cơ chế kiểm soát tắc nghẽn của TCP thường được mô tả bằng thuật ngữ viết tắt nào?",
      "options": [
        "FIFO",
        "AIMD (Additive-Increase, Multiplicative-Decrease: Tăng cộng, Giảm nhân)",
        "CSMA/CD",
        "OSPF"
      ],
      "ans": 1,
      "explain": "Kiểm soát tắc nghẽn TCP vận hành theo nguyên lý AIMD (Additive-Increase, Multiplicative-Decrease): tăng tuyến tính khi ổn định và giảm một nửa khi mất gói. [Xem Cheatsheet Chương 3, trang 6]"
    },
    {
      "q": "Lệnh nào trên Windows/Linux dùng để hiển thị tất cả các kết nối TCP đang hoạt động, các cổng đang lắng nghe và trạng thái của chúng?",
      "options": [
        "ping",
        "tracert",
        "netstat",
        "nslookup"
      ],
      "ans": 2,
      "explain": "Lệnh netstat hiển thị các kết nối TCP/UDP đang hoạt động, cổng lắng nghe và trạng thái phiên mạng trên Windows và Linux. [Xem Cheatsheet Chương 3, trang 7]"
    },
    {
      "q": "Một đường truyền tốc độ 10 Mbps chỉ có một kết nối TCP, segment dài 1500 bytes và RTT là 150 ms. Với file truyền rất lớn và bộ đệm nhận lớn hơn congestion window, kích thước cửa sổ tối đa có thể bằng bao nhiêu lần kích thước segment?",
      "options": [
        "125",
        "100",
        "150",
        "10"
      ],
      "ans": 0,
      "explain": "Tính tích băng thông–độ trễ (BDP): 10 Mbps × 0.15 s = 1.500.000 bits = 187.500 bytes. Chia cho 1500 bytes/segment ⇒ 187.500 / 1500 = 125 segments. [Xem Cheatsheet Chương 3, trang 7]"
    },
    {
      "q": "Một TCP server cần duy trì bao nhiêu socket để có thể hỗ trợ đồng thời N kết nối từ N client khác nhau (bao gồm cả welcoming socket)?",
      "options": [
        "1",
        "N",
        "N + 1",
        "2N"
      ],
      "ans": 2,
      "explain": "Một TCP Server cần 1 welcoming socket để lắng nghe kết nối mới cộng thêm N connection socket riêng cho N client đang kết nối, tổng cộng N + 1 socket. [Xem Cheatsheet Chương 2, trang 6]"
    },
    {
      "q": "Một máy chủ TCP thực thi lệnh ServerSocket.accept() đúng 1 lần, phục vụ client vừa kết nối rồi đóng cả client socket lẫn server socket. Trong một lần chạy, máy chủ này phục vụ được tối đa bao nhiêu client?",
      "options": [
        "2 clients",
        "1 client",
        "Không giới hạn số lượng client",
        "0 client"
      ],
      "ans": 1,
      "explain": "Vì accept() chỉ được gọi duy nhất 1 lần rồi đóng cả client socket lẫn server socket nên chương trình chỉ phục vụ được tối đa 1 client trong mỗi lần chạy. [Xem Cheatsheet Chương 2, trang 6]"
    }
  ],
  "Chương 4: Tầng Mạng - Mặt phẳng dữ liệu (Data Plane)": [
    {
      "q": "[Đề HK252] Khi một gói tin đi vào router, router đối chiếu thông tin trong header của gói tin với nội dung của một cấu trúc dữ liệu để quyết định cổng ra. Cấu trúc dữ liệu đó là gì?",
      "options": [
        "Bảng chuyển tiếp (forwarding table)",
        "Bảng ARP",
        "Bảng trạng thái kết nối TCP",
        "Bộ đệm hàng đợi ở cổng vào"
      ],
      "ans": 0,
      "explain": "Router đối chiếu header gói tin với Bảng chuyển tiếp (Forwarding Table / FIB) để quyết định cổng ra. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[Đề HK251] Trong các thiết bị mạng (như router Cisco), quá trình chuyển tiếp (forwarding) gói tin tại router có điểm khác biệt cơ bản nào so với host?",
      "options": [
        "Router forwarding bằng phần mềm, host forwarding bằng phần cứng",
        "Cả router và host đều chỉ forwarding bằng phần mềm",
        "Router chuyên dụng (Cisco) thường forwarding bằng phần cứng (hardware/TCAM), còn host thực hiện bằng phần mềm (software)",
        "Cả router và host đều forwarding bằng phần cứng chuyên dụng"
      ],
      "ans": 2,
      "explain": "Để đạt tốc độ chuyển mạch đường dây (line-rate), router chuyên dụng thực hiện tra cứu và chuyển tiếp bằng phần cứng (ASIC/TCAM), trong khi host xử lý gói tin bằng phần mềm trong nhân hệ điều hành. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[Đề HK251] Trong định cỡ bộ đệm (buffer sizing) tại cổng ra router: quy tắc kinh điển là B = RTT × C; tuy nhiên khi có N luồng TCP độc lập chạy song song, kích thước bộ đệm khuyến nghị thay đổi thành bao nhiêu?",
      "options": [
        "N × RTT × C",
        "RTT × C / √N",
        "RTT × C / N",
        "Không thay đổi"
      ],
      "ans": 1,
      "explain": "Theo nghiên cứu định cỡ bộ đệm router (Slide Ch.4), khi có N luồng TCP độc lập chạy đồng thời, kích thước bộ đệm khuyến nghị giảm đi theo căn bậc hai số luồng: B = RTT × C / √N. [Xem Cheatsheet Chương 4, trang 1–2]"
    },
    {
      "q": "[Đề 0132 v2] Host A kết nối với Host B thông qua 3 Router trung gian (bỏ qua phân mảnh). Gói tin IP từ A đến B đi qua bao nhiêu giao diện mạng (network interfaces) và sử dụng bao nhiêu bảng chuyển tiếp (forwarding tables)?",
      "options": [
        "8 interfaces và 3 forwarding tables",
        "6 interfaces và 3 forwarding tables",
        "8 interfaces và 4 forwarding tables",
        "4 interfaces và 2 forwarding tables"
      ],
      "ans": 0,
      "explain": "Qua k = 3 router có 2k + 2 = 2(3) + 2 = 8 giao diện mạng IP (1 ở A, 2 ở mỗi router, 1 ở B) và tra cứu qua đúng k = 3 bảng chuyển tiếp tại 3 router. [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "[Đề 0132 v2] Cho sơ đồ mạng như hình (H1 vào cổng 1, H2 vào cổng 2 của Router A; cùng gửi đến H3). Yêu cầu gói từ H1→H3 đi ra cổng 3 và từ H2→H3 đi ra cổng 4. Phát biểu nào ĐÚNG?",
      "image": "./images/extracted/HK2-1819_MMT_0132_v2/images/image5.png",
      "options": [
        "Không thể thiết lập trong mạng Datagram chỉ tra IP đích, nhưng CÓ THỂ thiết lập trong mạng Mạch ảo (Virtual Circuit) theo cặp (cổng vào, VC# vào)",
        "Dễ dàng thiết lập trong mạng Datagram chỉ dựa vào IP đích H3",
        "Cả mạng Datagram lẫn Virtual Circuit đều không thiết lập được",
        "Chỉ thiết lập được bằng giao thức ARP"
      ],
      "ans": 0,
      "explain": "Trong mạng Datagram chỉ tra cứu IP đích H3, hai luồng cùng đích sẽ cho cùng một ngõ ra nên không tách được. Trong mạng Virtual Circuit, Router A đối chiếu (Incoming Interface, Incoming VC#) để ánh xạ (1,12)→(3,22) và (2,23)→(4,18). [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "Dạng hàng đợi (Queueing discipline) nào trong bộ định tuyến đảm bảo rằng tất cả các gói tin được truyền đi theo đúng thứ tự mà chúng đến?",
      "options": [
        "FIFO (First-In-First-Out)",
        "Priority Queuing",
        "Round Robin (RR)",
        "Weighted Fair Queueing (WFQ)"
      ],
      "ans": 0,
      "explain": "Hàng đợi FIFO (First-In-First-Out) luôn phục vụ và phát gói tin ra cổng theo đúng thứ tự thời gian chúng đến hàng đợi. [Xem Cheatsheet Chương 4, trang 2]"
    },
    {
      "q": "Chức năng của thành phần Switching Fabric (Khung chuyển mạch) bên trong một Router là gì?",
      "options": [
        "Mã hóa và giải mã lưu lượng",
        "Kết nối các cổng đầu vào (input ports) với các cổng đầu ra (output ports) để chuyển gói tin qua lại bên trong router",
        "Quản lý bảng ARP",
        "Cấp phát địa chỉ IP cho máy trạm"
      ],
      "ans": 1,
      "explain": "Switching Fabric (khung chuyển mạch) là cấu trúc nội bộ kết nối và vận chuyển gói tin từ các cổng đầu vào sang đúng cổng đầu ra bên trong router. [Xem Cheatsheet Chương 4, trang 2]"
    },
    {
      "q": "Tại sao bộ nhớ TCAM (Ternary Content Addressable Memory) lại được sử dụng phổ biến trong các Router tốc độ cao?",
      "options": [
        "Vì giá thành rất rẻ",
        "Vì TCAM cho phép tra cứu địa chỉ theo cơ chế Longest Prefix Matching chỉ trong một chu kỳ xung nhịp (1 clock cycle) bất kể kích thước bảng định tuyến",
        "Vì TCAM dùng để lưu trữ hệ điều hành",
        "Vì TCAM thay thế được cáp quang"
      ],
      "ans": 1,
      "explain": "Bộ nhớ TCAM (Ternary Content Addressable Memory) cho phép so khớp song song tất cả các tiền tố (Longest Prefix Matching) chỉ trong 1 chu kỳ xung nhịp. [Xem Cheatsheet Chương 4, trang 2]"
    },
    {
      "q": "Hiện tượng chặn đầu hàng HOL (Head-of-the-line blocking) tại Router xảy ra ở đâu và như thế nào?",
      "options": [
        "Xảy ra tại hàng đợi cổng vào (Input port queue) khi một gói tin ở đầu hàng đợi bị chặn (do cổng ra đang bận), làm toàn bộ các gói tin phía sau nó trong cùng hàng đợi không thể tiến lên mặc dù cổng ra của chúng đang rảnh",
        "Xảy ra trên dây cáp mạng",
        "Xảy ra tại máy tính người dùng",
        "Xảy ra khi gói tin bị lỗi Checksum"
      ],
      "ans": 0,
      "explain": "HOL Blocking trong router xảy ra tại hàng đợi đầu vào (input queue): gói đầu hàng bị kẹt cổng ra làm chặn toàn bộ gói phía sau dù cổng ra của các gói sau đang rảnh. [Xem Cheatsheet Chương 4, trang 2]"
    },
    {
      "q": "[Đề 2009] Một máy tính nối mạng 6 Mbps được điều tiết bằng Token Bucket có tốc độ nạp token 1 Mbps và đang đầy sẵn 8 Mbits. Máy có thể phát liên tục ở tốc độ đỉnh 6 Mbps trong tối đa bao lâu?",
      "options": [
        "1,6 giây",
        "4/3 giây",
        "8/7 giây",
        "8 giây"
      ],
      "ans": 0,
      "explain": "Áp dụng công thức Token Bucket: t_max = b / (R - r) = 8 / (6 - 1) = 8 / 5 = 1,6 giây. [Xem Cheatsheet Chương 4, trang 2]"
    },
    {
      "q": "Khi thông điệp truyền qua mạng bị phân mảnh thành nhiều IP datagram, giá trị cờ nào dưới đây chỉ ra đây là mảnh (fragment) CUỐI CÙNG?",
      "options": [
        "MF = 0, Fragment Offset = 0",
        "MF = 0, Fragment Offset = 1024 (lớn hơn 0)",
        "MF = 1, Fragment Offset = 0",
        "MF = 1, Fragment Offset = 1024"
      ],
      "ans": 1,
      "explain": "Mảnh cuối cùng không còn mảnh nào phía sau nên MF = 0, đồng thời vì nằm sau các mảnh trước nên Fragment Offset > 0 (nếu cả hai bằng 0 là gói không bị phân mảnh). [Xem Cheatsheet Chương 4, trang 3]"
    },
    {
      "q": "Trong header của một gói tin IPv4, trường thông tin nào sau đây KHÔNG tồn tại?",
      "options": [
        "Địa chỉ IP nguồn (Source IP address)",
        "Địa chỉ IP đích (Destination IP address)",
        "Số thứ tự gói tin (Sequence number)",
        "Header Checksum"
      ],
      "ans": 2,
      "explain": "IPv4 Header không có trường Sequence Number (đó là trường của TCP); IPv4 chỉ có Identification để ghép các mảnh phân mảnh. [Xem Cheatsheet Chương 4, trang 3]"
    },
    {
      "q": "Giả sử một gói tin ở tầng Mạng có kích thước tổng 3000 bytes (gồm 20 bytes IP header) đi vào liên kết có MTU là 1500 bytes. Gói tin sẽ bị phân mảnh thành bao nhiêu gói tin nhỏ hơn?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "ans": 1,
      "explain": "Dữ liệu gốc = 3000 - 20 = 2980B. Với MTU 1500B, mỗi mảnh chở tối đa 1480B ⇒ cần ⌈2980 / 1480⌉ = 3 mảnh (1480B, 1480B, 20B). [Xem Cheatsheet Chương 4, trang 3]"
    },
    {
      "q": "[Đề 1921] Trường Time-to-Live (TTL) trong phần đầu IPv4 có giá trị bằng 10. Hỏi tối đa có bao nhiêu bộ định tuyến (router) có thể xử lý gói tin này?",
      "options": [
        "11",
        "5",
        "10",
        "9"
      ],
      "ans": 2,
      "explain": "Mỗi router xử lý gói tin sẽ giảm TTL đi 1 và hủy gói nếu TTL về 0. Với TTL ban đầu bằng 10, tối đa 10 router có thể xử lý gói tin này (router thứ 10 giảm về 0 và hủy). [Xem Cheatsheet Chương 4, trang 3]"
    },
    {
      "q": "Bạn hãy cho biết kích thước của mảnh (fragment) cuối cùng (bao gồm cả 20 bytes IP header) và giá trị Offset của nó khi gửi một datagram 2400 bytes (20B header + 2380B data) vào đường truyền có MTU = 700 bytes?",
      "options": [
        "Kích thước 360 bytes, Offset = 255",
        "Kích thước 700 bytes, Offset = 254",
        "Kích thước 340 bytes, Offset = 255",
        "Kích thước 360 bytes, Offset = 240"
      ],
      "ans": 0,
      "explain": "Dữ liệu gốc = 2380B. MTU 700B ⇒ mỗi mảnh đầu chở tối đa 680B (bội của 8). Sau 3 mảnh đầu (3×680 = 2040B), mảnh cuối còn 340B data + 20B header = 360B, Offset = 2040 / 8 = 255. [Xem Cheatsheet Chương 4, trang 3–4]"
    },
    {
      "q": "[Đề 0132 v2] Có bao nhiêu mảnh (fragments) được tạo ra khi gửi IPv4 datagram tổng dài 2600 bytes (header 20B) vào liên kết có MTU = 600 bytes?",
      "options": [
        "5",
        "4",
        "3",
        "2"
      ],
      "ans": 0,
      "explain": "Dữ liệu gốc = 2600 - 20 = 2580B. MTU 600B ⇒ mỗi mảnh đầu chở tối đa 8×⌊(600-20)/8⌋ = 8×72 = 576B. Số mảnh = ⌈2580 / 576⌉ = 5 mảnh. [Xem Cheatsheet Chương 4, trang 3–4]"
    },
    {
      "q": "[Đề 0132 v2] Kích thước tối đa 1 IPv4 datagram (gồm 20B IP header) là 1500 bytes. Cần tối thiểu bao nhiêu datagram để gửi một tệp tin kích thước 5.000.000 bytes?",
      "options": [
        "3425",
        "3334",
        "3379",
        "3340"
      ],
      "ans": 2,
      "explain": "Theo đúng đề bài chỉ trừ 20B IP header: mỗi datagram chở 1500 - 20 = 1480B ⇒ ⌈5.000.000 / 1480⌉ = 3379 datagrams (C). [Lưu ý đáp án đề cũ: File PDF Đề 0132 v2 Câu 41 bôi đậm A (3425) vì bài gốc sách Kurose trừ cả 20B IP + 20B TCP = 40B ⇒ ⌈5.000.000 / 1460⌉ = 3425, nhưng đề Việt dịch sót cụm 20B TCP header — đi thi nhớ đọc kỹ xem đề có nhắc TCP header không!] [Xem Cheatsheet Chương 4, trang 3–4]"
    },
    {
      "q": "[Đề HK251] Một máy tính có cấu hình: IPv4 = 192.19.210.79, Subnet Mask = 255.255.255.0, Default Gateway = 192.19.0.1. Vì hai địa chỉ không cùng subnet nên máy không liên lạc được với gateway. Thay đổi nào phù hợp nhất?",
      "options": [
        "Xóa bỏ default gateway",
        "Đổi IP thành 165.254.210.79",
        "Đổi subnet mask thành 192.19.0.0",
        "Đổi IP thành 192.19.0.79"
      ],
      "ans": 3,
      "explain": "Với mask 255.255.255.0 (/24), Default Gateway 192.19.0.1 thuộc mạng 192.19.0.0/24; do đó đổi IP máy trạm thành 192.19.0.79 giúp máy cùng subnet với gateway. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Thông tin nào sau đây là một địa chỉ IPv4 hợp lệ?",
      "options": [
        "191.255.33.7",
        "208.151.256.0",
        "127.191.233.300",
        "192.168.1.256"
      ],
      "ans": 0,
      "explain": "Mỗi octet của IPv4 phải nằm trong khoảng 0–255; các đáp án B, C, D đều chứa số 256 hoặc 300 không hợp lệ, chỉ 191.255.33.7 hợp lệ. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Địa chỉ IPv4 nào sau đây thuộc cùng một subnet với địa chỉ 192.168.1.28/27?",
      "options": [
        "192.168.1.98",
        "192.168.1.65",
        "192.168.1.40",
        "192.168.1.10"
      ],
      "ans": 3,
      "explain": "Với /27 (bước nhảy 32), khối chứa .28 là 192.168.1.0–192.168.1.31. Trong 4 lựa chọn chỉ có 192.168.1.10 nằm trong khoảng 1–30. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Địa chỉ IPv4 nào sau đây là hợp lệ để gán cho một host thuộc mạng 172.28.2.128/26 (Subnet Mask 255.255.255.192)?",
      "options": [
        "172.28.2.30",
        "172.28.2.126",
        "172.28.2.190",
        "172.28.2.240"
      ],
      "ans": 2,
      "explain": "Mạng 172.28.2.128/26 (bước nhảy 64) có dải địa chỉ 172.28.2.128–172.28.2.191, host hợp lệ từ .129 đến .190 ⇒ chọn 172.28.2.190. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Địa chỉ IPv4 nào sau đây KHÔNG thể dùng để gán cho một host thuộc mạng 10.0.64.0/18?",
      "options": [
        "10.0.129.1",
        "10.0.126.0",
        "10.0.94.255",
        "10.0.65.10"
      ],
      "ans": 0,
      "explain": "Mạng 10.0.64.0/18 (mask 255.255.192.0, bước nhảy 64 ở octet 3) phủ từ 10.0.64.0 đến 10.0.127.255. Địa chỉ 10.0.129.1 nằm ngoài mạng này. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một bộ định tuyến có bảng CIDR: [135.46.56.0/22 -> Int 0], [135.46.60.0/22 -> Int 1], [192.53.40.0/23 -> Router 1], [Default -> Router 2]. Gói tin có đích 135.46.63.10 sẽ đi ra đâu?",
      "options": [
        "Interface 0",
        "Interface 1",
        "Router 1",
        "Router 2"
      ],
      "ans": 1,
      "explain": "135.46.60.0/22 có bước nhảy 4 ở octet 3 nên phủ 135.46.60.0–135.46.63.255; đích 135.46.63.10 khớp dòng này và đi ra Interface 1. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Theo mô hình địa chỉ IP phân lớp (Classful), địa chỉ nào sau đây thuộc lớp C?",
      "options": [
        "227.12.14.87",
        "193.14.56.22",
        "14.23.120.8",
        "150.5.15.111"
      ],
      "ans": 1,
      "explain": "Theo phân lớp Classful: Class C có octet đầu từ 192 đến 223, do đó 193.14.56.22 thuộc Class C (227=Class D, 14=Class A, 150=Class B). [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Cho một địa chỉ host 110.23.120.14/20. Địa chỉ mạng (Network Address) và địa chỉ quảng bá (Broadcast) của subnet chứa địa chỉ này lần lượt là:",
      "options": [
        "110.23.120.0/20 và 110.23.120.255/20",
        "110.23.112.0/20 và 110.23.127.255/20",
        "110.23.120.14/20 và 110.23.120.255/20",
        "110.23.127.0/20 và 110.23.127.14/20"
      ],
      "ans": 1,
      "explain": "Tiền tố /20 có mask 255.255.240.0, bước nhảy 16 ở octet 3. Các bội kẹp 120 là 112 và 128 ⇒ Network = 110.23.112.0/20, Broadcast = 110.23.127.255/20. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một mạng con lớp C mượn 5 bit để chia Subnet thì Subnet Mask sẽ là bao nhiêu?",
      "options": [
        "255.255.224.0",
        "255.255.255.192",
        "255.255.255.248",
        "255.255.255.128"
      ],
      "ans": 2,
      "explain": "Mạng lớp C mặc định /24, mượn thêm 5 bit thành /29. Octet cuối có 5 bit 1 = 128+64+32+16+8 = 248 ⇒ Mask 255.255.255.248. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Địa chỉ IP nào sau đây là địa chỉ riêng (Private IP) không được định tuyến trực tiếp trên mạng Internet công cộng?",
      "options": [
        "126.0.0.1",
        "192.168.98.20",
        "201.134.1.2",
        "8.8.8.8"
      ],
      "ans": 1,
      "explain": "3 dải Private IPv4 chuẩn là 10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16 ⇒ 192.168.98.20 là địa chỉ riêng. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một mạng lớp C cần chia thành 9 mạng con (subnets) thì cần sử dụng Subnet Mask nào sau đây?",
      "options": [
        "255.255.255.224",
        "255.0.0.255",
        "255.224.255.0",
        "255.255.255.240"
      ],
      "ans": 3,
      "explain": "Để chia thành 9 subnet từ lớp C cần mượn 4 bit (2^4 = 16 ≥ 9) ⇒ tiền tố /28, Subnet Mask 255.255.255.240. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một mạng Class B cần chia mạng con sao cho mỗi Subnet đáp ứng đủ 500 hosts (tiết kiệm địa chỉ nhất). Phải dùng Subnet Mask nào?",
      "options": [
        "255.255.254.0 (11111111.11111111.11111110.00000000)",
        "255.255.255.0",
        "255.255.252.0",
        "255.255.255.192"
      ],
      "ans": 0,
      "explain": "Cần 500 host ⇒ chọn h = 9 bit host (2^9 - 2 = 510 ≥ 500) ⇒ tiền tố /23, Subnet Mask là 255.255.254.0. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một mạng thuộc Class C sử dụng Subnet Mask là 255.255.255.252 (/30). Hỏi có bao nhiêu địa chỉ IP có thể gán cho host trên mỗi Subnet?",
      "options": [
        "0",
        "2",
        "4",
        "6"
      ],
      "ans": 1,
      "explain": "Tiền tố /30 còn 2 bit host ⇒ số địa chỉ gán cho host khả dụng = 2^2 - 2 = 2 địa chỉ. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Cho địa chỉ IP 192.168.25.91/26, số mạng con chia được từ lớp C và số host tối đa của mỗi mạng con lần lượt là:",
      "options": [
        "62 mạng con và 4 host",
        "4 mạng con và 62 host",
        "4 mạng con và 64 host",
        "64 mạng con và 4 host"
      ],
      "ans": 1,
      "explain": "Từ Class C (/24) sang /26 là mượn 2 bit (2^2 = 4 mạng con) và còn 6 bit host (2^6 - 2 = 62 host khả dụng mỗi mạng con). [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Chức năng của Default Gateway trong bảng định tuyến là gì?",
      "options": [
        "Chỉ định địa chỉ IP của trạm kế tiếp (next hop) mà gói dữ liệu sẽ được chuyển tới nếu đích đến không nằm trong mạng cục bộ",
        "Dùng để ấn định tốc độ mặc định cho mạng LAN",
        "Dùng để cấp phát địa chỉ MAC",
        "Là địa chỉ của máy chủ DNS"
      ],
      "ans": 0,
      "explain": "Default Gateway là địa chỉ IP của bộ định tuyến kế tiếp (next hop) mà host/router gửi gói tin tới khi đích không thuộc mạng cục bộ hoặc không khớp tuyến cụ thể nào. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một phòng máy có 40 máy tính cần kết nối thành một mạng LAN. Dải IP nào sau đây vừa đủ đáp ứng và tiết kiệm địa chỉ IP nhất?",
      "options": [
        "192.168.1.0/27",
        "192.168.1.0/28",
        "192.168.1.0/26",
        "192.168.1.0/24"
      ],
      "ans": 2,
      "explain": "Cần 40 máy tính ⇒ phải có ít nhất 6 bit host (2^6 - 2 = 62 ≥ 40; còn /27 chỉ có 30 host không đủ) ⇒ chọn 192.168.1.0/26 tiết kiệm nhất. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Cho bảng chuyển tiếp dùng phương pháp trùng khớp tiền tố dài nhất (Longest Prefix Matching): [11001000 00010111 00011 -> Cổng 0], [11001000 00010111 00011000 -> Cổng 1], [11001000 00010111 00010 -> Cổng 2]. Gói tin có đích '11001000 00010111 00010000 10100001' sẽ ra cổng nào?",
      "options": [
        "Cổng 0",
        "Cổng 1",
        "Cổng 2",
        "Cổng 3"
      ],
      "ans": 2,
      "explain": "Địa chỉ đích bắt đầu bằng '11001000 00010111 00010...' khớp duy nhất với tiền tố dài 21 bit của Cổng 2 (các cổng 0 và 1 yêu cầu bit thứ 21 là 1). [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "Một nhà cung cấp dịch vụ có 4 dải địa chỉ liên tiếp: 200.23.16.0/23, 200.23.18.0/23, 200.23.20.0/23 và 200.23.22.0/23. Nếu sử dụng giải pháp 'gộp tuyến' (route aggregation / supernetting), địa chỉ IP của tuyến gộp là gì?",
      "options": [
        "200.23.16.0/20",
        "200.23.16.0/21",
        "200.23.18.0/23",
        "200.23.22.0/20"
      ],
      "ans": 1,
      "explain": "4 khối /23 liên tiếp từ 16 đến 22 (16 chia hết cho 8) giảm tiền tố đi log2(4) = 2 bit ⇒ tuyến gộp là 200.23.16.0/21. [Lưu ý: File PDF Đề 2121 Câu 29 bôi đậm nhầm A (200.23.16.0/20 — thừa gấp đôi tới 8 khối /23).] [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[Đề 1921] Cổng Ethernet0 của router có địa chỉ IP 172.16.2.1/23. Những địa chỉ nào dưới đây là địa chỉ host hợp lệ trên mạng LAN gắn với cổng này? (i) 172.16.1.100  (ii) 172.16.1.198  (iii) 172.16.2.255  (iv) 172.16.3.0",
      "options": [
        "Chỉ (i)",
        "Chỉ (ii) và (iii)",
        "Chỉ (iii) và (iv)",
        "Chỉ (ii)"
      ],
      "ans": 2,
      "explain": "Mạng 172.16.2.1/23 (bước nhảy 2 ở octet 3) có Network 172.16.2.0 và Broadcast 172.16.3.255 ⇒ mọi địa chỉ từ 172.16.2.1 đến 172.16.3.254 đều là host hợp lệ, gồm cả 172.16.2.255 (iii) và 172.16.3.0 (iv). [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[Đề 1921] Một giao diện trên router có địa chỉ IP 192.168.192.10/29. Tính cả giao diện của router đó, có tối đa bao nhiêu thiết bị (host) được gán địa chỉ IP trên mạng LAN nối với cổng này?",
      "options": [
        "6",
        "8",
        "30",
        "32"
      ],
      "ans": 0,
      "explain": "Tiền tố /29 còn 3 bit host ⇒ tổng số địa chỉ gán được cho các giao diện trên LAN (bao gồm cả cổng router) là 2^3 - 2 = 6 địa chỉ. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[Đề 2231 / 2121] Cho bảng định tuyến CIDR: [196.80.0.0/12 → D], [196.94.16.0/20 → C], [196.96.0.0/12 → B], [196.104.0.0/14 → A]. Hỏi Next Hop nào được chọn nếu địa chỉ IP đích là 196.109.49.46?",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "ans": 1,
      "explain": "Cẩn thận bẫy! 196.104.0.0/14 có bước nhảy 4 ở octet 2 nên chỉ phủ 196.104.0.0–196.107.255.255 (KHÔNG chứa 109!). Còn 196.96.0.0/12 có bước nhảy 16 nên phủ 196.96.0.0–196.111.255.255 ⇒ khớp và chọn B. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[Đề 2121] Có bao nhiêu mạng con (subnets) trong sơ đồ mạng bên dưới?",
      "image": "./images/extracted/Made_2121_HK2_2122_Ca_u-ho_i-thi_Đa_p-a_n/images/image8.png",
      "options": [
        "1",
        "3",
        "6",
        "10"
      ],
      "ans": 2,
      "explain": "Đếm từng vùng kết nối trực tiếp không qua router: có 3 mạng LAN nối với máy tính (223.1.1.0, 223.1.2.0, 223.1.3.0) cộng thêm 3 liên kết điểm–điểm giữa 3 router (223.1.7.0, 223.1.8.0, 223.1.9.0) = 6 subnets. [Xem Cheatsheet Chương 4, trang 4]"
    },
    {
      "q": "[Đề HK252] Khi một máy tính vừa tham gia mạng và chưa có địa chỉ IP hợp lệ, nó gửi gói tin DHCP Discover tới địa chỉ IP đích nào để tìm DHCP Server trong mạng LAN?",
      "options": [
        "192.168.1.1",
        "127.0.0.1",
        "255.255.255.255",
        "224.0.0.1"
      ],
      "ans": 2,
      "explain": "Vì chưa biết địa chỉ IP của DHCP Server, máy trạm đặt địa chỉ IP nguồn 0.0.0.0 và địa chỉ IP đích broadcast cục bộ 255.255.255.255 trong bản tin DHCP Discover. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[Đề HK251] Việc sử dụng kỹ thuật NAT trong mạng Internet thường bị tranh cãi là vi phạm nguyên tắc thiết kế Internet nào?",
      "options": [
        "Store-and-Forward",
        "Flooding",
        "End-to-End Principle (Nguyên tắc đầu-cuối)",
        "Longest Prefix Matching"
      ],
      "ans": 2,
      "explain": "NAT vi phạm End-to-End Principle vì router vốn là thiết bị lớp 3 nhưng lại can thiệp và sửa đổi trường số cổng của tầng 4 (Transport), đồng thời làm host ngoài khó chủ động kết nối tới host bên trong. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Mục đích chính của máy chủ DHCP (DHCP server) là gì?",
      "options": [
        "Lưu trữ email của người dùng",
        "Dịch URLs thành địa chỉ IP",
        "Dịch địa chỉ IP thành địa chỉ MAC",
        "Cấp phát tự động cấu hình IP (IP, Subnet mask, Default gateway, DNS) cho các máy trạm"
      ],
      "ans": 3,
      "explain": "DHCP Server tự động cấp phát cấu hình mạng cho các máy trạm gồm địa chỉ IP, Subnet Mask, Default Gateway và địa chỉ máy chủ DNS. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Chọn phát biểu ĐÚNG về kỹ thuật NAT (Network Address Translation):",
      "options": [
        "NAT chỉ thay đổi địa chỉ MAC của gói tin",
        "NAT hoàn toàn không làm thay đổi IP header",
        "Chức năng chính của NAT là diệt virus",
        "Sau khi được xử lý bởi NAT router, địa chỉ IP và Port trong header của gói dữ liệu sẽ bị thay đổi"
      ],
      "ans": 3,
      "explain": "Khi gói tin đi qua NAT/PAT Router, địa chỉ IP và số cổng (Port) trong header sẽ được chuyển đổi giữa không gian Private LAN và Public WAN. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Một ISP sử dụng NAT cho mạng cục bộ 192.168.1.0/24 và gán IP mặt ngoài cho router là 24.34.223.245. Khi máy trạm trong LAN kết nối ra Web server bên ngoài, dòng nào có thể xuất hiện trong bảng ánh xạ NAT?",
      "options": [
        "(192.168.1.4, 4001) <-> (192.168.1.3, 3545)",
        "(128.119.40.86, 3320) <-> (24.34.223.245, 4002)",
        "(24.34.223.245, 4002) <-> (192.168.1.3, 3345)",
        "(128.119.40.86, 80) <-> (192.168.1.1, 3346)"
      ],
      "ans": 2,
      "explain": "Bảng ánh xạ NAT liên kết giữa cặp (WAN Public IP của router, WAN Port) và cặp (LAN Private IP của máy trạm, LAN Port) ⇒ (24.34.223.245, 4002) <-> (192.168.1.3, 3345). [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Quy trình 4 bước chuẩn cho phép một máy tính tự động xin địa chỉ IP từ DHCP Server khi mới kết nối vào mạng là:",
      "options": [
        "DHCP discover -> DHCP offer -> DHCP request -> DHCP ack",
        "DHCP request -> DHCP ack -> DHCP discover -> DHCP offer",
        "DHCP discover -> DHCP ack -> DHCP request -> DHCP offer",
        "DHCP offer -> DHCP request -> DHCP discover -> DHCP ack"
      ],
      "ans": 0,
      "explain": "Quy trình 4 bước DORA của DHCP theo đúng thứ tự: DHCP Discover (Client broadcast) → DHCP Offer (Server) → DHCP Request (Client) → DHCP ACK (Server). [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Hai kiểu chuyển tiếp (forwarding) có thể được thực hiện tại cổng vào của router là gì?",
      "options": [
        "Chuyển tiếp dựa trên đích đến (Destination-based forwarding - truyền thống) và Chuyển tiếp tổng quát (Generalized forwarding - trong SDN)",
        "Chuyển tiếp nhanh và Chuyển tiếp chậm",
        "Chuyển tiếp TCP và Chuyển tiếp UDP",
        "Chuyển tiếp phần cứng và phần mềm"
      ],
      "ans": 0,
      "explain": "Tại cổng vào của thiết bị mạng có hai mô hình chuyển tiếp: truyền thống dựa trên IP đích (Destination-based) và tổng quát Match-Action nhiều trường trong SDN (Generalized forwarding). [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "Một công ty có 6 văn phòng bán hàng cần mỗi nơi 25 địa chỉ IP và 2 nhà máy cần mỗi nơi 215 địa chỉ IP. Nếu mỗi địa điểm dùng một hoặc nhiều subnet class C riêng và cần dự phòng tăng trưởng 20%, tổng số subnet cần thiết là bao nhiêu?",
      "options": [
        "9",
        "10",
        "11",
        "12"
      ],
      "ans": 1,
      "explain": "Tăng 20%: mỗi văn phòng cần 25×1.2 = 30 IP (1 subnet Class C × 6 = 6); mỗi nhà máy cần 215×1.2 = 258 IP > 254 (cần 2 subnet Class C × 2 = 4) ⇒ tổng cộng 6 + 4 = 10 subnet. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[Đề 0132 v2] Một mạng datagram dùng địa chỉ 8-bit và LPM theo bảng: [00→0], [010→1], [011→2], [10→2], [11→3]. Có bao nhiêu địa chỉ có thể đi qua interface 2?",
      "options": [
        "32",
        "64",
        "96",
        "128"
      ],
      "ans": 2,
      "explain": "Tiền tố 011 (3 bit cố định, còn 5 bit tự do) có 2^5 = 32 địa chỉ; tiền tố 10 (2 bit cố định, còn 6 bit tự do) có 2^6 = 64 địa chỉ ⇒ tổng đi qua interface 2 là 32 + 64 = 96 địa chỉ. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[Đề 2009] Một công ty có 250 máy tính dùng dải 192.168.1.x muốn nối tất cả vào Internet. Giải pháp nào hiệu quả nhất về chi phí?",
      "options": [
        "Chỉ dùng một DHCP server",
        "Không cần đăng ký bất kỳ Public IP nào",
        "Đăng ký 1 địa chỉ Public IP cho thiết bị Internet gateway thực hiện NAT/PAT cho toàn bộ 250 máy",
        "Đăng ký 250 địa chỉ Public IP riêng cho từng máy"
      ],
      "ans": 2,
      "explain": "Chỉ cần thuê duy nhất 1 Public IP đặt trên Internet Gateway chạy NAT/PAT là đủ để toàn bộ 250 máy dùng Private IP 192.168.1.x truy cập Internet với chi phí thấp nhất. [Xem Cheatsheet Chương 4, trang 5]"
    },
    {
      "q": "[Đề HK252] Trong kiến trúc chuyển tiếp hiện đại (SDN), router/switch không chỉ dựa vào địa chỉ đích mà căn cứ đồng thời nhiều trường trong header gói tin để áp dụng hành động tương ứng. Mô hình này được gọi là gì?",
      "options": [
        "Chuyển tiếp dựa trên địa chỉ đích (Destination-based forwarding)",
        "Chuyển tiếp tổng quát / theo lớp (Generalized / Class-based forwarding)",
        "Chuyển tiếp chỉ theo Longest Prefix Matching",
        "Chuyển tiếp FIFO thuần túy"
      ],
      "ans": 1,
      "explain": "Generalized / Class-based forwarding (Match-Action trong OpenFlow/SDN) so khớp đồng thời nhiều trường header (L2/L3/L4) rồi thực hiện các hành động đa dạng (forward, drop, modify, gửi controller). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "Chọn địa chỉ rút gọn đúng chuẩn nhất cho địa chỉ IPv6: 8000:0000:0000:0123:0000:4567:89AB:CDEF",
      "options": [
        "8000::123:0:4567:89AB:CDEF",
        "8::123:0:4567:89AB:CDEF",
        "8000::123::4567:89AB:CDEF",
        "8000:0:0:123::4567:89AB"
      ],
      "ans": 0,
      "explain": "Quy tắc rút gọn IPv6: bỏ số 0 đứng đầu mỗi nhóm và chỉ được dùng :: tối đa 1 lần cho dãy nhóm toàn 0 dài nhất ⇒ 8000::123:0:4567:89AB:CDEF. [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "Cho biết địa chỉ IPv6 nào sau đây là HỢP LỆ?",
      "options": [
        "2001::1685:2123::1428:57ab",
        "2001:99:ab:1:99:2:1:9",
        "2001:1428:57ab:1685:2123:1428:57ab",
        "2001:99:ab:1:99:2:1:9h"
      ],
      "ans": 1,
      "explain": "2001:99:ab:1:99:2:1:9 có đủ 8 nhóm hex hợp lệ. Các phương án khác sai do dùng :: hai lần (A), chỉ có 7 nhóm (C) hoặc chứa ký tự 'h' không phải hex (D). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "Phát biểu nào sau đây là SAI khi nói về IPv6 header?",
      "options": [
        "Độ dài của IPv6 header thay đổi linh hoạt tùy theo kích thước gói tin (tương tự IPv4)",
        "Header của IPv6 có kích thước cố định 40 bytes và ít trường dữ liệu hơn IPv4",
        "Header của IPv6 sử dụng 128 bit cho địa chỉ nguồn và 128 bit cho địa chỉ đích",
        "IPv6 loại bỏ trường Header Checksum để tăng tốc độ xử lý tại router"
      ],
      "ans": 0,
      "explain": "Phát biểu A SAI vì IPv6 header có độ dài cố định đúng 40 bytes (không thay đổi như IPv4; phần mở rộng nếu có nằm ở Extension Headers phía sau). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "Giải pháp 'Tunneling' (Đường hầm) trong quá trình chuyển đổi từ IPv4 sang IPv6 hoạt động như thế nào?",
      "options": [
        "Đào đường cáp quang mới dành riêng cho IPv6",
        "Đóng gói toàn bộ gói tin IPv6 vào trong phần dữ liệu (payload) của gói tin IPv4 khi đi qua vùng mạng chỉ hỗ trợ IPv4",
        "Chuyển đổi địa chỉ IPv6 thành địa chỉ MAC",
        "Xóa bỏ header của IPv6"
      ],
      "ans": 1,
      "explain": "Kỹ thuật Tunneling bọc nguyên vẹn gói tin IPv6 vào phần payload của gói tin IPv4 để đi xuyên qua các vùng mạng trung gian chỉ hỗ trợ IPv4. [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "[Đề 1921] Giả sử hai nút IPv6 muốn trao đổi trực tiếp các gói IPv6 với nhau nhưng lại đi qua các router trung gian chỉ hỗ trợ IPv4. Giải pháp tốt nhất được sử dụng là gì?",
      "options": [
        "Dùng phương pháp chồng giao thức kép (Dual-stack)",
        "Tạo đường hầm (Tunneling)",
        "Không có giải pháp nào",
        "Thay thế toàn bộ hệ thống"
      ],
      "ans": 1,
      "explain": "Khi hai nút IPv6 cần giao tiếp xuyên qua các router chỉ hỗ trợ IPv4 ở giữa, giải pháp tối ưu là Tunneling (đóng gói IPv6 bên trong IPv4). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "[Đề 2121 / 0132 DE] Trong không gian địa chỉ IPv6 có tối đa bao nhiêu địa chỉ IPv6?",
      "options": [
        "2^32",
        "2^128",
        "2^48",
        "2^64"
      ],
      "ans": 1,
      "explain": "Địa chỉ IPv6 có độ dài 128 bit, cung cấp không gian địa chỉ khổng lồ gồm 2^128 địa chỉ (gấp 2^96 lần IPv4 32-bit). [Xem Cheatsheet Chương 4, trang 6]"
    },
    {
      "q": "[Đề 1921] Giao thức IPv6 KHÔNG sử dụng loại địa chỉ nào sau đây?",
      "options": [
        "Broadcast (Quảng bá)",
        "Multicast (Đa hướng)",
        "Anycast (Gửi tới nút gần nhất)",
        "Unicast (Đơn hướng)"
      ],
      "ans": 0,
      "explain": "IPv6 loại bỏ hoàn toàn địa chỉ Broadcast; thay vào đó nó sử dụng Unicast, Multicast và Anycast (các chức năng như tìm láng giềng dùng Multicast qua Neighbor Discovery). [Xem Cheatsheet Chương 4, trang 6]"
    }
  ],
  "Chương 5: Tầng Mạng - Mặt phẳng điều khiển (Control Plane)": [
    {
      "q": "[Đề HK252] Bộ điều khiển trong kiến trúc SDN được mô tả là 'tập trung về mặt logic' (logically centralized). Vì sao mô hình này vẫn đạt được khả năng chịu lỗi và độ sẵn sàng cao?",
      "options": [
        "Vì mỗi router tự lưu một bản sao đầy đủ của bộ điều khiển trong phần cứng",
        "Vì bộ điều khiển chỉ tập trung về mặt logic, còn trên thực tế được hiện thực bằng một cụm máy chủ phân tán, có nhân bản và đồng bộ trạng thái với nhau",
        "Vì toàn bộ điều khiển đặt trên duy nhất một máy chủ vật lý có nguồn dự phòng",
        "Vì bộ điều khiển không lưu bất kỳ trạng thái nào"
      ],
      "ans": 1,
      "explain": "SDN Controller chỉ tập trung về mặt logic (góc nhìn toàn cục duy nhất cho ứng dụng), còn triển khai vật lý là một hệ thống máy chủ phân tán có nhân bản và đồng bộ để chịu lỗi và mở rộng. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[Đề HK252] Xét trên phương diện tài nguyên hệ thống, định tuyến tĩnh (Static Routing) có lợi thế nào so với định tuyến động?",
      "options": [
        "Tự động thích ứng ngay khi một liên kết trong mạng bị đứt",
        "Không cần bất kỳ thao tác cấu hình thủ công nào",
        "Không sinh ra lưu lượng cập nhật định kỳ, tiết kiệm CPU và bộ nhớ của router",
        "Luôn tự động tìm được đường tối ưu khi cấu trúc mạng thay đổi"
      ],
      "ans": 2,
      "explain": "Định tuyến tĩnh không cần chạy thuật toán tìm đường và không phát bản tin cập nhật định kỳ nên tiết kiệm đáng kể băng thông, CPU và bộ nhớ RAM của router. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "Chọn phát biểu đúng về lệnh cấu hình static route trên Router Cisco: 'HQ(config)# ip route 172.28.10.0 255.255.255.0 10.11.12.13'",
      "options": [
        "Router HQ khi nhận gói tin có địa chỉ thuộc mạng đích 172.28.10.0/24 sẽ chuyển tiếp (forward) sang trạm kế tiếp có địa chỉ 10.11.12.13",
        "Thiết lập kết nối vật lý giữa 2 máy",
        "Router HQ khi nhận gói tin đích 10.11.12.13 sẽ đẩy sang mạng 172.28.10.0/24",
        "Cấp phát IP tĩnh cho Router"
      ],
      "ans": 0,
      "explain": "Cú pháp 'ip route <mạng đích> <mask> <next-hop>' cấu hình tuyến tĩnh đẩy mọi gói đến mạng 172.28.10.0/24 sang trạm kế tiếp 10.11.12.13. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "Định tuyến tĩnh (Static Routing) có đặc điểm gì?",
      "options": [
        "Router tự động trao đổi bảng định tuyến với nhau",
        "Phù hợp cho mạng nhỏ cấu trúc đơn giản, nhà quản trị phải tự cấu hình thủ công từng dòng lệnh cho các mạng đích",
        "Tự động cập nhật đường đi mới khi có cáp bị đứt",
        "Sử dụng thuật toán Dijkstra"
      ],
      "ans": 1,
      "explain": "Định tuyến tĩnh (Static Routing) do quản trị viên cấu hình thủ công từng dòng lệnh, phù hợp cho mạng nhỏ có cấu trúc ổn định. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[Đề 1921] Định tuyến mặc định (Default routing) nên được sử dụng trong trường hợp nào?",
      "options": [
        "Trên các mạng cụt (Stub networks) chỉ có duy nhất một lối thoát ra khỏi mạng",
        "Trên các mạng có nhiều hơn một lối thoát",
        "Trên các mạng có ít nhất 5 lối thoát",
        "Trên các mạng có tối đa 5 lối thoát"
      ],
      "ans": 0,
      "explain": "Định tuyến mặc định (Default routing - 0.0.0.0/0) phù hợp nhất cho các mạng cụt (Stub networks) vì chúng chỉ có duy nhất một lối thoát ra ngoài. [Xem Cheatsheet Chương 5, trang 1]"
    },
    {
      "q": "[Đề HK252] Một router chạy giải thuật định tuyến kiểu Link State sẽ dùng giải thuật nào để tính cây đường đi ngắn nhất từ chính nó tới mọi mạng đích?",
      "options": [
        "Bellman-Ford",
        "Dijkstra",
        "Round Robin",
        "Longest Prefix Matching"
      ],
      "ans": 1,
      "explain": "Router chạy giao thức Link State (như OSPF) sử dụng thuật toán Dijkstra để tính cây đường đi ngắn nhất. [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "[Đề HK251] Trong Link State Routing, nếu chi phí liên kết được đặt phụ thuộc vào tải tức thời khiến kết quả đường đi ngắn nhất liên tục đổi qua lại giữa các tuyến, hiện tượng này gọi là gì?",
      "options": [
        "Count-to-infinity",
        "Poisoned reverse",
        "Dao động tuyến (Route oscillation)",
        "Head-of-line blocking"
      ],
      "ans": 2,
      "explain": "Khi chi phí liên kết trong Link State phụ thuộc vào lưu lượng tức thời, các router đồng loạt đổ lưu lượng sang tuyến rẻ rồi tuyến đó lại nghẽn, tạo hiện tượng dao động tuyến (Route oscillation). [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "[Đề HK251] Xét 4 phát biểu về Link State và Distance Vector: (a) Dijkstra yêu cầu mỗi nút biết đầy đủ topology và chi phí mọi liên kết; (b) Trong DV, tin tốt lan nhanh còn tin xấu lan chậm; (c) Poisoned reverse giải quyết triệt để count-to-infinity trong mọi tình huống; (d) Link State có thể gặp dao động tuyến nếu chi phí phụ thuộc tải tức thời. Có bao nhiêu phát biểu ĐÚNG?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Đúng 3 phát biểu là (a), (b), (d). Phát biểu (c) SAI vì Poisoned Reverse chỉ chặn được vòng lặp 2 nút, không giải quyết triệt để vòng lặp có từ 3 nút trở lên. [Xem Cheatsheet Chương 5, trang 2–3]"
    },
    {
      "q": "[Đề 1921 / 0132 v2] Dựa vào đồ thị mạng bên dưới, khi dùng thuật toán Dijkstra, đường đi ngắn nhất từ z đến u là đường nào?",
      "image": "./images/extracted/Final-Exam-Questions-and-Answers-1921/images/image12.png",
      "options": [
        "z → x → v → u",
        "z → y → v → u",
        "z → x → w → u",
        "z → y → t → u"
      ],
      "ans": 0,
      "explain": "So sánh tổng chi phí: z→x→v→u = 8 + 3 + 3 = 14 (nhỏ nhất!); z→x→w→u = 8+6+3 = 17; z→y→t→u = 12+7+2 = 21; z→y→v→u = 12+8+3 = 23. [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "[Đề 1921] Kết quả tính toán đường đi ngắn nhất của thuật toán Dijkstra trong OSPF được dùng để điền vào bảng nào?",
      "options": [
        "Bảng cấu trúc mạng (Topology table)",
        "Bảng định tuyến (Routing table)",
        "Bảng láng giềng (Neighbor table)",
        "Bảng kề cận (Adjacency table)"
      ],
      "ans": 1,
      "explain": "Thuật toán Dijkstra tính cây đường đi ngắn nhất từ cơ sở dữ liệu trạng thái liên kết (LSDB) để điền các tuyến tối ưu vào Bảng định tuyến (Routing table). [Xem Cheatsheet Chương 5, trang 2]"
    },
    {
      "q": "Giao thức định tuyến RIP (Routing Information Protocol) sử dụng giải thuật nào?",
      "options": [
        "Distance Vector (Vector khoảng cách)",
        "Link State (Trạng thái liên kết)",
        "Cả Distance Vector và Link State",
        "Path Vector"
      ],
      "ans": 0,
      "explain": "RIP (Routing Information Protocol) sử dụng thuật toán định tuyến Vector khoảng cách (Distance Vector / Bellman-Ford) với chi phí tính bằng số bước nhảy. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "Sử dụng giải thuật Distance Vector. Router C nhận được các vector khoảng cách tới (A,B,C,D,E,F) từ các láng giềng: B là (5,0,8,12,6,2), D là (16,12,6,0,9,10) và F là (7,6,3,9,4,0). Chi phí đo trực tiếp từ C đến B, D, F lần lượt là 6, 3, 5. Sau khi cập nhật, độ trễ ngắn nhất từ C đến E là bao nhiêu và đi qua đâu?",
      "options": [
        "12 - đi qua B",
        "12 - đi qua D",
        "9 - đi qua F (vì d(C,F) + d(F,E) = 5 + 4 = 9)",
        "7 - đi qua F"
      ],
      "ans": 2,
      "explain": "Áp dụng Bellman-Ford tới E: qua B = 6+6 = 12; qua D = 3+9 = 12; qua F = 5+4 = 9 ⇒ chi phí nhỏ nhất là 9, đi qua F. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "Router sử dụng giải thuật định tuyến Distance Vector (DV) khác với Link State (LS) ở điểm cơ bản nào?",
      "options": [
        "Router DV hiểu biết toàn bộ sơ đồ tổng thể (topology) của mạng",
        "Router DV tính toán đường đi tối ưu dựa trên thông tin khoảng cách được gửi đến từ các routers lân cận (hàng xóm trực tiếp)",
        "Router DV sử dụng thuật toán Dijkstra",
        "Router DV quảng bá thông tin cho tất cả các router trong mạng"
      ],
      "ans": 1,
      "explain": "Khác với Link State (biết toàn bộ topology), router Distance Vector chỉ tính đường đi tối ưu dựa trên các vector khoảng cách nhận từ láng giềng trực tiếp. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[Đề 1921] Kỹ thuật Route Poisoning (Đầu độc tuyến) trong định tuyến là gì?",
      "options": [
        "Gửi ngược giao thức định tuyến vừa nhận về router để dừng cập nhật định kỳ",
        "Thông tin nhận từ một router không được gửi ngược lại chính router đó",
        "Ngăn các bản tin cập nhật định kỳ khôi phục tuyến vừa hoạt động lại",
        "Router gán ngay chi phí (metric) bằng vô cùng cho một liên kết vừa bị đứt/hỏng"
      ],
      "ans": 3,
      "explain": "Route poisoning là kỹ thuật chống vòng lặp trong DV/RIP bằng cách gán ngay chi phí bằng vô cùng (16 trong RIP) cho liên kết vừa bị đứt rồi quảng bá ra. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[Đề 1921] Trong giao thức OSPF, giao thức con nào được dùng để tự động phát hiện các router láng giềng (neighbor routers)?",
      "options": [
        "Giao thức trạng thái liên kết (Link state protocol)",
        "Giao thức sửa lỗi (Error-correction protocol)",
        "RIP",
        "Giao thức Hello (Hello protocol)"
      ],
      "ans": 3,
      "explain": "OSPF sử dụng giao thức Hello (gửi bản tin Hello định kỳ) để tự động phát hiện, thiết lập và duy trì quan hệ láng giềng với các router kề nhau. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[Đề 2121] Trong giải thuật Distance Vector cho 3 nút X, Y, Z: tại thời điểm xét, vector của X là (0, 2, 7) (cũng là chi phí trực tiếp tới Y, Z). X nhận được vector từ Y là (2, 0, 1) và từ Z là (7, 1, 0). Vector mới của X sau cập nhật là:",
      "options": [
        "(0, 8, 7)",
        "(0, 2, 3)",
        "(0, 8, 3)",
        "(0, 2, 7)"
      ],
      "ans": 1,
      "explain": "Áp dụng Bellman-Ford: D_X(Y) = min(2, 7+1) = 2; D_X(Z) = min(7, c(X,Y)+D_Y(Z)) = min(7, 2+1) = 3 ⇒ Vector mới của X là (0, 2, 3). [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[Đề 2009] Cho mạng chuỗi E–A–B dùng Distance Vector (trọng số mỗi cạnh = 1). Nếu đường link E–A bị sự cố đứt, vấn đề gì có thể xảy ra?",
      "image": "./images/extracted/2009/images/image3.jpeg",
      "options": [
        "A và B cập nhật tức thì và không bao giờ lỗi",
        "A biết sự cố nhưng B không bao giờ nhận được cập nhật",
        "Routing loop xảy ra trong mọi trường hợp kể cả có Poisoned Reverse",
        "Routing loop (count-to-infinity) xảy ra giữa A và B nếu B gửi bảng định tuyến cũ cho A trước khi A kịp báo hỏng link A–E (khi không dùng Poisoned Reverse)"
      ],
      "ans": 3,
      "explain": "Khi link E–A hỏng, nếu B gửi quảng bá tuyến cũ tới E (chi phí 2) cho A trước khi A báo tin hỏng, A sẽ tưởng đi qua B tốn 1+2=3 rồi báo lại B, gây ra vòng lặp định tuyến count-to-infinity. [Xem Cheatsheet Chương 5, trang 3]"
    },
    {
      "q": "[Đề HK252] Trong tiến trình chọn tuyến của BGP khi nhận được nhiều tuyến tới cùng đích, thuộc tính nào được so sánh ĐẦU TIÊN, và nếu vẫn hòa thì xét tiếp thuộc tính nào?",
      "options": [
        "Xét NEXT-HOP trước, sau đó xét Router-ID",
        "Xét LOCAL-PREF đầu tiên, sau đó xét độ dài AS-PATH ngắn nhất",
        "Xét độ dài AS-PATH đầu tiên, sau đó xét LOCAL-PREF",
        "Xét MED đầu tiên, sau đó xét số hiệu cổng TCP"
      ],
      "ans": 1,
      "explain": "Thứ tự ưu tiên chọn tuyến BGP chuẩn: 1. LOCAL-PREF lớn nhất (chính sách) → 2. AS-PATH ngắn nhất → 3. Hot-potato routing (chi phí nội bộ tới NEXT-HOP nhỏ nhất) → 4. Router-ID nhỏ nhất. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề HK252] Giao thức định tuyến OSPF cho phép xác thực các bản tin trao đổi giữa các router láng giềng để chống giả mạo tuyến. Hàm băm nào thường được nhắc tới cho mục đích xác thực này?",
      "options": [
        "CRC-32",
        "MD5",
        "RSA",
        "AES"
      ],
      "ans": 1,
      "explain": "Theo Slide Chương 5, OSPF hỗ trợ xác thực bản tin giữa các router láng giềng bằng mật khẩu đơn giản hoặc hàm băm mật mã MD5 (ngăn kẻ tấn công chèn LSA giả). [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Trong các giải thuật định tuyến quảng bá (Broadcast routing), giải pháp nào dưới đây được sử dụng để kiểm soát việc gửi gói tin tràn ngập nhằm tránh vòng lặp mà không cần xây dựng cây khung trước?",
      "options": [
        "Count-to-infinity",
        "Reverse Path Forwarding (RPF)",
        "Pure Flooding",
        "Bellman-Ford"
      ],
      "ans": 1,
      "explain": "Reverse Path Forwarding (RPF) kiểm soát broadcast bằng cách chỉ chuyển tiếp gói khi nó đến từ cổng thuộc đường ngắn nhất quay về nguồn, tránh vòng lặp hiệu quả. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Giả sử hệ thống mạng gồm 3 hệ thống tự trị AS1, AS2, AS3. Trong nội bộ AS dùng OSPF. Giữa các AS kết nối bằng BGP (eBGP và iBGP). Làm sao một router nằm sâu bên trong AS1 biết được đường đi đến một mạng đích x nằm ở AS3?",
      "options": [
        "Nhờ thông tin quảng bá qua eBGP",
        "Nhờ thông tin phân phối lại qua iBGP (Internal BGP)",
        "Nhờ giao thức OSPF tự tìm ra ngoài AS",
        "Nhờ giao thức ARP"
      ],
      "ans": 1,
      "explain": "Router biên của AS1 học tiền tố x từ AS2 qua eBGP, sau đó phổ biến tuyến này vào cho các router nằm sâu bên trong AS1 thông qua phiên iBGP. [Lưu ý đáp án đề cũ: Hình vẽ riêng của Đề 2231 Câu 6 lại đặt AS1a ở vị trí router biên nối trực tiếp AS2a nên đề 2231 chọn A (eBGP) — đi thi phải nhìn kỹ hình xem router hỏi có nối thẳng AS khác không!] [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Phát biểu nào sau đây ĐÚNG khi đề cập đến các router nằm trong cùng một Hệ thống tự trị (AS - Autonomous System)?",
      "options": [
        "Các router trong cùng một AS đều chạy chung một giao thức định tuyến nội miền (Intra-AS routing protocol như OSPF, RIP)",
        "Các router không được phép giao tiếp với nhau",
        "Bắt buộc phải sử dụng eBGP để định tuyến nội bộ",
        "Chỉ có tối đa 2 router trong một AS"
      ],
      "ans": 0,
      "explain": "Tất cả các router trong cùng một Hệ tự trị (AS) nằm dưới cùng một quản trị nên chạy chung giao thức định tuyến nội miền (Intra-AS routing như OSPF hoặc RIP). [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Phát biểu nào sau đây là ĐÚNG khi đề cập đến cách thức hoạt động của giao thức OSPF?",
      "options": [
        "Mỗi router sẽ gửi gói tin quảng bá (flood) trạng thái liên kết của nó đến TẤT CẢ các router khác trong cùng AS",
        "Router chỉ gửi thông tin cho duy nhất router hàng xóm",
        "OSPF gửi thông tin ra toàn bộ các router ngoài AS",
        "OSPF giới hạn số bước nhảy là 15"
      ],
      "ans": 0,
      "explain": "Trong OSPF (Link State), mỗi router quảng bá tràn (flood) trạng thái các liên kết của nó đến TẤT CẢ các router khác trong cùng vùng/AS. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Số bước nhảy (hop count) tối đa mà một tuyến đường hợp lệ trong giao thức định tuyến RIP có thể đi qua là bao nhiêu (vượt quá số này coi như không thể đến được)?",
      "options": [
        "10",
        "15 (16 được coi là vô cùng - infinity)",
        "25",
        "255"
      ],
      "ans": 1,
      "explain": "RIP giới hạn đường đi hợp lệ tối đa 15 bước nhảy (hops); giá trị 16 được quy ước là vô cùng (không thể đến được) để chặn count-to-infinity. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "Trong giao thức định tuyến RIP, một router sẽ gửi các thông điệp cập nhật định tuyến (RIP advertisements) cho những đối tượng nào?",
      "options": [
        "Gửi cho tất cả các router trong toàn bộ AS",
        "Chỉ gửi định kỳ cho các router hàng xóm kết nối trực tiếp (neighbors)",
        "Gửi ra ngoài Internet qua BGP",
        "Chỉ gửi cho máy chủ DNS"
      ],
      "ans": 1,
      "explain": "Vì RIP dựa trên thuật toán Distance Vector nên mỗi router chỉ gửi bản cập nhật bảng định tuyến định kỳ cho các router hàng xóm kết nối trực tiếp. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề 1921] Một router OSPF nhận được bản tin LSA có số thứ tự (sequence number) trùng khớp với số thứ tự của bản LSA mà nó đang lưu sẵn. Router nhận sẽ làm gì?",
      "options": [
        "Bỏ qua bản tin LSA đó (Ignores the LSA)",
        "Thêm bản tin đó vào cơ sở dữ liệu",
        "Gửi bản cập nhật LSU mới hơn về router nguồn",
        "Quảng bá tràn (flood) bản LSA đó sang các router khác"
      ],
      "ans": 0,
      "explain": "Khi router OSPF nhận bản tin LSA có số thứ tự (Sequence Number) trùng với bản đã có trong LSDB, nó xem như bản trùng lặp và bỏ qua (Ignores the LSA). [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề 1921 / 0132 v2] Trong mô hình liên AS bên dưới (AS3 và AS2 chạy OSPF; AS1 và AS4 chạy RIP; dùng eBGP và iBGP; không có nối trực tiếp AS2–AS4). Router 3c học đường đến tiền tố x từ giao thức nào?",
      "image": "./images/extracted/Final-Exam-Questions-and-Answers-1921/images/image13.png",
      "options": [
        "OSPF",
        "eBGP",
        "iBGP",
        "RIP"
      ],
      "ans": 1,
      "explain": "Router biên 3c của AS3 kết nối trực tiếp với router biên 4c của AS4 (nơi chứa tiền tố x), nên 3c học quảng bá đường đi tới x thông qua phiên eBGP. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề 0132 v2] Cùng sơ đồ liên AS như hình trên, Router 3a (thuộc AS3) học đường đi đến tiền tố x từ giao thức định tuyến nào?",
      "image": "./images/extracted/Final-Exam-Questions-and-Answers-1921/images/image13.png",
      "options": [
        "OSPF",
        "eBGP",
        "iBGP",
        "RIP"
      ],
      "ans": 2,
      "explain": "Sau khi router biên 3c học tiền tố x từ AS4 qua eBGP, 3c phổ biến tuyến ngoài AS này cho các router khác cùng thuộc AS3 (như 3a, 3b) thông qua phiên iBGP. [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề 2009] Chọn phát biểu ĐÚNG về giao thức định tuyến liên miền BGP (Border Gateway Protocol):",
      "options": [
        "BGP luôn tìm được đường đi ngắn nhất về mặt khoảng cách vật lý",
        "BGP chỉ dùng để định tuyến bên trong một AS",
        "BGP có thể KHÔNG trả về đường tối ưu về khoảng cách vật lý vì bị chi phối bởi chính sách (policy) của các AS",
        "BGP dựa trên thuật toán Link-State"
      ],
      "ans": 2,
      "explain": "BGP là giao thức định tuyến liên miền (Inter-AS) dựa trên chính sách (Local Preference, quan hệ kinh tế), nên tuyến chọn thường ưu tiên chính sách hơn là khoảng cách vật lý ngắn nhất. [Lưu ý: File PDF Đề 2009 Câu 56 bôi đậm nhầm B (chỉ dùng trong 1 AS).] [Xem Cheatsheet Chương 5, trang 4]"
    },
    {
      "q": "[Đề HK252] ICMP thường được xem là nằm ngay phía trên IP. Trên thực tế, các thông điệp ICMP được vận chuyển qua mạng như thế nào?",
      "options": [
        "Được đặt trong phần dữ liệu (payload) của IP datagram rồi mới truyền đi.",
        "Được đóng trong TCP segment để bảo đảm tới nơi tin cậy.",
        "Được đóng trong UDP datagram và gửi tới cổng 7.",
        "Được truyền trực tiếp trên khung tin của tầng Liên kết dữ liệu, không cần IP."
      ],
      "ans": 0,
      "explain": "Các thông điệp ICMP được đóng gói trực tiếp trong phần dữ liệu (payload) của gói tin IP datagram (Protocol = 1). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Lệnh nào dưới đây được dùng để xem hoặc bổ sung đường truyền trong bảng định tuyến trên hệ điều hành Windows?",
      "options": [
        "nslookup",
        "route",
        "ipconfig",
        "telnet"
      ],
      "ans": 1,
      "explain": "Trên Windows, lệnh route (ví dụ route print, route add) dùng để xem và chỉnh sửa các tuyến trong bảng định tuyến. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "ICMP là giao thức điều khiển của tầng mạng, được sử dụng chủ yếu để thông báo điều gì?",
      "options": [
        "Lỗi mạng (không tìm thấy đích, hết hạn TTL) và các thông tin trạng thái (Echo request/reply)",
        "Độ tin cậy của giao thức tầng giao vận",
        "Kiểm soát luồng dữ liệu",
        "Sắp xếp các gói tin không theo thứ tự"
      ],
      "ans": 0,
      "explain": "ICMP là giao thức điều khiển đi kèm IP, chuyên dùng để báo lỗi mạng (Destination Unreachable, Time Exceeded) và kiểm tra trạng thái (Echo Request/Reply). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Chương trình Traceroute (hoặc tracert) sử dụng thông tin phản hồi từ giao thức nào để xác định các trạm (hops) trên đường đi?",
      "options": [
        "IP",
        "UDP",
        "TCP",
        "ICMP (Time Exceeded & Port Unreachable)"
      ],
      "ans": 3,
      "explain": "Traceroute tăng dần TTL từ 1 để các router dọc đường trả về bản tin ICMP Time Exceeded, và đích cuối trả ICMP Port Unreachable (hoặc Echo Reply). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Câu lệnh nào sau đây được sử dụng đúng cú pháp để khai báo mạng trong cấu hình định tuyến OSPF trên Router Cisco?",
      "options": [
        "ip address 192.168.1.1 255.255.255.0",
        "network 192.168.0.0 255.255.255.0",
        "network 192.168.123.1 0.0.0.0 area 0 (sử dụng wildcard mask và chỉ định area)",
        "default-router 192.168.2.254"
      ],
      "ans": 2,
      "explain": "Lệnh khai báo mạng OSPF trên Cisco IOS bắt buộc sử dụng Wildcard Mask và chỉ định vùng (area), ví dụ: network 192.168.123.1 0.0.0.0 area 0. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Khi xem bảng định tuyến bằng lệnh 'show ip route' trên Router Cisco, dòng kết quả bắt đầu bằng chữ cái 'O' (ví dụ: O 192.168.2.0/24 [110/2] via...) cho biết tuyến đường này được học từ giao thức nào?",
      "options": [
        "RIP",
        "Static Route",
        "OSPF",
        "BGP"
      ],
      "ans": 2,
      "explain": "Trong kết quả lệnh 'show ip route' trên Cisco IOS, ký hiệu 'O' biểu thị tuyến đường được học qua giao thức định tuyến OSPF (C=Connected, R=RIP, B=BGP, S=Static). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Host 1 gửi gói tin đến Host 2 đi qua các Router A -> B -> C. Nếu giao diện mạng nối với Host 2 trên Router C bị sập (down), điều gì sẽ xảy ra?",
      "options": [
        "Router C sẽ gửi một gói tin ICMP (Destination Unreachable) ngược về thông báo cho Host 1",
        "Router C gửi ICMP báo cho Router B rồi dừng lại",
        "Gói tin sẽ được giữ lại ở Router C chờ đến khi mạng lên lại",
        "Không có thông báo nào được tạo ra"
      ],
      "ans": 0,
      "explain": "Khi giao diện nối tới Host 2 trên Router C bị lỗi không chuyển được gói, Router C tạo bản tin ICMP Destination Unreachable gửi ngược về máy nguồn (Host 1). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Đặc điểm nào sau đây KHÔNG phải là đặc trưng của mạng định nghĩa bằng phần mềm (SDN - Software Defined Networking)?",
      "options": [
        "Tách biệt mặt phẳng điều khiển (Control plane) ra khỏi mặt phẳng dữ liệu (Data plane)",
        "Cho phép điều khiển mạng một cách tập trung thông qua SDN Controller",
        "Sử dụng bảng luồng (Flow tables) để chuyển tiếp gói tin theo mô hình Match-Action",
        "Bắt buộc người quản trị phải đăng nhập thủ công vào từng switch riêng lẻ để cấu hình thuật toán định tuyến"
      ],
      "ans": 3,
      "explain": "SDN tách mặt phẳng điều khiển lên Controller trung tâm giúp tự động cài đặt bảng luồng, loại bỏ việc phải cấu hình định tuyến thủ công từng switch riêng lẻ. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Trong kiến trúc SDN điển hình, tầng ứng dụng (Application layer) giao tiếp với tầng điều khiển (SDN Controller) thông qua giao diện nào?",
      "options": [
        "Southbound APIs (như OpenFlow)",
        "Northbound APIs (ví dụ: RESTful API)",
        "East-West APIs",
        "Giao diện cáp đồng trục"
      ],
      "ans": 1,
      "explain": "Trong kiến trúc SDN, tầng ứng dụng mạng giao tiếp với SDN Controller thông qua Northbound API (như RESTful API); còn Controller nói chuyện với switch qua Southbound API (OpenFlow). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Nhược điểm hoặc thách thức lớn nhất của kiến trúc điều khiển tập trung trong mạng SDN là gì?",
      "options": [
        "Không thể thay đổi bảng chuyển tiếp",
        "Sự phụ thuộc vào bộ điều khiển trung tâm tạo ra điểm lỗi duy nhất (Single point of failure) và nguy cơ mất an toàn nếu Controller bị tấn công",
        "Thiết bị switch trở nên đắt đỏ hơn",
        "Không hỗ trợ địa chỉ IPv4"
      ],
      "ans": 1,
      "explain": "Việc tập trung logic điều khiển về SDN Controller tạo ra rủi ro điểm lỗi duy nhất (Single Point of Failure) và mục tiêu tấn công lớn nếu không thiết kế dự phòng phân tán. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Khi nào thì tiện ích Traceroute dừng việc gửi các gói tin thăm dò?",
      "options": [
        "Khi gói tin đi qua đủ 5 router",
        "Khi gói tin UDP thăm dò cuối cùng đến được máy đích và máy đích trả về thông điệp ICMP 'Port Unreachable' (type 3, code 3)",
        "Khi nhận được thông điệp ICMP 'Time Exceeded'",
        "Khi hết băng thông mạng"
      ],
      "ans": 1,
      "explain": "Traceroute kiểu UDP dừng khi gói thăm dò chạm tới máy đích và máy đích phản hồi ICMP 'Port Unreachable' (Type 3, Code 3) vì cổng UDP đích không mở. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "[Đề 0132 v2] Lệnh nào sau đây được dùng đúng cú pháp để thiết lập tên (hostname) R1 cho Router Cisco trong Packet Tracer?",
      "options": [
        "Router(config)# name R1",
        "Router# hostname R1",
        "Router(config)# hostname R1",
        "Router# name R1"
      ],
      "ans": 2,
      "explain": "Lệnh đặt tên thiết bị 'hostname R1' phải được gõ ở chế độ cấu hình toàn cục Global Configuration mode: Router(config)# hostname R1. [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "[Đề 0132 v2] Khi chạy lệnh 'ping google.com', màn hình hiện 'Pinging google.com [221.133.0.238]...' nhưng cả 4 gói đều 'Request timed out'. Kết luận nào chính xác nhất?",
      "options": [
        "Tên miền google.com không tồn tại",
        "Máy tính chưa có dịch vụ DNS",
        "Không có hồi đáp ICMP Echo Reply trả về từ máy chủ làm host cho tên miền google.com",
        "Card mạng của máy tính đã bị hỏng hoàn toàn"
      ],
      "ans": 2,
      "explain": "Vì lệnh đã hiển thị được địa chỉ IP [221.133.0.238] nên DNS đã phân giải thành công; 'Request timed out' chỉ cho biết không nhận được gói hồi đáp ICMP trả về từ máy chủ (do tường lửa chặn ICMP hoặc mất gói). [Xem Cheatsheet Chương 5, trang 5]"
    },
    {
      "q": "Câu lệnh nào sau đây được sử dụng để khai báo mạng khi cấu hình định tuyến RIP trên Router Cisco?",
      "options": [
        "network 192.168.12.0",
        "network 192.168.12.0 0.0.0.255 area 0",
        "ip route 192.168.12.0",
        "enable rip"
      ],
      "ans": 0,
      "explain": "Trong cấu hình định tuyến RIP trên Router Cisco, câu lệnh khai báo mạng chỉ cần ghi địa chỉ mạng chính (không có mask/area): network 192.168.12.0. [Xem Cheatsheet Chương 5, trang 6]"
    },
    {
      "q": "Trong cấu hình định tuyến OSPF trên Cisco, câu lệnh 'network 192.168.0.0 0.0.0.3 area 0' sử dụng wildcard mask 0.0.0.3 sẽ đưa bao nhiêu địa chỉ IP vào tiến trình định tuyến?",
      "options": [
        "2",
        "4 (từ 192.168.0.0 đến 192.168.0.3)",
        "65534",
        "256"
      ],
      "ans": 1,
      "explain": "Wildcard mask 0.0.0.3 khớp 4 địa chỉ IP liên tiếp (192.168.0.0 đến 192.168.0.3). [Lưu ý đáp án đề cũ: Đề gốc 0132 DE Câu 43 chỉ cho 4 phương án {2, 3, 65534, Không xác định} (không có số 4) và chọn A (2) — tính theo 2 IP host khả dụng (.1 và .2) trên subnet /30.] [Xem Cheatsheet Chương 5, trang 6]"
    },
    {
      "q": "Trong các mạng sử dụng mạch ảo (Virtual-Circuit network), ba giai đoạn/chức năng quan trọng nhất để truyền dữ liệu là gì?",
      "options": [
        "Call setup (Thiết lập cuộc gọi/mạch ảo), Data transfer (Forwarding), và Call teardown (Giải phóng mạch)",
        "Broadcast, Multicast và Anycast",
        "Gửi, Kiểm soát lỗi và Mã hóa",
        "ARP, DNS và DHCP"
      ],
      "ans": 0,
      "explain": "Mạng mạch ảo (Virtual-Circuit network) vận hành qua 3 giai đoạn chuẩn: thiết lập mạch (Call setup), truyền dữ liệu (Data transfer / Forwarding) và giải phóng mạch (Call teardown). [Xem Cheatsheet Chương 4, trang 1]"
    },
    {
      "q": "Ba trường nào trong IPv4 header KHÔNG thể được sử dụng làm tiêu chí so khớp ('match') trong bảng luồng của giao thức OpenFlow 1.0 (SDN)?",
      "options": [
        "TTL, Datagram length, và Header checksum",
        "IP source address, TCP source port, và Source MAC",
        "Destination IP, Destination Port, và Protocol",
        "VLAN ID, Source IP, và ToS"
      ],
      "ans": 0,
      "explain": "Trong bảng luồng OpenFlow 1.0, ba trường IPv4 header KHÔNG thể so khớp (match) là TTL, Datagram Length và Header Checksum. [Xem Cheatsheet Chương 4, trang 6]"
    }
  ],
  "Chương 6: Tầng Liên kết dữ liệu và mạng LAN": [
    {
      "q": "Chuẩn IEEE 802.2 định nghĩa tầng con (sublayer) nào thuộc tầng Liên kết dữ liệu?",
      "options": [
        "Logical Link Control (LLC)",
        "Media Access Control (MAC)",
        "Physical Signaling",
        "Network Control"
      ],
      "ans": 0,
      "explain": "Chuẩn IEEE 802 chia tầng Data Link thành 2 tầng con: IEEE 802.2 định nghĩa LLC (Logical Link Control) và phần dưới là MAC. [Xem Cheatsheet Chương 6, trang 1]"
    },
    {
      "q": "Thuật toán kiểm tra lỗi CRC (Cyclic Redundancy Check) trong khung mạng thường được hiện thực ở tầng nào của mô hình OSI?",
      "options": [
        "Tầng ứng dụng (Application)",
        "Tầng vật lý (Physical)",
        "Tầng liên kết dữ liệu (Data Link)",
        "Tầng mạng (Network)"
      ],
      "ans": 2,
      "explain": "Thuật toán phát hiện lỗi mạnh CRC (Cyclic Redundancy Check) được hiện thực bằng phần cứng trong trường FCS ở tầng Liên kết dữ liệu (Data Link). [Xem Cheatsheet Chương 6, trang 1]"
    },
    {
      "q": "[Đề 2121] Dịch vụ nào sau đây tồn tại ở CẢ 3 tầng: tầng Liên kết (Link), tầng Mạng (Network) và tầng Vận chuyển (Transport)?",
      "options": [
        "Truyền dữ liệu tin cậy",
        "Kết nối hướng kết nối",
        "Kiểm soát đụng độ",
        "Phát hiện lỗi (Error detection)"
      ],
      "ans": 3,
      "explain": "Phát hiện lỗi (Error detection) xuất hiện ở cả 3 tầng: CRC/FCS ở tầng Link, Header Checksum ở IPv4 tầng Network và Checksum ở TCP/UDP tầng Transport. [Xem Cheatsheet Chương 6, trang 1]"
    },
    {
      "q": "[Đề HK252] TDM và FDM chia dung lượng kênh truyền chung thành các khe thời gian hoặc dải tần riêng cấp phát cho từng nút. Hai kỹ thuật này thuộc nhóm giao thức truy nhập nào?",
      "options": [
        "Nhóm phân chia kênh truyền (Channel Partitioning)",
        "Nhóm truy nhập ngẫu nhiên (Random Access)",
        "Nhóm luân phiên theo lượt (Taking Turns)",
        "Nhóm phát hiện và sửa lỗi bit"
      ],
      "ans": 0,
      "explain": "3 nhóm giao thức đa truy cập MAC gồm: Channel Partitioning (TDMA, FDMA, CDMA), Random Access (ALOHA, CSMA/CD) và Taking Turns (Polling, Token Passing). [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "[Đề HK252] Trong giao thức Slotted ALOHA, khi có N nút cùng gửi với xác suất tối ưu p = 1/N và N tiến tới vô cùng, hiệu suất cực đại về lý thuyết đạt bao nhiêu?",
      "options": [
        "1/(2e) ≈ 18%",
        "1/e ≈ 37%",
        "50%",
        "100%"
      ],
      "ans": 1,
      "explain": "Hiệu suất cực đại lý thuyết của Slotted ALOHA là lim(N→∞) N×(1/N)×(1 - 1/N)^(N-1) = 1/e ≈ 37% (gấp đôi Pure ALOHA là 1/(2e) ≈ 18%). [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Giao thức điều khiển truy cập môi trường nào dưới đây được sử dụng cho mạng Ethernet LAN có dây?",
      "options": [
        "CSMA/CD",
        "Bit-Map",
        "Binary Countdown",
        "Aloha"
      ],
      "ans": 0,
      "explain": "Mạng Ethernet LAN có dây (môi trường dùng chung bán song công) sử dụng giao thức đa truy cập CSMA/CD để cảm nhận sóng mang và phát hiện đụng độ. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Kỹ thuật điều khiển truy cập đường truyền được sử dụng trong mạng cấu trúc Vòng (Token Ring) là gì?",
      "options": [
        "Token passing (Truyền thẻ bài)",
        "CSMA/CD",
        "CSMA/CA",
        "ALOHA"
      ],
      "ans": 0,
      "explain": "Mạng Token Ring sử dụng kỹ thuật luân phiên truyền thẻ bài (Token Passing): chỉ nút giữ thẻ bài mới được phát nên không xảy ra đụng độ. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Khoảng cách Hamming (Hamming distance) giữa hai từ mã nhị phân '10001001' và '10110001' là bao nhiêu?",
      "options": [
        "1",
        "2",
        "3 (Số lượng vị trí bit khác nhau giữa hai chuỗi)",
        "4"
      ],
      "ans": 2,
      "explain": "So từng bit giữa '10001001' và '10110001' thấy khác nhau ở 3 vị trí là bit thứ 3 (0≠1), bit thứ 4 (0≠1) và bit thứ 5 (1≠0) ⇒ Khoảng cách Hamming = 3. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "So sánh hiệu quả của phương pháp truy cập đường truyền CSMA/CD và Token Passing:",
      "options": [
        "CSMA/CD hiệu quả hơn khi mạng tải rất nặng",
        "Token Passing hiệu quả hơn khi mạng tải nhẹ",
        "CSMA/CD hiệu quả và đơn giản hơn khi mạng tải nhẹ, trong khi Token Passing ổn định và hiệu quả hơn khi mạng tải nặng (không bị đụng độ)",
        "Hai phương pháp có hiệu suất như nhau ở mọi mức tải"
      ],
      "ans": 2,
      "explain": "CSMA/CD đơn giản và trễ thấp khi mạng tải nhẹ (ít đụng độ), còn Token Passing ổn định và hiệu quả hơn khi tải nặng vì không bị mất băng thông do va chạm. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Giao thức đa truy cập phân chia ngẫu nhiên nào yêu cầu các nút mạng phải đồng bộ hóa thời điểm bắt đầu truyền theo các khe thời gian (time slots)?",
      "options": [
        "Pure ALOHA",
        "Slotted ALOHA",
        "CSMA/CD",
        "Token Ring"
      ],
      "ans": 1,
      "explain": "Slotted ALOHA chia thời gian thành các khe bằng nhau và yêu cầu mọi nút mạng phải đồng bộ đồng hồ để chỉ bắt đầu phát đúng đầu khe. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Trong mạng Ethernet sử dụng thuật toán Binary Exponential Backoff của CSMA/CD, sau lần đụng độ thứ 5 (n=5), xác suất để một nút chọn hệ số chờ ngẫu nhiên K = 4 là bao nhiêu?",
      "options": [
        "1/32 (Vì K được chọn ngẫu nhiên đều trong tập {0, 1, ..., 2^5 - 1}, tức có 32 giá trị)",
        "1/5",
        "1/16",
        "1/4"
      ],
      "ans": 0,
      "explain": "Sau lần đụng độ thứ n=5, thuật toán Binary Exponential Backoff chọn đều K trong {0..2^5 - 1} (32 giá trị) ⇒ xác suất chọn K=4 là 1/32. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "Trong mạng Ethernet 10 Mbps sử dụng CSMA/CD, một thời gian khe (slot time) bằng thời gian truyền 512 bits (tức 51.2 micro giây). Nếu sau đụng độ, một nút chọn hệ số K = 4 thì thời gian chờ của nút đó là bao nhiêu?",
      "options": [
        "204,8 micro giây (4 * 51.2 us)",
        "120,4 micro giây",
        "40,8 micro giây",
        "51,2 micro giây"
      ],
      "ans": 0,
      "explain": "Với Ethernet 10 Mbps, 1 khe thời gian = 512 / 10^7 = 51,2 µs. Khi chọn K=4, thời gian chờ = 4 × 51,2 = 204,8 µs. [Xem Cheatsheet Chương 6, trang 2]"
    },
    {
      "q": "[Đề HK252] Một node Ethernet 10 Mbps chạy CSMA/CD vừa gặp va chạm lần thứ 5 và bốc được hệ số K = 6. Node này phải chờ bao lâu trước khi thử truyền lại?",
      "options": [
        "307,2 µs",
        "204,8 µs",
        "51,2 µs",
        "614,4 µs"
      ],
      "ans": 0,
      "explain": "Trên Ethernet 10 Mbps, 1 slot time = 512 / 10^7 = 51,2 µs. Với K = 6, thời gian chờ backoff = 6 × 51,2 = 307,2 µs. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[Đề HK251] Khi một host muốn gửi IP datagram đến một host khác nằm NGOÀI subnet của mình, frame Ethernet đầu tiên phát ra từ host gửi sẽ sử dụng địa chỉ MAC đích nào?",
      "options": [
        "Địa chỉ MAC của host đích cuối cùng",
        "Địa chỉ MAC broadcast FF:FF:FF:FF:FF:FF",
        "Địa chỉ MAC của Default Gateway (Router)",
        "Địa chỉ MAC của Switch kết nối trực tiếp"
      ],
      "ans": 2,
      "explain": "Vì host đích nằm khác subnet nên host gửi phải đẩy gói ra Router (Default Gateway); do đó địa chỉ IP đích là IP host đích cuối, nhưng MAC đích của frame chặng đầu luôn là MAC của Default Gateway. [Xem Cheatsheet Chương 6, trang 3–4]"
    },
    {
      "q": "Giao thức ARP (Address Resolution Protocol) có chức năng gì?",
      "options": [
        "Dùng để ánh xạ địa chỉ IP sang địa chỉ vật lý ở tầng Data Link (như địa chỉ MAC Ethernet)",
        "Dùng để ánh xạ địa chỉ MAC sang địa chỉ IP",
        "Dùng để phân giải tên miền sang IP",
        "Dùng để định tuyến liên mạng"
      ],
      "ans": 0,
      "explain": "ARP (Address Resolution Protocol) dùng để phân giải địa chỉ IP tầng 3 thành địa chỉ vật lý MAC tầng 2 trên cùng mạng LAN. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Khi di chuyển một máy tính từ mạng LAN A sang mạng LAN B thuộc hai subnet khác nhau thì thông số địa chỉ nào sẽ thay đổi?",
      "options": [
        "Địa chỉ MAC của máy sẽ bị thay đổi",
        "Cả địa chỉ MAC lẫn địa chỉ IP đều không đổi",
        "Cả địa chỉ MAC lẫn địa chỉ IP đều thay đổi",
        "Chỉ địa chỉ IP của máy bị thay đổi, còn địa chỉ MAC giữ nguyên"
      ],
      "ans": 3,
      "explain": "Địa chỉ MAC gắn cố định theo phần cứng card mạng NIC nên không đổi, còn địa chỉ IP phụ thuộc mạng con nên phải thay đổi khi chuyển sang LAN/subnet khác. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Chuỗi ký tự nào sau đây là biểu diễn hợp lệ của một địa chỉ MAC (48-bit Hexa)?",
      "options": [
        "59:A1:FG:C5:D2",
        "78:B5:FF:DG:65:93",
        "78:B5:FF:FF:65",
        "10:A1:FF:C5:D2:93"
      ],
      "ans": 3,
      "explain": "Địa chỉ MAC dài 48 bit gồm đúng 6 cặp ký tự thập lục phân (0–9, A–F). Các phương án A, C thiếu byte; A và B chứa ký tự 'G' không hợp lệ; chỉ 10:A1:FF:C5:D2:93 đúng. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Đặc điểm đúng của địa chỉ MAC là gì?",
      "options": [
        "Là địa chỉ lớp 3 được Router dùng để định tuyến",
        "Là địa chỉ lớp 4 gắn với cổng dịch vụ",
        "Do máy chủ DHCP cấp phát động",
        "Là địa chỉ vật lý lớp 2 dài 48 bits được gắn cứng vào Card mạng (NIC)"
      ],
      "ans": 3,
      "explain": "Địa chỉ MAC là địa chỉ vật lý tầng 2 dài 48 bit được nhà sản xuất gắn cứng vào card mạng (NIC) để nhận diện giao diện trên liên kết cục bộ. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Địa chỉ nào sau đây là địa chỉ quảng bá (Broadcast address) ở tầng 2 (Data Link)?",
      "options": [
        "111.111.111.111",
        "255.255.255.255",
        "AAAA.AAAA.AAAA",
        "FF:FF:FF:FF:FF:FF (hoặc FFFF.FFFF.FFFF)"
      ],
      "ans": 3,
      "explain": "Địa chỉ quảng bá (Broadcast) ở tầng Data Link (Ethernet) có tất cả 48 bit bằng 1, viết là FF:FF:FF:FF:FF:FF (hoặc FFFF.FFFF.FFFF). [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Điều gì xảy ra khi máy tính A gửi một gói tin ARP Request (dưới dạng Broadcast) để tìm địa chỉ MAC của máy tính B nằm trong cùng một mạng LAN?",
      "options": [
        "Máy chủ DNS sẽ trả lời A",
        "Tất cả các máy trong mạng LAN đều nhận được ARP Request và tất cả đều gửi trả lời cho A",
        "Tất cả các máy trong mạng LAN đều nhận được ARP Request, nhưng CHỈ có máy B mới gửi phản hồi (ARP Reply dạng Unicast) chứa địa chỉ MAC của mình cho A",
        "Router gần nhất sẽ chặn gói tin này"
      ],
      "ans": 2,
      "explain": "ARP Request được gửi dạng Broadcast nên mọi máy trong LAN đều nhận được, nhưng CHỈ máy có địa chỉ IP khớp với yêu cầu (máy B) mới gửi ARP Reply (Unicast) trả lời. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Bạn hãy cho biết đâu là địa chỉ đích Multicast hợp lệ trong các địa chỉ Ethernet MAC sau đây (gợi ý: bit thấp nhất của byte đầu tiên bằng 1, nhưng không phải toàn bit 1)?",
      "options": [
        "4A:30:10:21:10:1A (4A = 01001010 -> bit cuối là 0: Unicast)",
        "47:20:1B:2E:08:EE (47 = 01000111 -> bit cuối là 1: Multicast)",
        "FF:FF:FF:FF:FF:FF (Broadcast)",
        "00:00:00:00:00:00"
      ],
      "ans": 1,
      "explain": "Địa chỉ MAC Multicast có bit thấp nhất của byte đầu tiên bằng 1 (ký tự hex thứ 2 là số lẻ) và khác Broadcast FF:FF:FF:FF:FF:FF ⇒ 47:20:1B:2E:08:EE (47 = 01000111). [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "Lệnh nào được sử dụng trên Command Prompt của Windows/Linux để hiển thị bảng ánh xạ địa chỉ IP sang địa chỉ MAC (bảng ARP cache) hiện tại của máy tính?",
      "options": [
        "arp -s",
        "arp -a",
        "netstat -an",
        "ipconfig /flushdns"
      ],
      "ans": 1,
      "explain": "Lệnh 'arp -a' trên Windows và Linux hiển thị toàn bộ bảng bộ nhớ đệm ánh xạ IP sang MAC (ARP cache) hiện có trên máy. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[Đề 2121] Máy tính A và Z có địa chỉ IP thuộc 2 subnet khác nhau. Điều gì xảy ra nếu máy tính A phát broadcast ARP Request để tìm trực tiếp địa chỉ MAC của Z?",
      "options": [
        "Không có trả lời (no response)",
        "Router sẽ trả lời bằng địa chỉ MAC của Z",
        "Router sẽ trả lời bằng địa chỉ MAC của chính nó",
        "Router sẽ chuyển tiếp ARP Request sang subnet của Z để Z trả lời"
      ],
      "ans": 0,
      "explain": "Router chặn broadcast tầng 2 và không chuyển tiếp ARP Request sang subnet khác; vì không có thiết bị nào trong LAN của A mang IP của Z (trừ khi bật Proxy ARP đặc biệt), A sẽ không nhận được phản hồi. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[Đề 2121] Tại sao một bản tin truy vấn ARP Request lại phải được đóng gói trong một khung quảng bá (broadcast frame)?",
      "options": [
        "Vì ARP luôn xuất phát từ máy chủ DNS",
        "Vì máy gửi truy vấn ARP chưa biết được địa chỉ MAC tương ứng với địa chỉ IP cần tìm nên phải gửi đến mọi máy trong LAN",
        "Vì ARP chỉ chạy trên cáp đồng trục",
        "Vì Router bắt buộc mọi khung Ethernet đều là broadcast"
      ],
      "ans": 1,
      "explain": "Mục đích của ARP Request là đi tìm địa chỉ MAC chưa biết của một IP trong LAN, nên khung bắt buộc đặt MAC đích là FF:FF:FF:FF:FF:FF để mọi nút trong LAN đều nhận và kiểm tra. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[Đề 0132 DE] Trong mạng Ethernet 5 Mbps dùng CSMA/CD, sau lần đụng độ thứ 5 nếu một nút chọn hệ số K = 8 thì thời gian chờ backoff của nút đó là bao nhiêu?",
      "options": [
        "8,01 micro giây",
        "104,2 micro giây",
        "819,2 micro giây",
        "200,4 micro giây"
      ],
      "ans": 2,
      "explain": "Thời gian chờ backoff t_wait = K × (512 bits / R) = 8 × (512 / (5 × 10^6)) = 4096 / (5 × 10^6) = 819,2 × 10^-6 s = 819,2 µs. [Xem Cheatsheet Chương 6, trang 3]"
    },
    {
      "q": "[Đề HK252] Mỗi frame Ethernet đều bắt đầu bằng trường Preamble. Trường này phục vụ mục đích chính nào?",
      "options": [
        "Giúp bên nhận đồng bộ đồng hồ với bên gửi và nhận biết thời điểm frame bắt đầu.",
        "Cho biết giao thức tầng trên đang được mang trong phần dữ liệu của frame.",
        "Phát hiện các bit bị lỗi phát sinh trong quá trình truyền.",
        "Xác định địa chỉ MAC của thiết bị sẽ nhận frame."
      ],
      "ans": 0,
      "explain": "Trường Preamble ở đầu khung Ethernet giúp đồng bộ hóa xung nhịp đồng hồ giữa bên gửi và bên nhận và báo hiệu khung bắt đầu. [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề HK252] Một switch Ethernet nhận được frame nhưng địa chỉ MAC đích của frame chưa hề xuất hiện trong bảng chuyển mạch. Switch sẽ hành xử ra sao?",
      "options": [
        "Loại bỏ frame và không làm gì thêm.",
        "Phát tán (flood) frame ra mọi cổng, trừ cổng vừa nhận frame đó.",
        "Gửi một thông điệp ICMP báo lỗi về cho thiết bị nguồn.",
        "Chuyển frame lên default gateway để xử lý tiếp."
      ],
      "ans": 1,
      "explain": "Khi MAC đích chưa có trong bảng MAC, Switch phát tán (flood) khung tin ra tất cả các cổng ngoại trừ cổng khung vừa đi vào. [Xem Cheatsheet Chương 6, trang 4–5]"
    },
    {
      "q": "Cho 4 Laptop nối vào 2 Switch (tất cả cổng đều ở mode access, thuộc VLAN 1). IP các máy: Laptop1 (192.168.1.10/16), Laptop2 (192.168.2.20/16), Laptop3 (192.168.1.30/16), Laptop4 (192.168.2.40/16). Phát biểu nào ĐÚNG?",
      "options": [
        "Laptop 1 và 3 không ping thấy nhau",
        "Tất cả các Laptop (ví dụ Laptop 3 và 4) đều 'ping' thấy nhau vì cùng thuộc một mạng 192.168.0.0/16 và cùng VLAN 1",
        "Laptop 1 và 4 không ping thấy nhau",
        "Có 2 mạng LAN khác nhau về mặt logic"
      ],
      "ans": 1,
      "explain": "Cả 4 máy đều dùng tiền tố /16 (cùng mạng 192.168.0.0/16) và tất cả cổng switch đều thuộc chung VLAN 1, nên mọi cặp máy (như Laptop 3 và 4) đều ping thấy nhau. [Xem Cheatsheet Chương 4, trang 4 & Chương 6, trang 4]"
    },
    {
      "q": "Trường thông tin nào sau đây KHÔNG tồn tại trong phần Header của một khung Ethernet IEEE 802.3?",
      "options": [
        "Preamble",
        "Địa chỉ MAC đích (Destination MAC)",
        "Số thứ tự của Frame (Sequence Number)",
        "Trường Type / Length"
      ],
      "ans": 2,
      "explain": "Ethernet là giao thức không kết nối và không tin cậy nên trong khung IEEE 802.3 KHÔNG tồn tại trường Số thứ tự khung (Sequence Number). [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề 2121] Cho sơ đồ mạng như hình (Host A gửi datagram tới Host F qua Router 1 và Router 2). Thông tin địa chỉ MAC và IP đóng gói trong khung gửi trên chặng từ A đến cổng bên trái của Router 1 là gì?",
      "image": "./images/extracted/Made_2121_HK2_2122_Ca_u-ho_i-thi_Đa_p-a_n/images/image12.jpeg",
      "options": [
        "MAC nguồn: 00-00-00-00-00-00, IP nguồn: 111.111.111.001, MAC đích: 22-22-22-22-22-22, IP đích: 133.333.333.003",
        "MAC nguồn: 00-00-00-00-00-00, IP nguồn: 111.111.111.001, MAC đích: 22-22-22-22-22-22, IP đích: 111.111.111.002",
        "MAC nguồn: 00-00-00-00-00-00, IP nguồn: 111.111.111.001, MAC đích: 99-99-99-99-99-99, IP đích: 111.111.111.002",
        "MAC nguồn: 88-88-88-88-88-88, IP nguồn: 111.111.111.001, MAC đích: 55-55-55-55-55-55, IP đích: 111.111.111.002"
      ],
      "ans": 0,
      "explain": "Quy tắc vàng qua Router: IP nguồn/đích giữ nguyên là IP của A (111.111.111.001) và F (133.333.333.003 — địa chỉ minh họa giữ nguyên theo hình đề gốc 2121); còn MAC đích trên chặng đầu là MAC cổng vào bên trái của Router 1 (22-22-22-22-22-22). [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề 1921] Host A gửi một yêu cầu HTTPS đến máy chủ HTTPS Server như sơ đồ bên dưới. Đâu là địa chỉ MAC nguồn (Source MAC) trong khung dữ liệu khi Server nhận được nó?",
      "image": "./images/extracted/Final-Exam-Questions-and-Answers-1921/images/image10.png",
      "options": [
        "Địa chỉ MAC của Switch nối với Host A",
        "Địa chỉ MAC của Switch nối với Server",
        "Địa chỉ MAC của Router A tại cổng Fa0/0",
        "Địa chỉ MAC của Router A tại cổng Fa0/1"
      ],
      "ans": 3,
      "explain": "Router A tháo khung cũ ở Fa0/0 và đóng khung Ethernet mới đẩy ra cổng Fa0/1 sang phía Server (Switch tầng 2 trong suốt không đổi MAC) ⇒ Source MAC khi Server nhận là MAC cổng Fa0/1 của Router A. [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề 2121] Có 6 host (A, B, C, D, E, F) nối trực tiếp vào Switch S (bảng MAC ban đầu rỗng). Lần lượt xảy ra: A gửi C, C trả lời A, A gửi B, B trả lời A. Sau các bước này, bảng MAC của S đã học được bao nhiêu địa chỉ MAC?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "ans": 2,
      "explain": "Switch chỉ học địa chỉ MAC từ trường Source MAC của các khung gửi đến. Trong 4 khung trên chỉ có 3 máy từng gửi khung là A, C và B ⇒ Switch S học được đúng 3 địa chỉ MAC (A, B, C). [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề 0132 DE] Kích thước nhỏ nhất hợp lệ của một khung Ethernet chuẩn IEEE 802.3 (tính từ Destination MAC đến hết FCS, không tính Preamble) là bao nhiêu?",
      "options": [
        "18 bytes",
        "46 bytes",
        "64 bytes",
        "128 bytes"
      ],
      "ans": 2,
      "explain": "Khung Ethernet tối thiểu gồm 6B Dst MAC + 6B Src MAC + 2B Type + 46B Payload/Padding + 4B FCS = 64 bytes (đảm bảo phát hiện đụng độ kịp thời trong CSMA/CD). [Xem Cheatsheet Chương 6, trang 4]"
    },
    {
      "q": "[Đề HK252] Trong mạng có nhiều switch nối vòng, Spanning Tree Protocol (STP) ngăn chặn bão broadcast nhưng tồn tại nhược điểm chính nào?",
      "options": [
        "Một số liên kết dự phòng bị khóa lại nên băng thông của chúng không được khai thác, đồng thời mạng cần thời gian hội tụ mỗi khi cấu trúc thay đổi",
        "Các switch buộc phải chuyển tiếp khung tin theo địa chỉ IP thay vì MAC",
        "Bảng MAC của mọi switch phải nhập hoàn toàn thủ công",
        "Mạng không còn khả năng gửi khung tin broadcast trong LAN"
      ],
      "ans": 0,
      "explain": "Để phá vòng lặp, STP chặn logic (blocking) các đường liên kết dự phòng khiến băng thông các liên kết đó bị bỏ phí, và mỗi khi đứt cáp/đổi topology mạng cần thời gian hội tụ lại cây khung. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "[Đề HK252] Môi trường truyền dẫn nào dưới đây thuộc loại có định hướng (Guided Medium — dẫn sóng tín hiệu đi theo đường truyền vật lý xác định)?",
      "options": [
        "Sóng vô tuyến mặt đất",
        "Cáp quang (Optical Fiber)",
        "Sóng vệ tinh",
        "Sóng hồng ngoại trong không gian tự do"
      ],
      "ans": 1,
      "explain": "Môi trường có định hướng (Guided media) dẫn tín hiệu dọc theo vật chất cụ thể như cáp đồng xoắn đôi, cáp đồng trục và cáp quang; các loại sóng không gian là Unguided media. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Sau khi cấu hình VLAN trên Switch Cisco, lệnh nào sau đây được dùng để xem thông tin về các VLAN (ở chế độ privileged EXEC mode)?",
      "options": [
        "print vlan",
        "show vlan",
        "shows v-lan",
        "printf v-lan"
      ],
      "ans": 1,
      "explain": "Trên Switch Cisco (ở chế độ đặc quyền Privileged EXEC), lệnh 'show vlan' (hoặc 'show vlan brief') hiển thị danh sách và thông tin các VLAN. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Khi sử dụng lệnh 'show ip interface brief' trên router Cisco, nếu cổng FastEthernet0/0 có Status là 'up' nhưng Protocol là 'down', ta có thể kết luận gì?",
      "options": [
        "Có vấn đề ở tầng vật lý (chưa cắm cáp)",
        "Tầng vật lý đã kết nối tốt nhưng có vấn đề về cấu hình hoặc giao thức ở tầng Liên kết dữ liệu (Data Link layer)",
        "Cổng này đang hoạt động hoàn toàn bình thường",
        "Router bị hỏng nguồn"
      ],
      "ans": 1,
      "explain": "Trong lệnh 'show ip interface brief', Status=up nghĩa là lớp vật lý đã thông cáp, còn Protocol=down cho biết đang có lỗi cấu hình hoặc giao thức ở tầng Liên kết dữ liệu (Data Link). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Giao thức PPPoE (Point-to-Point Protocol over Ethernet) hoạt động ở tầng nào trong mô hình OSI?",
      "options": [
        "Ứng dụng (Application)",
        "Vận chuyển (Transport)",
        "Mạng (Network)",
        "Liên kết dữ liệu (Data Link)"
      ],
      "ans": 3,
      "explain": "PPPoE (Point-to-Point Protocol over Ethernet) đóng gói khung PPP vào trong khung Ethernet nên hoạt động tại tầng Liên kết dữ liệu (Data Link). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Địa chỉ nào được thiết bị Switch sử dụng khi quyết định chuyển tiếp khung dữ liệu (frame) sang cổng ra (output port) nào?",
      "options": [
        "Source MAC address",
        "Destination MAC address (Địa chỉ MAC đích)",
        "Network IP address",
        "Port number"
      ],
      "ans": 1,
      "explain": "Switch học địa chỉ từ Source MAC, nhưng khi quyết định đẩy khung ra cổng nào thì luôn tra cứu Destination MAC (địa chỉ MAC đích). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Thiết bị mạng nào ở tầng 2 giúp phân tách các miền đụng độ (collision domains) trên từng cổng của nó?",
      "options": [
        "Hub",
        "Repeater",
        "Switch / Bridge",
        "Transceiver"
      ],
      "ans": 2,
      "explain": "Switch và Bridge hoạt động ở tầng 2 giúp tách riêng từng cổng thành một miền va chạm (Collision Domain) độc lập, khác với Hub tầng 1. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Nếu 4 máy tính (PC) kết nối với nhau thông qua 1 thiết bị HUB để tạo thành mạng LAN, cần tổng cộng bao nhiêu địa chỉ IP cho cả 5 thiết bị này?",
      "options": [
        "1",
        "2",
        "4 (Chỉ 4 PC cần IP, Hub hoạt động ở tầng 1 nên không có địa chỉ IP)",
        "5"
      ],
      "ans": 2,
      "explain": "Hub là thiết bị khuếch đại tín hiệu tầng 1 (Physical) nên không cần địa chỉ IP; chỉ 4 máy tính (PC) cần 4 địa chỉ IP. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Có bao nhiêu vùng va chạm (collision domains) trong một mạng chỉ bao gồm 88 máy tính nối với nhau qua 10 HUB và 2 REPEATER?",
      "options": [
        "1 (Vì Hub và Repeater đều là thiết bị tầng 1 nên không phân tách collision domain)",
        "10",
        "12",
        "100"
      ],
      "ans": 0,
      "explain": "Hub và Repeater đều là thiết bị tầng 1 nên không phân tách miền va chạm; toàn bộ mạng nối qua Hub/Repeater vẫn chỉ tạo thành đúng 1 Collision Domain. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Thiết bị mạng có N cổng hoạt động tương ứng sẽ tạo ra bao nhiêu Collision Domain và Broadcast Domain? Chọn cặp đúng cho Thiết bị Switch (cấu hình mặc định):",
      "options": [
        "1 Collision Domain, 1 Broadcast Domain",
        "N Collision Domains (1 collision/1 port), 1 Broadcast Domain",
        "N Collision Domains, N Broadcast Domains",
        "1 Collision Domain, N Broadcast Domains"
      ],
      "ans": 1,
      "explain": "Switch N cổng cấu hình mặc định (1 VLAN) tách mỗi cổng thành 1 miền va chạm (N Collision Domains) nhưng vẫn chung 1 miền quảng bá (1 Broadcast Domain). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Các máy tính được nối vào 1 Switch chia làm 2 VLAN khác nhau. Cần cấu hình như thế nào để các máy thuộc 2 VLAN này có thể giao tiếp được với nhau (Inter-VLAN routing)?",
      "options": [
        "Chỉ cần cắm thêm 1 dây cáp nối 2 cổng của Switch lại với nhau",
        "Cấu hình tất cả các cổng của Switch thành mode access",
        "Cần kết nối Switch với một Router (hoặc dùng Switch Layer 3), cổng nối lên Router cấu hình 'mode trunk', và trên Router cấu hình các sub-interfaces tương ứng cho từng VLAN",
        "Cấu hình card mạng của máy tính sang mode trunk"
      ],
      "ans": 2,
      "explain": "Broadcast và lưu lượng giữa 2 VLAN bị cô lập ở tầng 2; muốn giao tiếp giữa 2 VLAN cần Router (hoặc Switch L3) nối với cổng mode trunk của Switch và cấu hình các sub-interface. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Số lượng VLAN tối đa theo lý thuyết có thể cấu hình trên một Switch hỗ trợ chuẩn đóng gói IEEE 802.1Q (với trường VLAN ID dài 12 bits) là bao nhiêu?",
      "options": [
        "2^12 (4096 VLANs)",
        "2^8 (256 VLANs)",
        "2^16 (65536 VLANs)",
        "100 VLANs"
      ],
      "ans": 0,
      "explain": "Trường VLAN ID trong thẻ IEEE 802.1Q dài 12 bit nên tạo ra tối đa 2^12 = 4096 giá trị lý thuyết (trừ 0 và 4095 dành riêng nên dùng được 4094 ID từ 1–4094). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "[Đề 2009] Trong mạng chuyển mạch (switched network) có nhiều switch nối dự phòng nhau, chức năng chủ yếu của giao thức Spanning Tree Protocol (STP) là gì?",
      "options": [
        "Cung cấp đường đi ngắn nhất theo băng thông",
        "Chuyển đổi địa chỉ MAC sang IP",
        "Ngăn chặn hình thành vòng lặp khung tin (switching loops) qua các switches",
        "Cấp phát địa chỉ IP động cho các switch"
      ],
      "ans": 2,
      "explain": "STP xây dựng cây khung không chu trình bằng cách khóa logic các liên kết dư thừa, ngăn chặn bão quảng bá (broadcast storm) và vòng lặp khung tầng 2 giữa các switch. [Lưu ý: File PDF Đề 2009 Câu 35 bôi đậm nhầm A (tìm đường tối ưu nhất).] [Xem Cheatsheet Chương 6, trang 5]"
    }
  ],
  "Chương 7: Mạng không dây và di động (Wireless)": [
    {
      "q": "[Đề HK252] Trong các mạng không dây, CDMA (Code Division Multiple Access) cho phép nhiều nút cùng truyền dữ liệu như thế nào?",
      "options": [
        "Mỗi nút được cấp một mã riêng, tất cả cùng phát trên toàn bộ băng tần và bên nhận dùng mã để tách lấy tín hiệu của từng nút.",
        "Mỗi nút được cấp một dải tần riêng biệt không chồng lấn với nút khác.",
        "Mỗi nút chỉ được phát trong khe thời gian đã được cấp phát cố định cho nó.",
        "Nút nào giữ thẻ bài thì nút đó được quyền phát dữ liệu."
      ],
      "ans": 0,
      "explain": "Trong CDMA, mỗi nút được cấp một mã trực giao riêng, tất cả cùng phát đồng thời trên toàn bộ băng tần và bên nhận dùng mã để tách tín hiệu. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Công nghệ không dây Bluetooth được thiết kế chủ yếu cho loại mạng nào?",
      "options": [
        "MAN (Metropolitan Area Network)",
        "LAN (Local Area Network)",
        "WAN (Wide Area Network)",
        "PAN / WPAN (Wireless Personal Area Network)"
      ],
      "ans": 3,
      "explain": "Bluetooth (IEEE 802.15.1, tầm phủ <10m) được thiết kế chủ yếu cho mạng cá nhân không dây PAN / WPAN. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Đặc điểm nào sau đây mô tả KHÔNG ĐÚNG về một kết nối trong mạng không dây?",
      "options": [
        "Cường độ tín hiệu suy giảm dần khi đi xa nguồn phát (Path loss)",
        "Tốc độ truyền dữ liệu luôn là một hằng số cố định, không phụ thuộc khoảng cách hay nhiễu giữa điểm truyền và nhận",
        "Tín hiệu từ nguồn có thể phản xạ qua các vật cản và đến đích bằng nhiều đường khác nhau (Multipath propagation)",
        "Chất lượng tín hiệu phụ thuộc nhiều vào nhiễu môi trường xung quanh"
      ],
      "ans": 1,
      "explain": "Phát biểu B KHÔNG ĐÚNG: trong mạng không dây, khi đi xa nguồn phát tín hiệu suy hao (SNR giảm), tốc độ truyền dữ liệu sẽ giảm theo chứ không phải hằng số. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Bộ giao thức mạng LAN không dây Wi-Fi được quy định bởi chuẩn IEEE nào?",
      "options": [
        "IEEE 802.3",
        "IEEE 802.15",
        "IEEE 802.16",
        "IEEE 802.11"
      ],
      "ans": 3,
      "explain": "Chuẩn Wi-Fi / mạng LAN không dây (WLAN) được IEEE quy định trong họ chuẩn IEEE 802.11 (802.3 là Ethernet, 802.15 là WPAN, 802.16 là WiMAX). [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Tiêu chuẩn mạng không dây nào được thiết kế tối ưu cho các thiết bị IoT và công nghiệp nhờ đặc tính tốc độ dữ liệu thấp, công suất tiêu thụ cực thấp và thời lượng pin dài?",
      "options": [
        "Wi-Fi (IEEE 802.11ac)",
        "Zigbee (IEEE 802.15.4)",
        "WiMAX (IEEE 802.16)",
        "LTE"
      ],
      "ans": 1,
      "explain": "Zigbee (IEEE 802.15.4) được tối ưu cho mạng cảm biến và IoT nhờ tốc độ thấp, tiêu thụ điện cực thấp và thời lượng pin dài. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Tiêu chuẩn không dây nào sử dụng mô hình điểm-đa-điểm (point-to-multipoint) để cung cấp truy cập băng thông rộng không dây trên diện rộng (WMAN)?",
      "options": [
        "UWB",
        "Zigbee (802.15.4)",
        "Bluetooth (802.15.1)",
        "WiMAX (IEEE 802.16)"
      ],
      "ans": 3,
      "explain": "WiMAX (IEEE 802.16) cung cấp truy cập băng thông rộng không dây diện rộng cấp đô thị (WMAN) theo mô hình điểm–đa–điểm. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Một văn phòng kiểm lâm lắp đặt mạng WLAN nhưng tín hiệu thỉnh thoảng bị nhiễu và suy giảm mạnh. Hai nguyên nhân nào sau đây có khả năng cao nhất gây ra nhiễu sóng Wi-Fi 2.4GHz?",
      "options": [
        "Lò vi sóng (Microwave oven) đang hoạt động và các điện thoại không dây/di động sử dụng cùng băng tần",
        "Văn phòng đặt ở vị trí cao và có nhiều máy tính để bàn",
        "Sử dụng cáp UTP Cat6 nối vào AP",
        "Số lượng ổ cắm điện trong phòng"
      ],
      "ans": 0,
      "explain": "Băng tần không cấp phép 2.4 GHz của Wi-Fi rất dễ bị can nhiễu điện từ bởi lò vi sóng (microwave oven) và điện thoại không dây dùng cùng băng tần. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Các chuẩn IEEE 802.11a, 802.11b, 802.11g, 802.11n là các tiêu chuẩn quy định cho công nghệ mạng nào?",
      "options": [
        "Ethernet cáp đồng",
        "Cáp quang biển",
        "Wireless LAN (Wi-Fi)",
        "Mạng Token Ring"
      ],
      "ans": 2,
      "explain": "Họ chuẩn IEEE 802.11a/b/g/n/ac/ax là các thế hệ tiêu chuẩn của mạng LAN không dây Wi-Fi (WLAN). [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Phương tiện truyền dẫn không dây (Wireless media) truyền tải các tín hiệu dữ liệu nhị phân bằng cách nào?",
      "options": [
        "Sử dụng sóng âm thanh",
        "Sử dụng từ trường của cuộn dây đồng",
        "Sử dụng tần số sóng vô tuyến (Radio) và vi ba (Microwave) để biểu diễn các bit",
        "Sử dụng dòng điện một chiều"
      ],
      "ans": 2,
      "explain": "Môi trường truyền dẫn không dây mang tín hiệu nhị phân bằng sóng điện từ thuộc dải tần sóng vô tuyến (Radio) và vi ba (Microwave). [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Mối quan tâm và rủi ro lớn nhất đối với tín hiệu truyền dẫn không dây (Wireless signals) so với mạng có dây là gì?",
      "options": [
        "Độ bền của cáp",
        "Bảo mật (Security - do sóng phát tán trong không gian nên bất kỳ ai trong vùng phủ sóng đều có thể thu lén) và sự can nhiễu sóng (Availability/Interference)",
        "Không thể kết nối vào Internet",
        "Chi phí mua dây cáp quá đắt"
      ],
      "ans": 1,
      "explain": "Do sóng vô tuyến lan truyền tự do trong không gian, hai rủi ro lớn nhất của mạng không dây là Bảo mật (dễ bị nghe lén) và Can nhiễu sóng (Interference). [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "Bốn tiêu chuẩn phổ biến đại diện cho các công nghệ mạng không dây và di động hiện nay là gì?",
      "options": [
        "10BaseT, 100BaseTX, 1000BaseT, 10GBaseT",
        "IEEE 802.11 (Wi-Fi), IEEE 802.15 (Bluetooth/Zigbee), IEEE 802.16 (WiMAX), và GSM/LTE (Di động)",
        "TCP, UDP, IP, ICMP",
        "HTTP, FTP, SMTP, DNS"
      ],
      "ans": 1,
      "explain": "4 nhóm chuẩn không dây/di động tiêu biểu gồm IEEE 802.11 (Wi-Fi), IEEE 802.15 (Bluetooth/Zigbee), IEEE 802.16 (WiMAX) và mạng di động Cellular (GSM/LTE/5G). [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "[Trọng tâm Slide Ch.7] Theo định lý dung lượng kênh Shannon, một kênh vô tuyến có băng thông B = 2 MHz và tỷ số tín hiệu trên nhiễu tuyến tính SNR = 15 có tốc độ truyền tin cậy tối đa là bao nhiêu?",
      "options": [
        "4 Mbps",
        "8 Mbps",
        "16 Mbps",
        "30 Mbps"
      ],
      "ans": 1,
      "explain": "Áp dụng công thức Shannon: C = B × log2(1 + SNR) = 2 × 10^6 × log2(1 + 15) = 2 × 10^6 × 4 = 8 Mbps. [Xem Cheatsheet Chương 7, trang 1]"
    },
    {
      "q": "[Đề HK251] Khi một máy trạm Wi-Fi (H1) di chuyển từ BSS này sang BSS khác nhưng vẫn nằm trong cùng một subnet (nối chung Switch), điều gì xảy ra?",
      "options": [
        "H1 bắt buộc phải xin địa chỉ IP mới từ DHCP và ngắt toàn bộ kết nối TCP",
        "H1 không cần đổi địa chỉ IP; Switch tự động cập nhật lại cổng kết nối tới H1 nhờ cơ chế tự học (self-learning) khi nhận frame mới",
        "Quản trị viên phải nhập tay bảng MAC trên Switch",
        "H1 phải chuyển sang dùng Mobile IP và Home Agent"
      ],
      "ans": 1,
      "explain": "Vì hai AP/BSS thuộc chung một subnet và nối qua cùng Switch, H1 giữ nguyên địa chỉ IP và các kết nối TCP đang chạy; Switch tự cập nhật lại cổng tương ứng với MAC của H1 qua self-learning. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[Đề HK251] Trong chế độ Infrastructure của mạng Wi-Fi, các thiết bị không dây trao đổi dữ liệu thông qua thành phần nào?",
      "options": [
        "Một thiết bị đầu cuối khác.",
        "Access Point.",
        "Hub.",
        "Modem."
      ],
      "ans": 1,
      "explain": "Trong chế độ hạ tầng (Infrastructure mode) của Wi-Fi, các thiết bị không dây giao tiếp thông qua điểm truy cập trung tâm Access Point (AP). [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[Đề HK251] Trong mạng Wi-Fi 802.11, cơ chế RTS/CTS được sử dụng chủ yếu để giải quyết vấn đề nào?",
      "options": [
        "Tăng gấp đôi tốc độ truyền dữ liệu.",
        "Đồng bộ thời gian giữa các thiết bị.",
        "Hạn chế va chạm do hiện tượng hidden terminal.",
        "Thay thế hoàn toàn cơ chế CSMA/CA."
      ],
      "ans": 2,
      "explain": "Cơ chế đặt chỗ RTS/CTS trong Wi-Fi 802.11 dùng để hạn chế va chạm gây ra bởi vấn đề trạm ẩn (Hidden Terminal). [Xem Cheatsheet Chương 7, trang 2–3]"
    },
    {
      "q": "Lý do chính giải thích vì sao trong mạng không dây IEEE 802.11, phương pháp tránh đụng độ (CSMA/CA) được sử dụng thay cho phát hiện đụng độ (CSMA/CD) là gì?",
      "options": [
        "Đụng độ không bao giờ xảy ra trong không gian",
        "Công suất tín hiệu phát lớn hơn rất nhiều so với tín hiệu thu làm thiết bị không thể vừa phát vừa lắng nghe đụng độ hiệu quả, cộng thêm vấn đề nút ẩn (Hidden terminal)",
        "Sóng vô tuyến truyền đi quá chậm",
        "CSMA/CA không cần dùng ăng-ten"
      ],
      "ans": 1,
      "explain": "Trong mạng không dây, công suất phát tại anten lớn hơn rất nhiều tín hiệu thu nên không thể vừa phát vừa nghe đụng độ, lại có vấn đề trạm ẩn ⇒ phải dùng CSMA/CA. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Phát biểu nào sau đây là ĐÚNG về chế độ truyền dẫn của mạng Wireless LAN (WLAN)?",
      "options": [
        "WLAN hoạt động ở chế độ Full-duplex, mọi thiết bị truyền nhận cùng lúc mà không giảm hiệu năng",
        "WLAN hoạt động ở chế độ Half-duplex trên môi trường sóng dùng chung, do đó số lượng người dùng tăng lên sẽ làm giảm thông lượng của từng người",
        "WLAN không bị ảnh hưởng bởi nhiễu sóng",
        "WLAN bắt buộc phải dùng cáp quang"
      ],
      "ans": 1,
      "explain": "WLAN (Wi-Fi) dùng chung kênh sóng ở chế độ Half-duplex nên khi nhiều thiết bị cùng chia sẻ một AP, thông lượng trung bình của mỗi người dùng sẽ giảm. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Để triển khai một hệ thống mạng LAN không dây cơ bản kết nối vào hạ tầng mạng có dây sẵn có, hai thành phần thiết bị phần cứng bắt buộc phải có là gì?",
      "options": [
        "Switch quang và Cáp đồng trục",
        "Wireless Access Point (AP) để tập trung tín hiệu và Card mạng không dây (Wireless NIC adapters) trên mỗi máy trạm",
        "Hai bộ định tuyến lõi (Core Routers)",
        "Tường lửa vật lý và Hub"
      ],
      "ans": 1,
      "explain": "Để triển khai mạng WLAN nối vào mạng có dây, tối thiểu cần Wireless Access Point (AP) làm cầu nối và Wireless NIC (card mạng không dây) trên mỗi thiết bị đầu cuối. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Vấn đề 'Trạm ẩn' (Hidden Terminal Problem) trong mạng không dây xảy ra khi nào?",
      "options": [
        "Khi người dùng ẩn tên mạng Wi-Fi (SSID)",
        "Khi hai máy trạm A và C cùng nằm trong vùng phủ sóng của AP (B) và cùng truyền dữ liệu tới B, nhưng A và C lại nằm ngoài tầm sóng của nhau nên không phát hiện được đối phương đang truyền, gây đụng độ tại B",
        "Khi máy trạm bị tắt nguồn",
        "Khi gói tin bị mã hóa bởi WPA2"
      ],
      "ans": 1,
      "explain": "Trạm ẩn (Hidden Terminal) xảy ra khi A và C cùng thấy AP (B) nhưng nằm ngoài tầm sóng của nhau, khiến cả hai tưởng kênh rỗi và cùng phát gây va chạm tại B. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Trong kiến trúc mạng IEEE 802.11, một tập dịch vụ cơ bản BSS (Basic Service Set) ở chế độ hạ tầng bao gồm những gì?",
      "options": [
        "Chỉ bao gồm các máy tính nối dây",
        "Một nhóm các thiết bị không dây kết nối với nhau thông qua một trạm gốc trung tâm gọi là Access Point (AP)",
        "Một mạng kết nối giữa các quốc gia",
        "Một cụm máy chủ lưu trữ đám mây"
      ],
      "ans": 1,
      "explain": "Một BSS (Basic Service Set) ở chế độ hạ tầng gồm một Access Point (AP) trung tâm cùng các thiết bị không dây liên kết vào AP đó. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Để các thiết bị tìm thấy mạng Wi-Fi, Access Point sẽ định kỳ phát quảng bá các khung quản lý chứa tên mạng (SSID) và địa chỉ MAC của nó. Khung này gọi là gì?",
      "options": [
        "Beacon frame (Khung báo hiệu)",
        "Data frame",
        "RST frame",
        "ICMP Echo frame"
      ],
      "ans": 0,
      "explain": "Access Point định kỳ phát quảng bá các khung báo hiệu Beacon frame chứa SSID và địa chỉ MAC của AP để các thiết bị dò tìm mạng (Passive Scanning). [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Trong cơ chế CSMA/CA của 802.11, khoảng thời gian chờ ngắn nhất giữa các khung, được dùng để ưu tiên cho việc gửi ngay lập tức các khung điều khiển như ACK hoặc CTS, được gọi là gì?",
      "options": [
        "DIFS (Distributed Inter-frame Space)",
        "SIFS (Short Inter-frame Space)",
        "EIFS",
        "Slot time"
      ],
      "ans": 1,
      "explain": "SIFS (Short Inter-frame Space) là khoảng thời gian chờ ngắn nhất (ngắn hơn DIFS) dùng để ưu tiên truyền ngay các khung điều khiển quan trọng như ACK hoặc CTS. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Mạng không dây mà trong đó các máy trạm liên kết và trao đổi dữ liệu trực tiếp với nhau ngang hàng mà KHÔNG cần thông qua bất kỳ Access Point nào được gọi là chế độ gì?",
      "options": [
        "Infrastructure mode",
        "Ad-hoc mode (IBSS - Independent BSS)",
        "Trunking mode",
        "Roaming mode"
      ],
      "ans": 1,
      "explain": "Chế độ Ad-hoc (IBSS - Independent BSS) cho phép các máy trạm không dây tự liên kết và truyền dữ liệu trực tiếp ngang hàng mà không cần Access Point. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Tại sao giao thức MAC của 802.11 bắt buộc bên nhận phải gửi lại một khung xác nhận (Link-layer ACK) cho mỗi khung dữ liệu unicast nhận được thành công?",
      "options": [
        "Để làm chậm tốc độ mạng",
        "Vì môi trường không dây có tỷ lệ lỗi bit (BER) rất cao và không phát hiện được đụng độ khi đang phát, nên cần ACK ngay ở tầng liên kết để xác nhận và truyền lại nhanh nếu mất gói",
        "Để thay thế hoàn toàn cho giao thức TCP",
        "Để cấp phát địa chỉ IP"
      ],
      "ans": 1,
      "explain": "Vì sóng vô tuyến có tỷ lệ lỗi bit (BER) cao và không thể tự phát hiện va chạm khi đang phát, 802.11 bắt buộc bên nhận gửi Link-layer ACK để xác nhận và truyền lại kịp thời. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "Trong cơ chế quét chủ động (Active Scanning) để tìm mạng Wi-Fi, máy trạm (host) sẽ chủ động phát đi khung tin nào và chờ nhận lại khung tin nào từ các Access Point?",
      "options": [
        "Phát Beacon, chờ nhận ACK",
        "Phát Probe Request (Yêu cầu thăm dò), chờ nhận Probe Response (Phản hồi thăm dò) từ AP",
        "Phát ARP Request, chờ ARP Reply",
        "Phát SYN, chờ SYN-ACK"
      ],
      "ans": 1,
      "explain": "Trong quét chủ động (Active Scanning), máy trạm phát quảng bá Probe Request trên các kênh và lắng nghe khung Probe Response trả về từ các AP. [Xem Cheatsheet Chương 7, trang 2]"
    },
    {
      "q": "[Đề HK251] Trong khung dữ liệu IEEE 802.11 (Wi-Fi) ở chế độ Infrastructure, trường Address 3 dùng để lưu địa chỉ nào?",
      "options": [
        "Địa chỉ IP của máy chủ DNS",
        "Địa chỉ MAC broadcast của toàn mạng",
        "Địa chỉ MAC của giao diện router mà Access Point kết nối tới (phục vụ chuyển đổi giữa khung 802.11 và Ethernet 802.3)",
        "Địa chỉ MAC của máy trạm đang ở chế độ ngủ"
      ],
      "ans": 2,
      "explain": "Trong 802.11, Address 1 là MAC bên thu vô tuyến, Address 2 là MAC bên phát vô tuyến, còn Address 3 lưu MAC của cổng router (hoặc nguồn/đích ngoài BSS) giúp AP chuyển đổi liền mạch sang khung Ethernet 802.3. [Xem Cheatsheet Chương 7, trang 3]"
    },
    {
      "q": "Trong cấu trúc khung dữ liệu (Frame) của chuẩn không dây IEEE 802.11 có chứa tối đa bao nhiêu trường địa chỉ MAC?",
      "options": [
        "1",
        "2",
        "3",
        "4 (Address 1, Address 2, Address 3, và Address 4 dùng trong chế độ WDS/Ad-hoc cầu nối)"
      ],
      "ans": 3,
      "explain": "Cấu trúc khung IEEE 802.11 hỗ trợ tối đa 4 trường địa chỉ MAC (Address 1–3 dùng cho truyền qua AP tới mạng có dây; Address 4 dùng cho chế độ Ad-hoc / WDS giữa các AP). [Xem Cheatsheet Chương 7, trang 3]"
    },
    {
      "q": "[Đề HK252] Trong Mobile IP, cơ chế định tuyến trực tiếp (Direct Routing) cho phép gửi dữ liệu tới thiết bị di động mà không phải đi vòng qua mạng nhà chủ yếu giải quyết vấn đề nào?",
      "options": [
        "Routing Loop",
        "Vấn đề định tuyến tam giác (Triangle Routing Problem)",
        "Count-to-Infinity Problem",
        "Hidden Terminal Problem"
      ],
      "ans": 1,
      "explain": "Định tuyến gián tiếp buộc mọi gói đi vòng qua Home Agent (tạo đường tam giác dài); Direct Routing hỏi COA một lần rồi gửi thẳng tới mạng khách để khắc phục Triangle Routing Problem. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Quá trình một thiết bị di động di chuyển từ vùng phủ sóng của trạm gốc (Base Station / AP) này sang vùng phủ sóng của một trạm gốc khác mà vẫn duy trì kết nối đang diễn ra gọi là gì?",
      "options": [
        "Handoff / Handover (Chuyển giao)",
        "Fragmentation (Phân mảnh)",
        "Encapsulation (Đóng gói)",
        "Port Forwarding"
      ],
      "ans": 0,
      "explain": "Handoff / Handover (Chuyển giao) là quá trình chuyển kết nối vô tuyến của thiết bị di động từ trạm gốc/AP cũ sang trạm mới mà không làm gián đoạn phiên truyền. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Trong kiến trúc mạng di động (Mobile IP / Cellular), cơ sở dữ liệu nằm tại mạng nhà (Home network) có nhiệm vụ lưu trữ thông tin thuê bao lâu dài và vị trí hiện tại của thuê bao di động được gọi là gì?",
      "options": [
        "VLR (Visitor Location Register)",
        "HLR (Home Location Register) / Home Agent",
        "DNS Server",
        "NAT Table"
      ],
      "ans": 1,
      "explain": "HLR (Home Location Register) / Home Agent tại mạng nhà (Home Network) lưu thông tin thuê bao thường trú và cập nhật vị trí hiện tại của thiết bị di động. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Khi một người dùng di động di chuyển sang một mạng khách (Foreign network / Visited network), cơ sở dữ liệu tại mạng khách giúp quản lý thông tin tạm thời của người dùng đó gọi là gì?",
      "options": [
        "HLR",
        "VLR (Visitor Location Register) / Foreign Agent",
        "DHCP Pool",
        "MAC Table"
      ],
      "ans": 1,
      "explain": "VLR (Visitor Location Register) / Foreign Agent đặt tại mạng khách (Foreign Network) quản lý tạm thời thông tin của các thuê bao đang chuyển vùng vào đó. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Trong định tuyến cho thiết bị di động (Mobile IP), phương pháp mà người gửi (Correspondent) gửi gói tin tới địa chỉ cố định ở mạng nhà (Home Agent), sau đó Home Agent đóng gói và chuyển tiếp (tunnel) gói tin tới vị trí hiện tại của thiết bị di động gọi là gì?",
      "options": [
        "Định tuyến trực tiếp (Direct routing)",
        "Định tuyến gián tiếp (Indirect routing / Triangle routing)",
        "Định tuyến tĩnh (Static routing)",
        "Flooding"
      ],
      "ans": 1,
      "explain": "Trong định tuyến gián tiếp (Indirect / Triangle routing), gói tin đi tới Home Agent tại mạng nhà trước rồi mới được Home Agent tunnel chuyển tiếp tới COA ở mạng khách. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Địa chỉ IP tạm thời được cấp cho một nút di động khi nó đang chuyển vùng (roaming) bên trong một mạng khách (Foreign network) được gọi là địa chỉ gì?",
      "options": [
        "Permanent address (Địa chỉ thường trú)",
        "COA (Care-of Address - Địa chỉ tạm trú)",
        "Loopback address",
        "Broadcast address"
      ],
      "ans": 1,
      "explain": "COA (Care-of Address - Địa chỉ tạm trú) là địa chỉ IP tạm thời cấp cho thiết bị di động khi nó chuyển vùng (roaming) vào một mạng khách. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Trong kiến trúc mạng di động thế hệ thứ 4 (4G LTE), thành phần trạm gốc vô tuyến giao tiếp trực tiếp với thiết bị người dùng (UE) có tên gọi kỹ thuật là gì?",
      "options": [
        "BTS",
        "NodeB",
        "eNodeB (Evolved Node B)",
        "gNodeB"
      ],
      "ans": 2,
      "explain": "Trong mạng di động 4G LTE, trạm gốc vô tuyến giao tiếp với thiết bị người dùng (UE) gọi là eNodeB (còn trong 5G NR là gNodeB). [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "[Trọng tâm Slide Ch.7] Trong kiến trúc mạng lõi 5G (5G Core), thành phần nào đảm nhiệm vai trò chuyển tiếp gói dữ liệu mặt phẳng người dùng (User Plane) giữa RAN và Internet?",
      "options": [
        "AMF (Access and Mobility Management Function)",
        "SMF (Session Management Function)",
        "UPF (User Plane Function)",
        "AUSF (Authentication Server Function)"
      ],
      "ans": 2,
      "explain": "5G tách Control Plane (AMF quản lý truy nhập/di động, SMF quản lý phiên PDU, AUSF xác thực) khỏi User Plane, trong đó UPF chuyển tiếp trực tiếp gói dữ liệu người dùng ra Internet. [Xem Cheatsheet Chương 7, trang 4]"
    },
    {
      "q": "Cơ chế truyền dữ liệu một-tới-nhiều (one-to-many) từ một nguồn đến một nhóm thiết bị xác định được gọi là gì?",
      "options": [
        "Unicast",
        "Multicast",
        "Broadcast",
        "Anycast"
      ],
      "ans": 1,
      "explain": "Multicast là cơ chế truyền một-tới-nhiều (one-to-many) từ một nguồn tới một nhóm thiết bị đích xác định (khác Broadcast là gửi tới tất cả). [Xem Cheatsheet Chương 5, trang 4]"
    }
  ],
  "Chương 8: Tầng Vật lý và An ninh mạng (Physical & Security)": [
    {
      "q": "[Đề HK252] Trong mật mã học hiện đại (nguyên lý Kerckhoffs), giải thuật mã hóa thường được công khai rộng rãi. Vậy yếu tố nào quyết định việc bản mã có bị kẻ tấn công giải ra hay không?",
      "options": [
        "Khóa (Key) dùng để mã hóa và giải mã",
        "Độ dài của bản rõ",
        "Giao thức tầng vận chuyển được sử dụng",
        "Tốc độ đường truyền giữa hai bên"
      ],
      "ans": 0,
      "explain": "Thuật toán mã hóa (như AES, RSA) luôn được công khai để kiểm chứng độ an toàn; toàn bộ bí mật của hệ mật mã nằm ở Khóa (Key) được giữ bí mật. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[Đề HK251] Trong các giao thức xác thực an ninh mạng, giá trị Nonce (Number used once) được đưa vào nhằm mục đích chính gì?",
      "options": [
        "Tăng tốc độ mã hóa của thuật toán RSA",
        "Ngăn kẻ tấn công ghi lại và phát lại (Replay Attack) bản tin xác thực đã mã hóa từ phiên trước",
        "Thay thế hoàn toàn cho chứng chỉ số CA",
        "Nén kích thước khóa phiên AES"
      ],
      "ans": 1,
      "explain": "Nonce là số ngẫu nhiên chỉ dùng đúng 1 lần trong một phiên xác thực, đảm bảo bản tin phản hồi là 'tươi mới' và ngăn chặn tấn công phát lại (Playback/Replay Attack). [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[Đề HK251] Đặc điểm nào sau đây mô tả đúng về phương pháp mã hóa đối xứng (Symmetric Encryption)?",
      "options": [
        "Sử dụng hai khóa khác nhau cho quá trình mã hóa và giải mã.",
        "Khóa mã hóa được công khai cho tất cả người dùng.",
        "Khóa dùng để mã hóa và giải mã là cùng một khóa và phải được giữ bí mật.",
        "Không cần sử dụng khóa trong quá trình mã hóa."
      ],
      "ans": 2,
      "explain": "Mã hóa đối xứng (Symmetric Encryption) dùng chung duy nhất một khóa bí mật cho cả quá trình mã hóa và giải mã. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "[Đề HK251] Việc sử dụng khóa riêng (Private Key) để tạo chữ ký số (Digital Signature) chủ yếu cung cấp những thuộc tính bảo mật nào (vượt trội hơn MAC dùng khóa chung)?",
      "options": [
        "Routing và Forwarding",
        "Fragmentation và Reassembly",
        "Xác thực (Authentication) và Chống chối bỏ (Non-repudiation)",
        "Mã hóa dữ liệu và Ghép kênh"
      ],
      "ans": 2,
      "explain": "Vì chỉ duy nhất người gửi sở hữu Private Key để tạo chữ ký số nên ngoài xác thực và toàn vẹn, chữ ký số còn cung cấp tính chống chối bỏ (Non-repudiation — người gửi không thể phủ nhận mình đã ký). [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "Trong kiến trúc mã hóa khóa công khai (Public-key), để BẢO MẬT nội dung dữ liệu trong quá trình gửi tin (chỉ người nhận mới đọc được), người gửi sẽ mã hóa bằng khóa nào?",
      "options": [
        "Sử dụng Public key của mình",
        "Sử dụng Private key của mình",
        "Sử dụng Public key (Khóa công khai) của người nhận",
        "Sử dụng Private key của người nhận"
      ],
      "ans": 2,
      "explain": "Để bảo mật nội dung trong mã hóa khóa công khai (chỉ người nhận đọc được), người gửi mã hóa bằng Public Key của người nhận để người nhận dùng Private Key của họ giải mã. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "Giả sử có một nhóm N người. Mỗi người muốn giao tiếp bảo mật riêng tư với tất cả (N - 1) người còn lại bằng MÃ HÓA KHÓA ĐỐI XỨNG (không ai ngoài 2 người giao tiếp đọc được). Hệ thống cần tổng cộng ít nhất bao nhiêu khóa bí mật?",
      "options": [
        "N",
        "N * (N - 1) / 2",
        "2N",
        "1"
      ],
      "ans": 1,
      "explain": "Với mã hóa đối xứng, mỗi cặp trong N người cần 1 khóa chung riêng biệt ⇒ số khóa tối thiểu bằng tổ hợp C(N, 2) = N × (N - 1) / 2. [Xem Cheatsheet Chương 8, trang 1]"
    },
    {
      "q": "Trong phương pháp tạo chữ ký số (Digital Signature) sử dụng mã hóa khóa công khai (Public-key cryptography), để KÝ lên thông điệp, người gửi sẽ dùng khóa nào?",
      "options": [
        "Sử dụng Public key của mình",
        "Sử dụng Private key (Khóa cá nhân/bí mật) của chính mình",
        "Sử dụng Public key của người nhận",
        "Sử dụng Private key của người nhận"
      ],
      "ans": 1,
      "explain": "Để tạo chữ ký số (Digital Signature), người gửi dùng Private Key (khóa riêng) của chính mình ký lên giá trị băm thông điệp; người nhận dùng Public Key của người gửi để kiểm tra. [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "Giả sử có một nhóm N người muốn giao tiếp bảo mật với nhau bằng MÃ HÓA KHÓA CÔNG KHAI (Public-key). Mỗi người sở hữu 1 cặp khóa (Public, Private). Tổng cộng có bao nhiêu khóa đơn lẻ được tạo ra trong toàn hệ thống?",
      "options": [
        "N",
        "N * (N - 1) / 2",
        "2N (Mỗi người có 1 Public key và 1 Private key)",
        "N^2"
      ],
      "ans": 2,
      "explain": "Với mã hóa khóa công khai, mỗi người chỉ cần 1 cặp khóa (1 Public Key + 1 Private Key) ⇒ tổng cộng toàn hệ thống có 2N khóa đơn lẻ. [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "[Đề 132 / 2009] Ưu điểm nổi bật của giải thuật mã hóa khóa công khai (Public-key) khi so sánh với mã hóa khóa đối xứng (Symmetric-key) là gì?",
      "options": [
        "Thời gian mã hóa/giải mã nhanh hơn nhiều",
        "Dễ sử dụng, phân phối và quản lý khóa hơn (không cần chia sẻ khóa bí mật trước trên kênh an toàn)",
        "Độ dài khóa luôn ngắn hơn",
        "Không cần tính toán số học mô-đun"
      ],
      "ans": 1,
      "explain": "Mã hóa khóa công khai chậm hơn nhiều so với đối xứng, nhưng vượt trội ở khả năng phân phối/quản lý khóa (2N khóa thay vì N(N-1)/2) và hỗ trợ chữ ký số. [Lưu ý đáp án đề cũ: File PDF Đề 132 (2017) Câu 11 bôi đậm C (mức độ an toàn cao hơn), còn Đề 2009 Câu 42 bôi sai D (tất cả đều đúng).] [Xem Cheatsheet Chương 8, trang 1–2]"
    },
    {
      "q": "Chọn câu trả lời ĐÚNG khi nói về tính chất của hàm băm mật mã học h = H(x) (Cryptographic Hash Function):",
      "options": [
        "Chuỗi đầu vào x có độ dài khác nhau sẽ cho ra chuỗi băm h có độ dài thay đổi theo",
        "Từ giá trị băm h, rất dễ dàng tính ngược lại được chuỗi gốc x",
        "Hàm băm tạo ra chuỗi đầu ra có độ dài cố định và được sử dụng để kiểm chứng tính toàn vẹn của thông điệp (Message Integrity)",
        "Hàm băm dùng để nén file nhạc"
      ],
      "ans": 2,
      "explain": "Hàm băm mật mã h = H(x) luôn sinh chuỗi đầu ra độ dài cố định bất kể đầu vào, có tính một chiều và được dùng để kiểm chứng tính toàn vẹn thông điệp. [Xem Cheatsheet Chương 8, trang 2]"
    },
    {
      "q": "[Đề HK252] Để tạo và kiểm tra mã xác thực thông điệp HMAC, bên gửi và bên nhận phải cùng nắm giữ một chuỗi bit bí mật. Chuỗi bí mật đó đóng vai trò gì?",
      "options": [
        "Là một khóa đối xứng được chia sẻ trước giữa hai bên",
        "Là khóa công khai của bên nhận mà ai cũng biết",
        "Là khóa riêng của bên gửi mà bên nhận không cần biết",
        "Là giá trị băm trần của thông điệp gốc"
      ],
      "ans": 0,
      "explain": "MAC/HMAC tạo ra bằng cách băm thông điệp kết hợp với một khóa bí mật đối xứng chia sẻ trước giữa bên gửi và bên nhận để xác thực nguồn và kiểm tra toàn vẹn. [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "[Đề HK251] Một hàm băm mật mã H có tính chất Kháng va chạm (Collision Resistance) khi nào?",
      "options": [
        "Rất khó tìm x từ giá trị H(x)",
        "Mọi đầu vào khác nhau luôn cho độ dài đầu ra khác nhau",
        "Rất khó tìm hai giá trị đầu vào khác nhau x ≠ y sao cho H(x) = H(y)",
        "Không thể khôi phục khóa bí mật từ bản mã"
      ],
      "ans": 2,
      "explain": "Collision Resistance (Tính kháng va chạm) của hàm băm mật mã phát biểu rằng về mặt tính toán rất khó tìm được bất kỳ cặp thông điệp khác nhau x ≠ y nào tạo ra cùng một giá trị băm H(x) = H(y). [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "Giao thức bảo mật TLS (Transport Layer Security — thay thế cho SSL cũ) được hiện thực tại vị trí nào và sử dụng kỹ thuật mã hóa gì?",
      "options": [
        "Hoạt động ở tầng Vật lý, chỉ dùng mã hóa đối xứng",
        "Hoạt động ở ngay trên tầng Giao vận (gắn với tầng Ứng dụng), kết hợp cả hai giải thuật Public-key (để trao đổi khóa/xác thực) và Symmetric-key (để mã hóa dữ liệu phiên)",
        "Hoạt động ở tầng Mạng, không dùng khóa",
        "Chỉ dùng cho giao thức UDP"
      ],
      "ans": 1,
      "explain": "Theo Slide Ch.8 (v9.0), TLS (thay thế SSL đã ngừng dùng từ 2015) hoạt động ngay trên tầng Transport (giữa HTTP và TCP), kết hợp cả Public-key (xác thực CA & thỏa thuận khóa khi bắt tay) và Symmetric-key (mã hóa dữ liệu phiên nhanh). [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "Để tăng tính bảo mật khi truy cập các trang Web nhạy cảm, người ta dùng giao thức HTTPS. Giao thức này thực chất là HTTP kết hợp với giao thức bảo mật nào và chạy trên cổng mặc định bao nhiêu?",
      "options": [
        "Kết hợp với TLS (trước đây gọi là SSL) trên cổng TCP 443",
        "Kết hợp với IPsec trên cổng TCP 80",
        "Kết hợp với SSH trên cổng 22",
        "Kết hợp với FTP trên cổng 21"
      ],
      "ans": 0,
      "explain": "HTTPS là giao thức HTTP chạy trên lớp bảo mật TLS (thay thế SSL đã ngừng dùng từ 2015), sử dụng cổng mặc định TCP 443 (theo Slide Ch.8 v9.0, HTTP/3 tích hợp TLS trong QUIC chạy trên UDP 443). [Xem Cheatsheet Chương 8, trang 3]"
    },
    {
      "q": "Phương pháp hoặc hệ thống nào dùng để ngăn chặn các thâm nhập trái phép từ bên ngoài vào mạng nội bộ và có thể lọc bỏ các gói tin dựa trên danh sách quy tắc xác định trước?",
      "options": [
        "Compression (Nén dữ liệu)",
        "Physical Protection",
        "Firewall (Tường lửa)",
        "Chuyển mạch VLAN"
      ],
      "ans": 2,
      "explain": "Firewall (Tường lửa) bảo vệ mạng nội bộ trước các truy cập trái phép từ bên ngoài bằng cách kiểm tra và lọc gói tin theo danh sách quy tắc (ACL). [Xem Cheatsheet Chương 8, trang 4]"
    },
    {
      "q": "Tiêu chuẩn WPA2 / WPA3 được sử dụng để cung cấp cơ chế bảo mật và mã hóa cho loại mạng nào?",
      "options": [
        "Mạng cáp đồng Ethernet",
        "Mạng Bluetooth cá nhân",
        "Mạng LAN không dây (Wireless LAN / Wi-Fi)",
        "Cáp quang nội bộ"
      ],
      "ans": 2,
      "explain": "WPA2 và WPA3 là các chuẩn bảo mật cung cấp xác thực và mã hóa đường truyền vô tuyến cho mạng LAN không dây (Wireless LAN / Wi-Fi). [Xem Cheatsheet Chương 8, trang 4]"
    },
    {
      "q": "[Đề 2009] Cho sơ đồ tường lửa R1 và R2 như hình. Cần cấu hình thế nào để CHO PHÉP kết nối Telnet từ bên ngoài vào net2, nhưng CHẶN tất cả Telnet vào các host ở net1 và CHẶN Telnet từ net2 sang net1?",
      "image": "./images/extracted/2009/images/image4.jpeg",
      "options": [
        "R1 và R2 đều chặn toàn bộ các kết nối Telnet",
        "R1 cho qua Telnet nhưng các host net1 không cài Telnet; R2 chặn outbound",
        "R1 chặn inbound Telnet; R2 chặn outbound Telnet",
        "R1 chặn inbound Telnet tới net1 nhưng cho phép forward Telnet trên đường hướng tới R2 (net2); R2 chặn outbound Telnet từ net2 sang net1"
      ],
      "ans": 3,
      "explain": "Vì mọi lưu lượng từ ngoài vào net2 đều phải đi qua R1 trước, R1 phải cho phép chuyển tiếp Telnet có đích là net2 (chỉ chặn đích là net1), còn R2 chặn chiều outbound Telnet từ net2 đi về net1. [Xem Cheatsheet Chương 8, trang 4]"
    },
    {
      "q": "[Đề HK252] Kẻ tấn công liên tục gửi tới máy chủ một lượng lớn segment TCP mang cờ SYN nhưng không bao giờ hoàn tất bắt tay 3 bước, làm cạn tài nguyên kết nối và ngăn người dùng hợp lệ truy cập. Đây là kiểu tấn công nào?",
      "options": [
        "IP Spoofing",
        "Tấn công từ chối dịch vụ kiểu SYN Flooding",
        "Packet Sniffing",
        "Man-in-the-Middle"
      ],
      "ans": 1,
      "explain": "SYN Flooding là dạng tấn công DoS khai thác bắt tay 3 bước TCP bằng cách gửi ồ ạt gói SYN khiến server cấp phát tài nguyên cho hàng loạt kết nối mở dở dang (half-open) đến khi cạn kiệt. [Xem Cheatsheet Chương 8, trang 5]"
    },
    {
      "q": "Phần mềm độc hại Trojan Horse (Con ngựa thành Troia) lây nhiễm vào hệ thống bằng cách nào?",
      "options": [
        "Tự động nhân bản và lây lan qua lỗ hổng mạng mà không cần người dùng thao tác",
        "Là phần mã độc ẩn mình bên trong một phần mềm nhìn có vẻ hữu dụng/hợp pháp để lừa người dùng tải về và cài đặt",
        "Gắn trực tiếp vào phần cứng của chuột máy tính",
        "Trojan hoàn toàn vô hại"
      ],
      "ans": 1,
      "explain": "Trojan Horse là mã độc ẩn mình bên trong một phần mềm nhìn có vẻ hữu ích để đánh lừa người dùng tự tải về và cài đặt (khác Worm tự lan qua mạng). [Xem Cheatsheet Chương 8, trang 5]"
    },
    {
      "q": "[Trọng tâm Slide Ch.8] Trong bộ giao thức bảo mật tầng mạng IPsec, sự khác biệt chính giữa giao thức AH (Authentication Header) và ESP (Encapsulating Security Payload) là gì?",
      "options": [
        "AH chỉ cung cấp xác thực nguồn và toàn vẹn (không mã hóa), còn ESP cung cấp cả tính bí mật (mã hóa) lẫn xác thực/toàn vẹn",
        "AH mã hóa toàn bộ gói tin, còn ESP không hỗ trợ mã hóa",
        "Cả AH và ESP đều hoạt động ở tầng Ứng dụng",
        "AH dùng cho VPN còn ESP chỉ dùng cho Wi-Fi"
      ],
      "ans": 0,
      "explain": "Trong IPsec (tầng Network): AH chỉ bảo vệ xác thực nguồn và toàn vẹn dữ liệu; ESP bảo vệ cả bí mật (mã hóa), xác thực và toàn vẹn (ESP Tunnel Mode là nền tảng phổ biến của VPN). [Xem Cheatsheet Chương 8, trang 5]"
    },
    {
      "q": "Phương pháp mã hóa đường truyền (Line encoding) nào được sử dụng trong mạng 10Base-T Ethernet, trong đó bit 0 và bit 1 được biểu diễn bằng sự chuyển dịch mức điện áp (voltage transitions) ngay tại chính giữa mỗi chu kỳ bit để vừa mang dữ liệu vừa đồng bộ xung nhịp?",
      "options": [
        "Mã hóa NRZ (Non-Return to Zero)",
        "Mã hóa Manchester",
        "Mã hóa 4B/5B",
        "Mã hóa ánh sáng"
      ],
      "ans": 1,
      "explain": "Mã hóa Manchester (dùng trong 10BASE-T) biểu diễn bit bằng sự chuyển mức điện áp ngay giữa mỗi chu kỳ bit, giúp vừa truyền dữ liệu vừa tự đồng bộ đồng hồ. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Phương pháp mã hóa nhóm 4B/5B (dùng trong 100Base-TX Fast Ethernet) hoạt động như thế nào?",
      "options": [
        "Chuyển đổi 4 bytes thành 5 bytes",
        "Ánh xạ mỗi nhóm 4 bits dữ liệu (nibble) thành một ký hiệu mã 5 bits (symbol) để truyền đi nhằm đảm bảo luôn có sự chuyển mức tín hiệu giúp đồng bộ đồng hồ",
        "Giảm kích thước dữ liệu từ 5 bits xuống 4 bits",
        "Dùng 4 dây phát và 5 dây thu"
      ],
      "ans": 1,
      "explain": "Mã hóa 4B/5B (dùng trong 100BASE-TX) ánh xạ mỗi nhóm 4 bit dữ liệu thành ký hiệu 5 bit có đủ chuyển mức tín hiệu để duy trì đồng bộ đồng hồ. [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Ba chức năng cơ bản nhất được định nghĩa tại Tầng Vật lý (Physical Layer) là gì?",
      "options": [
        "Định tuyến, Chuyển mạch, và Kiểm soát luồng",
        "Các thành phần vật lý (cáp, đầu nối), Mã hóa dữ liệu (Data encoding - chuyển bit thành mẫu mã), và Báo hiệu (Signaling - tạo tín hiệu điện/quang/vô tuyến)",
        "Phân mảnh, Đóng gói IP, và Kiểm tra lỗi CRC",
        "Nén dữ liệu, Mã hóa bảo mật, và Quản lý phiên"
      ],
      "ans": 1,
      "explain": "Tầng Vật lý (Physical Layer) định nghĩa 3 thành phần cơ bản: phần cứng vật lý (cáp, đầu nối), mã hóa dữ liệu (encoding) và báo hiệu tín hiệu (signaling). [Xem Cheatsheet Chương 1, trang 6]"
    },
    {
      "q": "Loại cáp xoắn đôi được sử dụng phổ biến nhất trong các mạng Ethernet LAN truyền thống là gì?",
      "options": [
        "UTP (Unshielded Twisted Pair - ví dụ CAT5e, CAT6)",
        "Cáp đồng trục dày",
        "Cáp điện thoại 2 sợi",
        "Cáp quang biển"
      ],
      "ans": 0,
      "explain": "Cáp xoắn đôi không bọc chống nhiễu UTP (như CAT5e, CAT6) là loại cáp phổ biến nhất trong mạng Ethernet LAN nhờ giá rẻ và dễ lắp đặt. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Để kết nối trực tiếp hai thiết bị CÙNG LOẠI với nhau (ví dụ: PC nối trực tiếp với PC, hoặc Router nối với Router khi không có Auto-MDIX), ta phải sử dụng kiểu bấm cáp nào?",
      "options": [
        "Cáp chéo (Crossover Cable)",
        "Cáp Rollover (Console)",
        "Cáp thẳng (Straight-through Cable)",
        "Cáp đồng trục"
      ],
      "ans": 0,
      "explain": "Khi nối trực tiếp hai thiết bị cùng loại (PC–PC, Switch–Switch, Router–Router không có Auto-MDIX), phải dùng cáp chéo (Crossover) để chân phát (Tx) nối sang chân thu (Rx). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Độ dài tối đa theo tiêu chuẩn cho phép khi sử dụng dây cáp mạng đồng xoắn đôi UTP trong mạng Ethernet LAN là bao nhiêu mét?",
      "options": [
        "100 mét",
        "185 mét",
        "200 mét",
        "500 mét"
      ],
      "ans": 0,
      "explain": "Theo tiêu chuẩn IEEE 802.3 cho cáp đồng xoắn đôi UTP (Ethernet), chiều dài tối đa một đoạn cáp là 100 mét để tránh suy hao quá mức. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Để kết nối hai thiết bị KHÁC LOẠI ở các tầng khác nhau (ví dụ: Máy tính nối vào Switch, hoặc Switch nối vào Router), ta thường dùng kiểu cáp nào?",
      "options": [
        "Cáp chéo (Crossover Cable)",
        "Cáp thẳng (Straight-through Cable)",
        "Cáp Rollover",
        "Cáp quang đơn mốt"
      ],
      "ans": 1,
      "explain": "Khi nối hai thiết bị khác loại (như PC–Switch hoặc Switch–Router), ta sử dụng cáp bấm thẳng (Straight-through cable). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Cáp UTP được sử dụng phổ biến với loại đầu nối (connector) chuẩn nào?",
      "options": [
        "RJ-45",
        "BNC",
        "ST / SC",
        "DB-9"
      ],
      "ans": 0,
      "explain": "Cáp đồng xoắn đôi UTP trong mạng Ethernet LAN sử dụng chuẩn đầu bấm 8 chân RJ-45. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Chữ cái 'T' trong tên chuẩn mạng Ethernet 100BASE-TX biểu diễn cho thông tin gì?",
      "options": [
        "Tốc độ truyền (Transmission speed)",
        "Bộ chuyển đổi đầu cuối (Terminal adapter)",
        "Cáp xoắn đôi (Twisted-pair cable)",
        "Tín hiệu truyền hai chiều (Twin direction)"
      ],
      "ans": 2,
      "explain": "Trong chuẩn 100BASE-TX: 100 = 100 Mbps, BASE = băng tần cơ sở (Baseband), T = Twisted-pair (cáp xoắn đôi). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Một điểm khác biệt vật lý quan trọng giúp cáp UTP CAT 5 / CAT 6 chống nhiễu tốt hơn và truyền tốc độ cao hơn so với cáp UTP CAT 3 là gì?",
      "options": [
        "Cáp CAT 3 có nhiều sợi dây đồng hơn",
        "Cáp CAT 5 có 16 sợi dây đồng",
        "Với cùng một đơn vị chiều dài, các cặp dây trong cáp UTP CAT 5 / CAT 6 được xoắn vào nhau nhiều vòng hơn (mật độ xoắn cao hơn)",
        "Cáp CAT 5 làm bằng nhôm"
      ],
      "ans": 2,
      "explain": "Trên cùng một đơn vị chiều dài, các cặp dây trong cáp UTP CAT 5 / CAT 6 được xoắn nhiều vòng hơn CAT 3, giúp triệt tiêu nhiễu xuyên âm (crosstalk) tốt hơn và hỗ trợ tốc độ cao hơn. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Loại cáp xoắn đôi nào có thêm các lớp vỏ bọc kim loại (shielding) chống nhiễu điện từ (EMI) và nhiễu tần số vô tuyến (RFI) tốt hơn cáp UTP?",
      "options": [
        "Cáp STP (Shielded Twisted-Pair)",
        "Cáp Coaxial",
        "Cáp đơn mốt",
        "Cáp Rollover"
      ],
      "ans": 0,
      "explain": "Cáp STP (Shielded Twisted-Pair) có thêm lớp vỏ bọc kim loại giúp chống nhiễu điện từ (EMI) và nhiễu tần số vô tuyến (RFI) tốt hơn UTP. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Loại cáp quang nào có đường kính lõi lớn (50 hoặc 62.5 microns), sử dụng nguồn sáng LED, cho phép nhiều tia sáng phản xạ truyền đồng thời nhưng có độ tán sắc cao (chỉ truyền xa tối đa khoảng vài trăm mét đến 2km)?",
      "options": [
        "Single-mode Fiber (SMF - Cáp quang đơn mốt)",
        "Multimode Fiber (MMF - Cáp quang đa mốt)",
        "Cáp đồng trục RG-58",
        "Cáp UTP Cat6"
      ],
      "ans": 1,
      "explain": "Cáp quang đa mốt Multimode Fiber (MMF) có lõi lớn (50–62.5 µm), dùng nguồn sáng LED cho nhiều tia phản xạ nhưng bị tán sắc nên chỉ truyền cự ly ngắn (tối đa ~2 km). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Loại cáp quang nào có lõi cực nhỏ (khoảng 9 microns), sử dụng tia Laser làm nguồn phát một tia sáng duy nhất đi thẳng, giúp truyền dữ liệu đi rất xa (hàng chục đến hàng trăm km) cho các mạng đường trục và viễn thông?",
      "options": [
        "Multimode Fiber (MMF)",
        "Single-mode Fiber (SMF - Cáp quang đơn mốt)",
        "Shielded Twisted-Pair (STP)",
        "Twinaxial"
      ],
      "ans": 1,
      "explain": "Cáp quang đơn mốt Single-mode Fiber (SMF) có lõi rất nhỏ (~9 µm), dùng tia Laser truyền một tia sáng duy nhất đi rất xa (hàng chục đến trăm km). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Tại sao trong một kết nối cáp quang tiêu chuẩn, người ta luôn phải sử dụng một cặp gồm 2 sợi cáp quang (two strands of fiber)?",
      "options": [
        "Một sợi để dẫn điện nguồn, một sợi để truyền dữ liệu",
        "Vì mỗi sợi quang chỉ truyền được ánh sáng theo một chiều, nên cần 2 sợi (1 sợi phát Tx, 1 sợi thu Rx) để hỗ trợ kết nối song công toàn phần (Full-duplex)",
        "Để dự phòng khi 1 sợi bị đứt",
        "Để chống nhiễu chéo (crosstalk)"
      ],
      "ans": 1,
      "explain": "Mỗi sợi quang chỉ truyền ánh sáng theo một chiều, vì vậy cần một cặp 2 sợi (1 sợi phát Tx, 1 sợi thu Rx) để thiết lập liên kết song công toàn phần (Full-duplex). [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Hiện tượng nhiễu tín hiệu gây ra bởi từ trường của một cặp dây dẫn tác động sang cặp dây dẫn nằm kế bên cạnh nó trong cùng một bó cáp được gọi là gì?",
      "options": [
        "Attenuation (Suy hao)",
        "Dispersion (Tán sắc)",
        "Crosstalk (Nhiễu xuyên âm / Nhiễu chéo)",
        "Latency (Độ trễ)"
      ],
      "ans": 2,
      "explain": "Crosstalk (Nhiễu xuyên âm / nhiễu chéo) là hiện tượng từ trường từ cặp dây dẫn này gây nhiễu sang cặp dây nằm cạnh nó trong cùng bó cáp. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Loại cáp đặc biệt của Cisco (thường có màu xanh nhạt) có thứ tự các chân ở hai đầu đảo ngược hoàn toàn (chân 1 nối chân 8...), dùng để nối cổng Serial của máy tính vào cổng Console của Router/Switch để cấu hình thiết bị gọi là cáp gì?",
      "options": [
        "Cáp thẳng (Straight-through)",
        "Cáp chéo (Crossover)",
        "Cáp Rollover (Console cable)",
        "Cáp đồng trục"
      ],
      "ans": 2,
      "explain": "Cáp Rollover (Console cable) của Cisco có thứ tự chân đảo ngược (1–8, 2–7...) dùng để nối máy tính vào cổng Console quản trị Router/Switch. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Hiện tượng một xung ánh sáng khi truyền đi trong sợi cáp quang bị trải rộng ra (bị nhòe đi) theo thời gian làm giới hạn khoảng cách truyền được gọi là gì?",
      "options": [
        "Attenuation",
        "Dispersion (Sự tán sắc ánh sáng)",
        "Crosstalk",
        "EMI"
      ],
      "ans": 1,
      "explain": "Dispersion (Tán sắc) là hiện tượng xung ánh sáng bị trải rộng và nhòe dần khi truyền xa trong sợi quang (nhất là cáp đa mốt), làm giới hạn khoảng cách truyền. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Ưu điểm vượt trội nhất của việc sử dụng cáp quang (Optical Fiber) để kết nối giữa các tòa nhà khác nhau so với cáp đồng là gì?",
      "options": [
        "Cáp quang rẻ tiền hơn và dễ bấm đầu hơn cáp đồng",
        "Sợi thủy tinh không dẫn điện nên hoàn toàn miễn nhiễm với nhiễu điện từ (EMI/RFI), không bị sét đánh lan truyền và có độ suy hao tín hiệu cực thấp",
        "Cáp quang không bao giờ bị gãy khi uốn cong",
        "Cáp quang có thể cấp nguồn điện PoE cho thiết bị"
      ],
      "ans": 1,
      "explain": "Cáp quang truyền bằng ánh sáng qua lõi thủy tinh không dẫn điện nên miễn nhiễm hoàn toàn với nhiễu điện từ (EMI/RFI), chống sét lan truyền và suy hao cực thấp. [Xem Cheatsheet Chương 6, trang 5]"
    },
    {
      "q": "Khi bấm đầu cáp đồng UTP với hạt mạng RJ-45, lỗi thi công phổ biến nào sau đây sẽ làm tăng mạnh hiện tượng nhiễu xuyên âm (crosstalk) và làm suy giảm chất lượng mạng?",
      "options": [
        "Bấm quá chặt đầu nối",
        "Cắt vỏ bọc quá dài và tháo xoắn (untwist) các cặp dây đồng quá nhiều trước khi đưa vào đầu bấm RJ-45",
        "Sử dụng cáp Cat6 thay cho Cat5e",
        "Dùng kìm bấm mạng chuyên dụng"
      ],
      "ans": 1,
      "explain": "Việc cắt vỏ quá dài và tháo xoắn (untwist) quá nhiều các cặp dây đồng trước khi bấm đầu RJ-45 làm mất tác dụng triệt nhiễu của xoắn đôi, tăng mạnh Crosstalk. [Xem Cheatsheet Chương 6, trang 5]"
    }
  ]
};
