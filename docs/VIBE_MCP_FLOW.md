# Sơ đồ luồng kiểm thử chức năng dự án qua MCP

```mermaid
---
config:
  layout: elk
  elk:
    mergeEdges: true
---
flowchart TD
    A([Bắt đầu]) --> T1[Tạo MCP Token]
    T1 --> T2[Kết nối MCP]

    T2 --> B[Xem danh sách dự án]
    T2 --> B1[Xem tổng quan dung lượng và quota]
    T2 --> C[Tạo dự án]

    %% TAO DU AN VA DEPLOY

    C -->|ZIP| D[Upload file ZIP và deploy]
    C -->|GitHub| E[Kết nối repo]

    E --> G[Deploy từ GitHub]
    E --> L1[Cập nhật Build Command]
    E --> E1[Cập nhật kết nối GitHub: repo, branch, token]

    D --> H[Build và Deploy thành công]
    G --> H

    H --> J[Quản lý dự án]

    %% QUAN LY PHIEN BAN

    J --> K1[Deploy phiên bản mới]
    K1 --> K2[Switch về phiên bản cũ]

    %% CAU HINH DU AN

    J --> L2[Cập nhật biến môi trường]

    J --> L3[Bật Basic Authentication]
    L3 --> L31[Tạo Basic Auth User]
    L31 --> L32[Thêm Protected Path]
    L32 --> L33[Try a path]

    J --> L4[Chặn công cụ tìm kiếm]

    %% THEO DOI DU AN

    J --> M1[Xem lịch sử Build]
    M1 --> M11[Xem chi tiết Build]
    M11 --> M12[Xem Build Log]

    J --> M2[Xem Log truy cập]

    J --> M3[Xem deployment log]

    %% QUAN LY VONG DOI

    J --> N1[Bật/tắt dự án]

    J --> N3[Cập nhật thời điểm hết hạn]

    J --> N4[Xóa dự án]
    J --> N5[Tải ZIP của dự án về]

    %% CHIA SE VA PHAN QUYEN

    J --> P1[Chia sẻ dự án]

    P1 --> P11[Cấp quyền Viewer]

    P1 --> P12[Cấp quyền Developer]

    J --> P2[Gửi yêu cầu chuyển chủ sở hữu]

    %% MAU SAC

    classDef default fill:#dae8fc,stroke:#6c8ebf,color:#000000
    classDef unsupported fill:#f8cecc,stroke:#b85450,color:#000000
    class N4,P2 unsupported
    linkStyle default stroke:#6c8ebf,stroke-width:1.5px
```

Ghi chú: Ô màu đỏ là chưa có tool MCP.
