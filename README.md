# TaskSync Business Todo & Task Management

Aplikasi React + TailwindCSS untuk tugas Business Todo & Task Management.

## Fitur
- Dashboard
- Authentication-ready UI / user profile
- Todo + localStorage
- Task Management
- My Tasks dengan URL `/mytasks`
- Project Management
- Subtask/checklist
- Kanban Board
- Calendar
- Team Management
- Milestones
- Approval
- Notifications yang bisa dibuka dan ditandai sudah dibaca
- Activity Log
- Search
- Role/permission-ready UI
- Settings
- Priority: 🔵 Low, 🟡 Medium, 🟠 High, 🔴 Urgent
- Status: In Progress, Completed, Overdue, Waiting
- Responsive modern UI
- Netlify SPA redirect agar `/mytasks` tidak 404

## Menjalankan di VS Code

```bash
npm install
npm run dev
```

Untuk mengecek hasil production:

```bash
npm run build
npm run preview
```

## Deploy Netlify dari GitHub

1. Push folder project ini ke GitHub.
2. Netlify → Add new project → Import an existing project.
3. Pilih repository GitHub.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

File `public/_redirects` sudah disediakan sehingga URL seperti:

`https://tugas4-fatim.netlify.app/mytasks`

tetap membuka aplikasi React dan tidak terkena 404 saat refresh.

## Catatan
Data demo disimpan di localStorage browser. Tidak membutuhkan database untuk tugas ini.
