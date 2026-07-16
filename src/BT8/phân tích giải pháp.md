- Hướng 1 để mặc định: vắt kiệt tài nguyên CPU của trình duyệt và gây giật lag

- Hướng 2 can thiệp bằng shouldComponentUpdate:

* Nếu giống nhau -> return false: Chặn đứng vòng đời, hủy bỏ việc vẽ lại
* Nếu giống nhau -> return true: Mở cổng, cho phép hàm render() chạy
