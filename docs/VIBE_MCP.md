# Chức năng Vibe MCP

Cập nhật: 25/12/2026. Đối chiếu với [danh sách chức năng Yopaz Cloud](../yopaz-cloud-chuc-nang.pdf). MCP hiện có **37 công cụ**. Token mới có đủ các nhóm quyền mà `whoami` công bố; thao tác trên từng dự án vẫn phụ thuộc vai trò của tài khoản. Các thao tác ghi chưa được chạy thử.

## Những công cụ MCP có thể làm

| Nhóm                | Chức năng                                                                                                                 | Công cụ                                                                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tài khoản và domain | Xem quyền tài khoản, domain nền và kiểm tra subdomain còn trống                                                           | `whoami`, `list_base_domains`, `check_domain`                                                                                                                                                                                    |
| Dự án và hạn mức    | Liệt kê, xem chi tiết, tạo dự án ZIP/GitHub và xem dung lượng so với giới hạn                                             | `list_projects`, `get_project`, `create_project`, `create_github_project`, `get_quota_usage`                                                                                                                                     |
| Build và deploy     | Xem build, deployment, log build/sự kiện dự án; chuẩn bị upload ZIP, deploy ZIP/GitHub, rollback và lấy đường dẫn tải ZIP | `list_builds`, `get_build_details`, `get_build_logs`, `list_deployments`, `get_deployment_status`, `get_project_logs`, `prepare_upload`, `deploy_project`, `deploy_from_github`, `rollback_project`, `prepare_artifact_download` |
| Vận hành và cài đặt | Bật, tắt, khởi động lại dự án; xem/sửa cài đặt, ngày hết hạn, lệnh build và chặn lập chỉ mục tìm kiếm                     | `start_project`, `stop_project`, `restart_project`, `get_project_settings`, `update_project_settings`, `set_project_expiry`                                                                                                      |
| Biến môi trường     | Xem tên và phạm vi biến, thêm/sửa/xóa biến                                                                                | `list_environment_variables`, `set_environment_variable`, `delete_environment_variable`                                                                                                                                          |
| GitHub              | Kiểm tra và cập nhật repo, branch, kết nối GitHub                                                                         | `check_github_connection`, `update_github_connection`                                                                                                                                                                            |
| Basic Auth          | Xem cấu hình, kiểm tra đường dẫn, thêm người dùng và quy tắc bảo vệ                                                       | `get_basic_auth`, `check_basic_auth_path`, `create_basic_auth_user`, `create_basic_auth_rule`                                                                                                                                    |
| Log truy cập        | Xem các request HTTP, mã phản hồi và độ trễ                                                                               | `get_access_logs`                                                                                                                                                                                                                |
| Chia sẻ             | Xem thành viên, cấp quyền Viewer/Developer                                                                                | `list_project_members`, `share_project`                                                                                                                                                                                          |

Để xem dự án theo tên, Codex duyệt `list_projects` (qua các trang nếu cần), lấy ID phù hợp rồi gọi `get_project`. MCP không có tham số tìm kiếm ở server nhưng vẫn xem được dự án cụ thể.

Upload ZIP dùng `prepare_upload` để lấy đường dẫn, gửi file bằng HTTP PUT, rồi gọi `deploy_project`. Tải ZIP dùng `prepare_artifact_download` để lấy đường dẫn tải. Mật khẩu Basic Auth hoặc token GitHub mới phải gửi qua header riêng; không đưa bí mật vào chat hay tài liệu.

## Những chức năng MCP còn thiếu

So với các chức năng trong PDF, MCP chưa có công cụ cho:

1. **Xem chủ sở hữu dự án:** `list_projects` và `get_project` không trả về chủ sở hữu.
2. **Xóa dự án cùng mọi phiên bản:** chưa có công cụ xóa dự án.
3. **Xem log container:** `get_project_logs` chỉ đọc sự kiện triển khai; `get_access_logs` chỉ đọc lưu lượng HTTP. Chưa có công cụ đọc stdout/stderr của container.
4. **Chuyển chủ sở hữu:** chưa có công cụ gửi và chấp nhận yêu cầu chuyển chủ.

Kiểm tra kết nối trong Codex bằng `codex mcp list`; kiểm tra quyền token bằng `whoami`.

Kịch bản kiểm thử đầy đủ: [VIBE_MCP_TEST_PLAN.md](VIBE_MCP_TEST_PLAN.md).
