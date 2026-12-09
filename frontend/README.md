# React + Vite

## Bản đồ file để đọc code

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [.gitignore](.gitignore) | Quy định các file phát sinh của frontend bị Git bỏ qua. | [.gitignore](../.gitignore), [package.json](package.json) |
| [.oxlintrc.json](.oxlintrc.json) | Thiết lập quy tắc kiểm tra mã frontend. | [package.json](package.json), [src](src/README.md) |
| [index.html](index.html) | Tạo phần tử root và nạp module React đầu tiên. | [main.jsx](src/main.jsx), [logo.png](src/assets/logo.png) |
| [package-lock.json](package-lock.json) | Khóa các phiên bản dependency frontend dùng khi npm ci. | [package.json](package.json) |
| [package.json](package.json) | Khai báo React/Vite và các lệnh dev, build, lint. | [package-lock.json](package-lock.json), [vite.config.js](vite.config.js), [.oxlintrc.json](.oxlintrc.json) |
| [vite.config.js](vite.config.js) | Cấu hình Vite và plugin React. | [package.json](package.json), [index.html](index.html) |

### Thư mục con

- [public](public/README.md) · Tài nguyên tĩnh của Vite.
- [src](src/README.md) · Mã nguồn frontend.

Quay lại [Project I](../README.md).


This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
