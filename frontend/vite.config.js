import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'ONLINE-EXAM-PORTAL-main/online exam portal',
  base: './',
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'ONLINE-EXAM-PORTAL-main/online exam portal/index.html'),
        faculty: resolve(__dirname, 'ONLINE-EXAM-PORTAL-main/online exam portal/faculty.html'),
        student: resolve(__dirname, 'ONLINE-EXAM-PORTAL-main/online exam portal/student.html'),
        reexam: resolve(__dirname, 'ONLINE-EXAM-PORTAL-main/online exam portal/reexam.html'),
        reexamStudent: resolve(__dirname, 'ONLINE-EXAM-PORTAL-main/online exam portal/reexam-student.html')
      }
    }
  },
  server: {
    port: 3000
  }
})
