# NewGenSchool Frontend (React + Vite)

## Production (Vercel) manzillari

- **Frontend URL:** `https://new-gen-school.vercel.app/`
- **Backend URL:** `https://new-gen-school-bkend.vercel.app/`
- **API bazaviy manzili (`VITE_API_URL`):** `https://new-gen-school-bkend.vercel.app/api/v1`

Lokal ishga tushirishda (`npm run dev`) `VITE_API_URL` berilmasa `http://localhost:5000/api/v1` ishlatiladi; production build (`.env.production`) uchun esa `https://new-gen-school-bkend.vercel.app/api/v1` sozlangan.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
