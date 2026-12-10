function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayStamp(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | number | null | undefined)[][],
): void {
  const escapeCell = (cell: string | number | null | undefined) =>
    `"${String(cell ?? '').replace(/"/g, '""')}"`;

  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCell).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${todayStamp()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Some browsers cancel the download if the blob URL is revoked immediately.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function printHtml(title: string, bodyHtml: string): boolean {
  const win = window.open('', '_blank', 'width=900,height=1000');
  if (!win) return false;

  win.document.open();
  win.document.write(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 32px;
        font-family: "Segoe UI", Arial, sans-serif;
        color: #0f172a;
        line-height: 1.5;
      }
      h1 { font-size: 22px; margin: 0 0 4px; }
      h2 { font-size: 14px; letter-spacing: .08em; text-transform: uppercase; color: #475569; margin: 24px 0 10px; }
      .muted { color: #64748b; font-size: 13px; }
      .header { border-bottom: 2px solid #0a0a0a; padding-bottom: 16px; margin-bottom: 8px; }
      .avatar {
        width: 64px; height: 64px; border-radius: 14px; background: #0a0a0a; color: #fff;
        display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700;
        float: right; margin-left: 16px;
      }
      table { width: 100%; border-collapse: collapse; margin-top: 8px; }
      th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #e2e8f0; font-size: 13px; vertical-align: top; }
      th { width: 38%; color: #475569; font-weight: 600; }
      footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #e2e8f0; color: #94a3b8; font-size: 11px; }
      @media print { body { padding: 12px; } }
    </style>
  </head>
  <body>${bodyHtml}<footer>Generated on ${escapeHtml(new Date().toLocaleString())} — Tharlam Manjushree School Admin Portal</footer></body>
</html>`);
  win.document.close();
  win.focus();
  window.setTimeout(() => win.print(), 300);
  return true;
}

export { escapeHtml };
