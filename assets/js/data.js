// NOTE: FILE CHỨA MẢNG DỮ LIỆU GỐC CỦA TOÀN BỘ 8 KHÓA HỌC
// NOTE: ĐƯỜNG DẪN ẢNH ĐÃ ĐƯỢC CHUYỂN THÀNH ẢNH CÓ SẴN TRONG THƯ MỤC CỦA MÁY TỪ 1 ĐẾN 8

const courses = [
    {
        id: 1,
        title: "Lập trình Frontend cơ bản",
        description: "Học HTML, CSS, JavaScript và Bootstrap 5 thực chiến từ con số 0.",
        image: "assets/img/1.jpg", 
        category: "Frontend",
        level: "Beginner",
        detail: "Khóa học xây dựng nền tảng vững chắc về Front-End. Học viên được thực hành cắt giao diện website chuẩn responsive tương thích mọi loại thiết bị điện thoại, máy tính.",
        date: "20/07/2026"
    },
    {
        id: 2,
        title: "Lập trình Backend NodeJS",
        description: "Xây dựng hệ thống Server, RESTful API mạnh mẽ với NodeJS và Express.",
        image: "assets/img/2.jpg", 
        category: "Backend",
        level: "Intermediate",
        detail: "Khóa học đi sâu vào tư duy lập trình phía Máy chủ (Server). Quản lý luồng dữ liệu, xử lý xác thực người dùng (Auth) và thiết kế hệ thống tối ưu hiệu năng cao.",
        date: "25/07/2026"
    },
    {
        id: 3,
        title: "Cơ sở dữ liệu MySQL",
        description: "Làm chủ ngôn ngữ SQL, thiết kế và tối ưu hóa cơ sở dữ liệu doanh nghiệp.",
        image: "assets/img/3.jpg", 
        category: "Database",
        level: "Beginner",
        detail: "Học cách viết các câu lệnh truy vấn từ cơ bản đến phức tạp, tối ưu chỉ mục (Index), liên kết bảng dữ liệu phục vụ cho các ứng dụng thực tế lớn.",
        date: "01/08/2026"
    },
    {
        id: 4,
        title: "Nhập môn Trí tuệ nhân tạo (AI)",
        description: "Khám phá thế giới AI, học máy (Machine Learning) và ứng dụng thực tế.",
        image: "assets/img/4.jpg", 
        category: "AI",
        level: "Intermediate",
        detail: "Hiểu bản chất cách hoạt động của các mô hình AI lớn hiện nay. Thực hành huấn luyện các mô hình phân loại dữ liệu và nhận diện hình ảnh cơ bản.",
        date: "15/08/2026"
    },
    {
        id: 5,
        title: "Lập trình ứng dụng ReactJS",
        description: "Làm chủ thư viện UI phổ biến nhất thế giới để xây dựng Single Page Application.",
        image: "assets/img/5.jpg", 
        category: "Frontend",
        level: "Intermediate",
        detail: "Học về Component, State, Props, Hooks và cách quản lý State toàn cục với Redux. Tự xây dựng các ứng dụng Web App mượt mà, tốc độ cao.",
        date: "18/08/2026"
    },
    {
        id: 6,
        title: "Xây dựng Web API bằng Java Boot",
        description: "Phát triển các ứng dụng Backend quy mô lớn, tính bảo mật cao với Spring Framework.",
        image: "assets/img/6.jpg", 
        category: "Backend",
        level: "Intermediate",
        detail: "Lập trình Backend chuyên nghiệp với Java Spring Boot. Thiết lập kiến trúc Microservices, tích hợp bảo mật Spring Security và kết nối Hibernate/JPA.",
        date: "22/08/2026"
    },
    {
        id: 7,
        title: "Cơ bản ngôn ngữ Python",
        description: "Bước đệm hoàn hảo cho người mới bắt đầu học lập trình và phân tích dữ liệu.",
        image: "assets/img/7.jpg", 
        category: "Programming",
        level: "Beginner",
        detail: "Học cú pháp Python, các cấu trúc dữ liệu cơ bản (List, Dict), lập trình hướng đối tượng (OOP) và làm quen với thư viện xử lý số liệu Pandas.",
        date: "05/09/2026"
    },
    {
        id: 8,
        title: "Phân tích dữ liệu với MongoDB",
        description: "Làm chủ cơ sở dữ liệu dạng tài liệu NoSQL linh hoạt, mở rộng quy mô lớn.",
        image: "assets/img/8.jpg", 
        category: "Database",
        level: "Intermediate",
        detail: "Tìm hiểu kiến trúc dữ liệu phi quan hệ (NoSQL). Thực hành các kỹ thuật lưu trữ dữ liệu JSON/BSON, Aggregation Pipeline nâng cao để phân tích dữ liệu lớn.",
        date: "12/09/2026"
    }
];