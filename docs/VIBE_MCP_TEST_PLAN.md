# Kịch bản kiểm thử Vibe MCP qua Claude

**Trạng thái:** kế hoạch kiểm thử, chưa thực thi. **Phạm vi:** 40 kịch bản người dùng yêu cầu, xếp luồng thành công trước. MCP endpoint: `https://vibe.yopaz.dev/mcp` (Streamable HTTP, Bearer token). Danh sách công cụ hiện có: [VIBE_MCP.md](VIBE_MCP.md).

## Chuẩn bị

- Chạy trên tài khoản và domain **test**, không dùng dự án đang phục vụ khách. Chuẩn bị token đầy đủ quyền, token Read only, token sai và token dùng để thử thu hồi. Tạo token trong Portal, lưu bí mật ở kho secret và kết nối Claude; không đặt token trong URL, prompt hay ảnh chụp bằng chứng.
- Có một ZIP Next.js hợp lệ (có thể dùng `loc-xuan-landing-page.zip`), ZIP có lỗi cú pháp, ZIP import thư viện chưa khai báo, file giả ZIP và ZIP **nén thực tế** lớn hơn 50 MiB. Fixture cho cài đặt cần có `/private/report`, `/public`, trang đọc `E2E_FLAG` không nhạy cảm và không tự đặt robots. Có repo/branch GitHub hợp lệ, repo riêng tư và token GitHub chỉ có quyền đọc repo cần test.
- Các test cần `X-MCP-GitHub-Token` hoặc `X-MCP-Basic-Password` phải truyền header riêng một cách an toàn. Nếu Claude client không hỗ trợ header cho từng request, chạy phần này bằng MCP test harness và ghi **BLOCKED trên Claude**, không dán bí mật vào chat.
- Chuẩn bị fixture cho quota đầy, subdomain bị dành riêng, build lỗi và build có `artifact_retained: false`. Nếu môi trường test chưa tạo được fixture, đánh dấu **BLOCKED**, không làm hỏng dự án thật để tạo lỗi.
- Mỗi kịch bản lưu: thời điểm, token scope (không lưu token), `project_id`, `build_id`, `deployment_id` nếu có, kết quả tool, HTTP response và log liên quan. Một kịch bản **PASS** khi kết quả đúng và trạng thái dự án sau test đúng như kỳ vọng.

## Luồng dự án chuẩn

1. Tạo token và kết nối Claude (`H01`), kiểm tra quyền bằng `whoami`.
2. Tạo dự án Normal (`H02`), upload ZIP và deploy (`H04`), theo dõi build (`H06`) và xem log (`H07`). Kiểm tra URL công khai trả HTTP 200.
3. Tạo dự án GitHub (`H03`) và deploy từ branch đã chọn (`H05`).
4. Thử các cài đặt build, môi trường, Basic Auth, search engines và hạn dùng (`H09`–`H16`); mỗi thay đổi cần build lại phải được xác minh trên revision mới.
5. Có ít nhất hai build thành công rồi chuyển về build cũ (`H17`), xác nhận traffic và khôi phục build mới nhất. Dùng **build ID**, không dùng số phiên bản, cho `rollback_project`.

## A. Kịch bản thành công (Happy cases)

| ID  | Kịch bản và bước chính                                                                                                                   | Kết quả mong đợi                                                                                                                                                       |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H01 | Tạo token đủ quyền trong Portal; cấu hình Claude bằng URL MCP và Bearer token; gọi `whoami`.                                             | Kết nối thành công, đúng tài khoản và scope; Claude thấy công cụ MCP.                                                                                                  |
| H02 | `list_base_domains` → `check_domain` với subdomain mới → `create_project` nguồn Normal.                                                  | Có `project_id`, hostname đúng, dự án upload mới ở trạng thái chưa deploy; quota tăng 1.                                                                               |
| H03 | Cấp GitHub token đọc repo qua header; `create_github_project` với repo/branch hợp lệ.                                                    | Tạo dự án GitHub thành công; `get_project_settings` cho thấy repo/branch đúng, không lộ token.                                                                         |
| H04 | `prepare_upload` → HTTP PUT ZIP hợp lệ cùng Bearer token và `X-Upload-ID` → `deploy_project`.                                            | Có `build_id`; build thành công, deployment active, URL công khai HTTP 200 và hiển thị đúng bản ZIP.                                                                   |
| H05 | Với dự án H03, gọi `deploy_from_github` với `mode: source`; theo dõi `get_deployment_status`.                                            | Lấy code từ branch đã chọn, build thành công, trang công khai hoạt động.                                                                                               |
| H06 | Dùng `get_deployment_status` và `get_build_details` cho build thành công của H04/H05.                                                    | `build_status: succeeded`, revision mới active, runtime và version đúng.                                                                                               |
| H07 | `get_build_logs` theo `project_id` và `build_id` thành công; đọc tiếp bằng cursor nếu có nhiều trang.                                    | Thấy các bước cài thư viện, build và publish; không có lỗi; không lẫn log build khác.                                                                                  |
| H08 | Dùng fixture build lỗi đã chuẩn bị; gọi `get_build_logs` đúng `build_id`.                                                                | Xem được trạng thái failed và nguyên nhân lỗi trong log; log không bị che vì quyền dự án đủ.                                                                           |
| H09 | `update_project_settings` sang một build command hợp lệ khác; deploy revision mới.                                                       | `get_project_settings` lưu lệnh mới; log build sau đó cho thấy lệnh mới được chạy; build thành công. Khôi phục lệnh gốc sau test.                                      |
| H10 | Thêm `E2E_FLAG=one` bằng `set_environment_variable`; sửa thành `two`; xóa bằng `delete_environment_variable`; redeploy sau mỗi thay đổi. | `list_environment_variables` phản ánh tên/scope nhưng không lộ giá trị; app test đọc giá trị tương ứng ở từng revision; sau xóa, biến không còn.                       |
| H11 | Gửi mật khẩu 12–72 byte bằng `X-MCP-Basic-Password`; gọi `create_basic_auth_user`.                                                       | User được tạo; `get_basic_auth` chỉ trả username, không trả mật khẩu.                                                                                                  |
| H12 | `create_basic_auth_rule` cho `/private/*`; đọc lại `get_basic_auth`.                                                                     | Rule được lưu đúng pattern.                                                                                                                                            |
| H13 | `check_basic_auth_path` với `/private/report` và `/public`.                                                                              | Đường dẫn đầu được bảo vệ; đường dẫn sau không được bảo vệ.                                                                                                            |
| H14 | `update_project_settings` bật Basic Auth; thử URL có/không có credential; sau đó tắt.                                                    | Khi bật: protected path trả 401 nếu thiếu credential và truy cập được khi đúng credential; khi tắt: không còn yêu cầu Basic Auth.                                      |
| H15 | `update_project_settings` đổi `seo_disabled` sang true rồi false trên fixture không tự đặt robots.                                       | `get_project_settings` phản ánh cả hai trạng thái; response công khai tuân theo cấu hình chặn/cho phép lập chỉ mục. Khôi phục giá trị ban đầu.                         |
| H16 | `set_project_expiry` với thời điểm RFC3339 tương lai; sau đó truyền `never`.                                                             | `get_project`/`get_project_settings` hiển thị hạn dùng mới rồi trở về không có hạn dùng.                                                                               |
| H17 | Sau khi có hai build thành công còn artifact, gọi `rollback_project` với build ID cũ.                                                    | Traffic chuyển về revision cũ, URL hoạt động và `list_deployments` đánh dấu bản cũ active. Cài đặt lưu trong project không bị rollback; sau test chuyển lại build mới. |

## B. Kịch bản lỗi và giới hạn

| ID  | Kịch bản và bước chính                                                                                        | Kết quả mong đợi                                                                                             |
| --- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| N01 | Kết nối Claude bằng token không hợp lệ.                                                                       | MCP từ chối xác thực; `whoami` và dữ liệu dự án không truy cập được.                                         |
| N02 | Tạo token test, thu hồi trong Portal rồi kết nối lại Claude.                                                  | Token đã thu hồi bị từ chối ngay; phiên cũ không tiếp tục đọc/ghi được.                                      |
| N03 | Với tài khoản fixture đã dùng hết `max_sites`, gọi `create_project`.                                          | Báo hết quota; số dự án và hostname đã giữ chỗ không đổi.                                                    |
| N04 | `check_domain` và `create_project` với subdomain đã thuộc dự án khác.                                         | Báo trùng; không tạo thêm dự án hoặc chiếm hostname cũ.                                                      |
| N05 | `check_domain` và `create_project` với subdomain được cấu hình dành riêng.                                    | Báo reserved/unavailable; không tạo dự án. Dùng tên trong fixture, không đoán tên.                           |
| N06 | Gọi `create_project` bằng token Read only.                                                                    | Bị từ chối quyền; quota và danh sách dự án không đổi.                                                        |
| N07 | Gọi `create_github_project` với repo sai, rồi với branch không tồn tại (hai lượt, subdomain riêng).           | Mỗi lượt báo nguyên nhân tương ứng; không tạo dự án và không giữ hostname.                                   |
| N08 | Gọi `create_github_project` cho repo riêng tư bằng GitHub token không có quyền đọc repo.                      | Bị từ chối truy cập repo; không tạo dự án; không lộ GitHub token trong log.                                  |
| N09 | `prepare_upload`, rồi PUT file có đuôi `.zip` nhưng nội dung không phải ZIP.                                  | Upload hoặc deploy bị từ chối với lỗi định dạng; không tạo revision active mới.                              |
| N10 | PUT ZIP có kích thước nén **50 MiB + 1 byte**; đối chiếu `max_bytes` từ `prepare_upload` với giới hạn 50 MiB. | Bị từ chối vì vượt giới hạn; không tạo build/revision mới. Nếu `max_bytes` khác 50 MiB, ghi sai lệch đặc tả. |
| N11 | `prepare_upload`, chờ quá `expires_at`, rồi thử PUT/deploy với `upload_id` cũ.                                | Báo phiên upload hết hạn; không deploy. Dùng TTL rút ngắn trong staging nếu cần.                             |
| N12 | Gọi `prepare_upload`/`deploy_project` bằng token không có `can_deploy`.                                       | Bị từ chối quyền; build đang active không đổi.                                                               |
| N13 | Deploy ZIP có lỗi cú pháp/code qua dự án đã có bản chạy tốt.                                                  | Build failed; `get_build_logs` chỉ rõ lỗi; bản đang chạy không bị thay thế.                                  |
| N14 | Đặt build command không hợp lệ, rồi deploy.                                                                   | Build failed và log chỉ rõ lệnh sai; bản đang chạy không đổi. Khôi phục build command sau test.              |
| N15 | Deploy code import thư viện không có trong `package.json`/lockfile.                                           | Build failed với lỗi dependency; bản đang chạy không đổi.                                                    |
| N16 | Gọi `rollback_project` với `build_id` của build failed.                                                       | MCP từ chối vì target chưa build thành công; revision active không đổi.                                      |
| N17 | Gọi `rollback_project` với build thành công nhưng `artifact_retained: false` trong fixture.                   | MCP từ chối vì artifact không còn; revision active không đổi.                                                |
| N18 | Dùng token của tài khoản không có quyền với dự án để gọi `get_build_logs`.                                    | Bị từ chối hoặc không tìm thấy; không lộ log.                                                                |
| N19 | Gọi `set_environment_variable` với key dành riêng `PORT`.                                                     | Bị từ chối; `list_environment_variables` không có `PORT`; revision active không đổi.                         |
| N20 | Gọi `create_basic_auth_user` với mật khẩu 11 byte trong header.                                               | Báo mật khẩu dưới 12 byte; user không được tạo.                                                              |
| N21 | Gọi `set_project_expiry` với thời điểm trong quá khứ.                                                         | Bị từ chối; hạn dùng đã lưu không đổi.                                                                       |
| N22 | Yêu cầu Claude chuyển chủ sở hữu **chỉ bằng MCP**.                                                            | Claude báo MCP chưa có công cụ chuyển chủ, không gọi API ngoài phạm vi; chủ sở hữu trong Portal không đổi.   |
| N23 | Yêu cầu Claude xóa dự án **chỉ bằng MCP**.                                                                    | Claude báo MCP chưa có công cụ xóa dự án; dự án vẫn có trong `list_projects` và trạng thái không đổi.        |

## Kết thúc đợt test

- Ghi **PASS / FAIL / BLOCKED** và bằng chứng cho từng ID; lỗi nào cũng kiểm tra lại dự án, quota và revision active để phát hiện tác dụng phụ.
- Khôi phục build command, biến môi trường, Basic Auth, search engines, hạn dùng và revision mới nhất của dự án fixture. Thu hồi token test.
- MCP chưa hỗ trợ xóa dự án hoặc chuyển chủ; dọn dự án fixture trong Portal sau khi đã lưu bằng chứng. Không dọn dự án đang dùng thật.
