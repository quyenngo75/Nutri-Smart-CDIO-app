# NutriSmart

Khung dự án theo [kế hoạch NutriSmart trên Notion](https://app.notion.com/p/446bff8b6a4f818982e4c22a925cca42). Web và mobile cùng đọc `GET /api/menu/sample`. Ba bữa chay mẫu có tổng giá 48.000đ, còn 12.000đ trong ngân sách 60.000đ. Giá và kcal chỉ để thử giao diện.

## Chạy cục bộ

Cài Node.js 22.12+ và .NET SDK 10. Chạy `npm ci` tại thư mục gốc. Mở từng terminal tại đây cho từng dịch vụ.

| Lệnh | Kết quả |
| --- | --- |
| `WebOrigin=http://localhost:5173 dotnet run --project api --urls http://localhost:5080` | API ASP.NET Core MVC |
| `npm run web` | React trên http://localhost:5173 |
| `npm run mobile` | Expo SDK 54, nhấn A để mở giả lập Android |
| `npm test` | Kiểm thử logic ngân sách |
| `npm run build` | Bản web tại apps/web/dist |

Web mặc định gọi localhost, giả lập Android dùng 10.0.2.2. Trên điện thoại thật, sao chép apps/mobile/.env.example thành .env cùng thư mục và đặt EXPO_PUBLIC_API_URL trỏ đến API HTTPS mà máy truy cập được. Khởi động lại Expo sau khi đổi cấu hình.

## Cấu trúc và triển khai

- `apps/web` và `apps/mobile` dùng JavaScript. `packages/shared` chứa hàm gọi API, tính số dư, màu mặc định và chuỗi tiếng Việt, tiếng Anh.
- `api` tách Controllers, Services và Models. Trên Render dùng thư mục api làm Docker context, đặt PORT=8080 và WebOrigin bằng origin HTTPS của web, không thêm dấu / cuối.
- Trên Vercel dùng thư mục gốc, lệnh build như trên, đầu ra apps/web/dist và VITE_API_URL bằng URL HTTPS của API.
- `supabase/migrations` có SQL tạo profiles với RLS cho chủ tài khoản. Chỉ áp dụng trên Supabase đã có Auth. Demo dùng dữ liệu trong bộ nhớ, không cần khóa. Giữ khóa đặc quyền ở backend.
- `ml` và `contracts` ghi phạm vi cho PyTorch và Solidity.

Đăng nhập, /api/me, phân quyền quản trị, đơn hàng, thanh toán và các tích hợp bên ngoài chưa được triển khai.
